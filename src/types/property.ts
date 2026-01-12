import type { Profile } from './user'

export type PropertyType = 'condo' | 'house' | 'townhouse' | 'land' | 'commercial' | 'apartment'
export type ListingType = 'sale' | 'rent' | 'both'
export type PropertyStatus = 'draft' | 'active' | 'pending' | 'sold' | 'rented' | 'inactive'

export interface Property {
    id: string
    title: string
    slug: string
    description?: string
    property_type: PropertyType
    listing_type: ListingType

    // Pricing
    price_sale?: number
    price_rent?: number
    price_per_sqm?: number
    currency: string

    // Details
    bedrooms?: number
    bathrooms?: number
    floor_area?: number
    land_area?: number
    floor_number?: number
    total_floors?: number

    // Location
    address: string
    district?: string
    province: string
    postal_code?: string
    latitude?: number
    longitude?: number

    // Features & Amenities
    features?: string[]
    nearby_poi?: Record<string, string[]>

    // Status
    status: PropertyStatus
    is_featured: boolean
    is_verified: boolean

    // SEO
    meta_title?: string
    meta_description?: string
    keywords?: string[]

    // Tracking
    view_count: number
    contact_count: number
    favorite_count: number

    // Ownership
    agent_id?: string
    created_by?: string

    // Timestamps
    created_at: string
    updated_at: string
    published_at?: string
    deleted_at?: string

    // Relations
    images?: PropertyImage[]
    agent?: Profile
}

export interface PropertyImage {
    id: string
    property_id: string
    url: string
    thumbnail_url?: string
    alt_text?: string
    caption?: string
    display_order: number
    is_primary: boolean
    width?: number
    height?: number
    file_size?: number
    uploaded_at: string
}

export interface CreatePropertyInput {
    title: string
    description?: string
    property_type: PropertyType
    listing_type: ListingType
    price_sale?: number
    price_rent?: number
    bedrooms?: number
    bathrooms?: number
    floor_area?: number
    land_area?: number
    address: string
    district?: string
    province: string
    postal_code?: string
    latitude?: number
    longitude?: number
    features?: string[]
    status?: PropertyStatus
    is_featured?: boolean
}

export interface UpdatePropertyInput extends Partial<CreatePropertyInput> {
    id: string
}

export interface PropertyFilters {
    property_type?: PropertyType | PropertyType[]
    listing_type?: ListingType
    price_min?: number
    price_max?: number
    bedrooms_min?: number
    bedrooms_max?: number
    bathrooms_min?: number
    bathrooms_max?: number
    province?: string
    district?: string
    is_featured?: boolean
    status?: PropertyStatus
    search?: string
}

export interface PropertySearchParams extends PropertyFilters {
    page?: number
    per_page?: number
    sort_by?: 'created_at' | 'price_sale' | 'price_rent' | 'view_count' | 'updated_at'
    order?: 'asc' | 'desc'
}
