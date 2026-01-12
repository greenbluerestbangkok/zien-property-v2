-- ============================================
-- ZIEN PROPERTY - Database Schema
-- PostgreSQL + PostGIS for Supabase
-- Version: 1.0
-- Date: 2026-01-07
-- ============================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- ============================================
-- TABLE: profiles (User Management)
-- Extends Supabase auth.users
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    phone TEXT,
    avatar_url TEXT,
    role TEXT CHECK (role IN ('super_admin', 'agent', 'content_manager', 'viewer', 'public_user')) DEFAULT 'public_user',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB DEFAULT '{}'::jsonb
);

-- Create trigger to auto-create profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- TABLE: properties (Core Property Data)
-- ============================================
CREATE TABLE IF NOT EXISTS properties (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    
    -- Basic Info
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    property_type TEXT CHECK (property_type IN ('condo', 'house', 'townhouse', 'land', 'commercial', 'apartment')) NOT NULL,
    listing_type TEXT CHECK (listing_type IN ('sale', 'rent', 'both')) NOT NULL,
    
    -- Pricing
    price_sale DECIMAL(15, 2),
    price_rent DECIMAL(15, 2),
    price_per_sqm DECIMAL(10, 2),
    currency TEXT DEFAULT 'THB',
    
    -- Details
    bedrooms INTEGER,
    bathrooms INTEGER,
    floor_area DECIMAL(10, 2),
    land_area DECIMAL(10, 2),
    floor_number INTEGER,
    total_floors INTEGER,
    year_built INTEGER,
    
    -- Location
    address TEXT NOT NULL,
    district TEXT,
    province TEXT NOT NULL,
    postal_code TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    location GEOGRAPHY(POINT, 4326),
    
    -- Features
    features JSONB DEFAULT '[]'::jsonb,
    nearby_poi JSONB DEFAULT '{}'::jsonb,
    
    -- Status
    status TEXT CHECK (status IN ('draft', 'active', 'pending', 'sold', 'rented', 'inactive')) DEFAULT 'draft',
    is_featured BOOLEAN DEFAULT FALSE,
    is_verified BOOLEAN DEFAULT FALSE,
    
    -- SEO
    meta_title TEXT,
    meta_description TEXT,
    keywords TEXT[],
    
    -- Tracking
    view_count INTEGER DEFAULT 0,
    contact_count INTEGER DEFAULT 0,
    favorite_count INTEGER DEFAULT 0,
    
    -- Ownership
    agent_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    published_at TIMESTAMP WITH TIME ZONE,
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(property_type);
CREATE INDEX IF NOT EXISTS idx_properties_listing ON properties(listing_type);
CREATE INDEX IF NOT EXISTS idx_properties_price_sale ON properties(price_sale);
CREATE INDEX IF NOT EXISTS idx_properties_price_rent ON properties(price_rent);
CREATE INDEX IF NOT EXISTS idx_properties_location ON properties USING GIST(location);
CREATE INDEX IF NOT EXISTS idx_properties_province ON properties(province);
CREATE INDEX IF NOT EXISTS idx_properties_agent ON properties(agent_id);
CREATE INDEX IF NOT EXISTS idx_properties_created ON properties(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_properties_slug ON properties(slug);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON properties(is_featured) WHERE is_featured = TRUE;

-- Full-text search
CREATE INDEX IF NOT EXISTS idx_properties_search ON properties 
    USING GIN(to_tsvector('simple', title || ' ' || COALESCE(description, '') || ' ' || address));

-- ============================================
-- TABLE: property_images
-- ============================================
CREATE TABLE IF NOT EXISTS property_images (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE NOT NULL,
    url TEXT NOT NULL,
    thumbnail_url TEXT,
    alt_text TEXT,
    caption TEXT,
    display_order INTEGER DEFAULT 0,
    is_primary BOOLEAN DEFAULT FALSE,
    width INTEGER,
    height INTEGER,
    file_size INTEGER,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_property_images_property ON property_images(property_id);
CREATE INDEX IF NOT EXISTS idx_property_images_order ON property_images(property_id, display_order);

-- ============================================
-- TABLE: leads (Contact/Inquiry Management)
-- ============================================
CREATE TABLE IF NOT EXISTS leads (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    
    -- Contact Info
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    message TEXT,
    
    -- Lead Source
    property_id UUID REFERENCES properties(id) ON DELETE SET NULL,
    source TEXT CHECK (source IN ('website_form', 'phone', 'email', 'facebook', 'line', 'walk_in', 'referral', 'other')) DEFAULT 'website_form',
    
    -- Qualification
    status TEXT CHECK (status IN ('new', 'contacted', 'qualified', 'viewing_scheduled', 'viewing_completed', 'offer_made', 'closed_won', 'closed_lost', 'nurturing')) DEFAULT 'new',
    priority TEXT CHECK (priority IN ('low', 'medium', 'high', 'urgent')) DEFAULT 'medium',
    
    -- Assignment
    assigned_to UUID REFERENCES profiles(id) ON DELETE SET NULL,
    assigned_at TIMESTAMP WITH TIME ZONE,
    
    -- Tracking
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP WITH TIME ZONE,
    responded_at TIMESTAMP WITH TIME ZONE,
    
    -- Metadata
    user_agent TEXT,
    ip_address INET,
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_assigned ON leads(assigned_to);
CREATE INDEX IF NOT EXISTS idx_leads_property ON leads(property_id);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_unread ON leads(is_read) WHERE is_read = FALSE;

-- ============================================
-- TABLE: lead_activities (CRM Timeline)
-- ============================================
CREATE TABLE IF NOT EXISTS lead_activities (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    lead_id UUID REFERENCES leads(id) ON DELETE CASCADE NOT NULL,
    activity_type TEXT CHECK (activity_type IN ('note', 'call', 'email', 'sms', 'meeting', 'viewing', 'status_change', 'assignment_change')) NOT NULL,
    title TEXT,
    description TEXT,
    performed_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    scheduled_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lead_activities_lead ON lead_activities(lead_id);
CREATE INDEX IF NOT EXISTS idx_lead_activities_type ON lead_activities(activity_type);

-- ============================================
-- TABLE: favorites (User Saved Properties)
-- ============================================
CREATE TABLE IF NOT EXISTS favorites (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, property_id)
);

CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_property ON favorites(property_id);

-- ============================================
-- TABLE: property_views (Analytics)
-- ============================================
CREATE TABLE IF NOT EXISTS property_views (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    session_id TEXT,
    ip_address INET,
    user_agent TEXT,
    referrer TEXT,
    duration INTEGER,
    viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_property_views_property ON property_views(property_id);
CREATE INDEX IF NOT EXISTS idx_property_views_date ON property_views(viewed_at);

-- ============================================
-- TABLE: saved_searches (User Alerts)
-- ============================================
CREATE TABLE IF NOT EXISTS saved_searches (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    name TEXT,
    filters JSONB NOT NULL,
    notify_email BOOLEAN DEFAULT TRUE,
    notify_frequency TEXT CHECK (notify_frequency IN ('instant', 'daily', 'weekly')) DEFAULT 'daily',
    last_notified_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_saved_searches_user ON saved_searches(user_id);

-- ============================================
-- TABLE: blog_posts
-- ============================================
CREATE TABLE IF NOT EXISTS blog_posts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    excerpt TEXT,
    content TEXT NOT NULL,
    featured_image TEXT,
    category TEXT,
    tags TEXT[],
    author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    status TEXT CHECK (status IN ('draft', 'published', 'archived')) DEFAULT 'draft',
    view_count INTEGER DEFAULT 0,
    meta_title TEXT,
    meta_description TEXT,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published_at DESC);

-- ============================================
-- TABLE: settings (System Configuration)
-- ============================================
CREATE TABLE IF NOT EXISTS settings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    key TEXT UNIQUE NOT NULL,
    value JSONB NOT NULL,
    category TEXT,
    description TEXT,
    updated_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default settings
INSERT INTO settings (key, value, category, description) VALUES
    ('site_name', '"ZIEN PROPERTY"', 'general', 'Website name'),
    ('contact_phone', '"02-115-6792"', 'contact', 'Main contact phone'),
    ('contact_email', '"zien.property@gmail.com"', 'contact', 'Main contact email'),
    ('contact_line', '"@zienproperty"', 'contact', 'LINE ID'),
    ('contact_address', '"99/21 หมู่ที่ 13 ตำบลบางแก้ว อำเภอบางพลี จ.สมุทรปราการ 10540"', 'contact', 'Office address')
ON CONFLICT (key) DO NOTHING;

-- ============================================
-- TABLE: audit_logs (Security & Compliance)
-- ============================================
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    resource_type TEXT,
    resource_id UUID,
    changes JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at DESC);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to tables
DROP TRIGGER IF EXISTS update_properties_updated_at ON properties;
CREATE TRIGGER update_properties_updated_at 
    BEFORE UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at 
    BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_leads_updated_at ON leads;
CREATE TRIGGER update_leads_updated_at 
    BEFORE UPDATE ON leads
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_blog_posts_updated_at ON blog_posts;
CREATE TRIGGER update_blog_posts_updated_at 
    BEFORE UPDATE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Auto-update location point from lat/lng
CREATE OR REPLACE FUNCTION update_property_location()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.latitude IS NOT NULL AND NEW.longitude IS NOT NULL THEN
        NEW.location = ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326)::geography;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_property_location_trigger ON properties;
CREATE TRIGGER update_property_location_trigger 
    BEFORE INSERT OR UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION update_property_location();

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_views ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read their own profile
CREATE POLICY "Users can view their own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

-- Properties: Public can view active properties
CREATE POLICY "Public properties visible to all" ON properties
    FOR SELECT USING (status = 'active' AND deleted_at IS NULL);

-- Properties: Authenticated users with admin roles can manage
CREATE POLICY "Admins can manage all properties" ON properties
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('super_admin', 'agent', 'content_manager')
        )
    );

-- Property Images: Same as properties
CREATE POLICY "Public can view property images" ON property_images
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM properties 
            WHERE properties.id = property_images.property_id 
            AND properties.status = 'active' 
            AND properties.deleted_at IS NULL
        )
    );

CREATE POLICY "Admins can manage property images" ON property_images
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('super_admin', 'agent', 'content_manager')
        )
    );

-- Leads: Only admins/agents can view
CREATE POLICY "Admins can view all leads" ON leads
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('super_admin', 'agent')
        )
    );

CREATE POLICY "Anyone can create leads" ON leads
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can update leads" ON leads
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM profiles
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('super_admin', 'agent')
        )
    );

-- Favorites: Users manage their own
CREATE POLICY "Users can manage their favorites" ON favorites
    FOR ALL USING (auth.uid() = user_id);

-- Property Views: Allow inserts, admins can read
CREATE POLICY "Anyone can log views" ON property_views
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view analytics" ON property_views
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles
            WHERE profiles.id = auth.uid() 
            AND profiles.role IN ('super_admin', 'agent')
        )
    );

-- ============================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================

-- Uncomment below to insert sample data

/*
INSERT INTO properties (
    title, slug, description, property_type, listing_type,
    price_sale, bedrooms, bathrooms, floor_area, land_area,
    address, district, province, latitude, longitude,
    features, status, is_featured
) VALUES
(
    'บ้านเดี่ยว 2 ชั้น สไตล์โมเดิร์น รามอินทรา',
    'modern-house-ramintra-1',
    'บ้านเดี่ยว 2 ชั้น ตกแต่งครบพร้อมอยู่ ทำเลดี เดินทางสะดวก',
    'house', 'sale',
    5900000, 3, 3, 180, 50,
    '123 ซอยรามอินทรา 34 แขวงท่าแร้ง เขตบางเขน', 'บางเขน', 'กรุงเทพมหานคร',
    13.8667, 100.6047,
    '["ที่จอดรถ 2 คัน", "สระว่ายน้ำส่วนกลาง", "รปภ. 24 ชม.", "แอร์ทุกห้อง"]'::jsonb,
    'active', true
),
(
    'คอนโดหรู ใจกลางสุขุมวิท วิวแม่น้ำ',
    'luxury-condo-sukhumvit-2',
    'คอนโด High rise ชั้น 20+ วิวแม่น้ำเจ้าพระยา',
    'condo', 'rent',
    NULL, 1, 1, 35, NULL,
    'ซอยสุขุมวิท 24 แขวงคลองตัน เขตคลองเตย', 'คลองเตย', 'กรุงเทพมหานคร',
    13.7285, 100.5647,
    '["สระว่ายน้ำ", "ฟิตเนส", "รปภ. 24 ชม.", "เฟอร์นิเจอร์ครบ"]'::jsonb,
    'active', true
);

-- Set price_rent for the second property
UPDATE properties SET price_rent = 15000 WHERE slug = 'luxury-condo-sukhumvit-2';
*/

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Run these to verify setup:
-- SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
-- SELECT PostGIS_version();
-- SELECT * FROM settings;
