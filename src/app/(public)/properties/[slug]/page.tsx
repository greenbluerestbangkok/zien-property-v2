import Link from "next/link";
import { notFound } from "next/navigation";
import {
    MapPin,
    Bed,
    Bath,
    Maximize,
    Calendar,
    Phone,
    Mail,
    MessageCircle,
    CheckCircle,
    Star,
    Home,
    ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ShareButton } from "@/components/property/ShareButton";
import { WishlistButton } from "@/components/property/WishlistButton";
import { PropertyMap } from "@/components/property/PropertyMap";

// Property type mappings
const propertyTypeNames: Record<string, string> = {
    house: "บ้านเดี่ยว",
    condo: "คอนโด",
    townhouse: "ทาวน์เฮาส์",
    land: "ที่ดิน",
    commercial: "อาคารพาณิชย์",
    apartment: "อพาร์ทเมนท์"
};

const listingTypeNames: Record<string, string> = {
    sale: "ขาย",
    rent: "เช่า"
};

function formatPrice(price: number): string {
    return new Intl.NumberFormat("th-TH").format(price);
}

function formatDate(date: string): string {
    return new Date(date).toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const supabase = await createClient();
    const { data: property } = await supabase
        .from('properties')
        .select('title, description')
        .eq('slug', slug)
        .single();

    if (!property) {
        return {
            title: 'ไม่พบทรัพย์สิน',
        };
    }

    return {
        title: `${property.title} | ZIEN PROPERTY`,
        description: property.description?.substring(0, 160) || 'รายละเอียดทรัพย์สิน',
    };
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const supabase = await createClient();

    // Fetch property with all relations
    const { data: property, error } = await supabase
        .from('properties')
        .select(`
            *,
            property_details(*),
            locations(*),
            media(url, is_main, display_order, type)
        `)
        .eq('slug', slug)
        .single();

    if (error || !property) {
        notFound();
    }

    // Get main image and sort all images
    const images = property.media?.sort((a: any, b: any) => a.display_order - b.display_order) || [];
    const mainImage = images.find((m: any) => m.is_main) || images[0];

    // Handle property_details - check if it's an array or object
    const details = Array.isArray(property.property_details)
        ? property.property_details[0]
        : property.property_details;

    // Handle locations - check if it's an array or object
    const location = Array.isArray(property.locations)
        ? property.locations[0]
        : property.locations;

    const amenities = details?.amenities || [];

    // Fetch similar properties (same type, similar price range)
    const { data: similarProperties } = await supabase
        .from('properties')
        .select(`
            *,
            property_details(bedrooms, bathrooms, sq_m),
            locations(district, province),
            media(url, is_main)
        `)
        .eq('type', property.type)
        .eq('status', 'available')
        .neq('id', property.id)
        .limit(3);

    // Generate JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'RealEstateListing',
        name: property.title,
        description: property.description,
        url: `${process.env.NEXT_PUBLIC_APP_URL || 'https://zienproperty.com'}/properties/${property.slug}`,
        image: images.map((img: any) => img.url),
        offers: {
            '@type': 'Offer',
            price: property.price,
            priceCurrency: 'THB',
            availability: property.status === 'available' ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            priceSpecification: property.listing_type === 'rent' ? {
                '@type': 'UnitPriceSpecification',
                price: property.price,
                priceCurrency: 'THB',
                unitText: 'MONTH'
            } : undefined
        },
        address: location ? {
            '@type': 'PostalAddress',
            streetAddress: location.address,
            addressLocality: location.district,
            addressRegion: location.province,
            addressCountry: 'TH'
        } : undefined,
        geo: location?.latitude && location?.longitude ? {
            '@type': 'GeoCoordinates',
            latitude: location.latitude,
            longitude: location.longitude
        } : undefined,
        numberOfRooms: details?.bedrooms,
        numberOfBathroomsTotal: details?.bathrooms,
        floorSize: details?.sq_m ? {
            '@type': 'QuantitativeValue',
            value: details.sq_m,
            unitCode: 'MTK'
        } : undefined,
        yearBuilt: details?.year_built,
        amenityFeature: amenities.map((amenity: string) => ({
            '@type': 'LocationFeatureSpecification',
            name: amenity
        }))
    };

    return (
        <>
            {/* JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Breadcrumb */}
            <div className="bg-gray-50 py-3 border-b">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-2 text-sm">
                        <Link href="/" className="text-gray-500 hover:text-[#11224E]">
                            <Home className="h-4 w-4" />
                        </Link>
                        <span className="text-gray-400">/</span>
                        <Link href="/properties" className="text-gray-500 hover:text-[#11224E] flex items-center gap-1">
                            <ArrowLeft className="h-3 w-3" />
                            ทรัพย์สิน
                        </Link>
                        <span className="text-gray-400">/</span>
                        <span className="text-[#11224E] font-medium truncate max-w-[200px]">
                            {property.title}
                        </span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Image Gallery */}
                        <div className="relative rounded-2xl overflow-hidden shadow-xl">
                            <div className="aspect-[16/10] relative">
                                <img
                                    src={mainImage?.url || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa'}
                                    alt={property.title}
                                    className="w-full h-full object-cover"
                                />
                                {property.is_featured && (
                                    <Badge className="absolute top-4 left-4 bg-[#C9A86C] text-white shadow-lg">
                                        <Star className="h-3 w-3 mr-1 fill-current" />
                                        แนะนำ
                                    </Badge>
                                )}
                                <Badge className="absolute top-4 right-4 bg-[#11224E] text-white shadow-lg">
                                    {listingTypeNames[property.listing_type]}
                                </Badge>
                            </div>
                            {/* Thumbnail row */}
                            {images.length > 1 && (
                                <div className="grid grid-cols-4 gap-2 mt-2">
                                    {images.slice(0, 4).map((img: any, i: number) => (
                                        <div
                                            key={i}
                                            className="aspect-[4/3] rounded-lg overflow-hidden border-2 border-transparent hover:border-[#11224E] transition-colors cursor-pointer"
                                        >
                                            <img src={img.url} alt="" className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Title & Quick Info */}
                        <div>
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <div className="flex-1">
                                    <div className="flex gap-2 mb-3">
                                        <Badge variant="outline" className="text-[#11224E] border-[#11224E]">
                                            {propertyTypeNames[property.type]}
                                        </Badge>
                                        <Badge className="bg-[#11224E]">
                                            {listingTypeNames[property.listing_type]}
                                        </Badge>
                                    </div>
                                    <h1 className="text-2xl md:text-3xl font-bold text-[#11224E] mb-3">
                                        {property.title}
                                    </h1>
                                    {location && (
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <MapPin className="h-4 w-4 flex-shrink-0" />
                                            <span>{location.district}, {location.province}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    <WishlistButton propertyId={property.id} />
                                    <ShareButton
                                        title={property.title}
                                        url={`/properties/${property.slug}`}
                                    />
                                </div>
                            </div>

                            {/* Price */}
                            <div className="text-4xl font-bold text-[#11224E] mb-6">
                                ฿{formatPrice(Number(property.price))}
                                {property.listing_type === 'rent' && (
                                    <span className="text-lg font-normal text-gray-500">/เดือน</span>
                                )}
                            </div>

                            {/* Quick Stats */}
                            {details && (
                                <div className="grid grid-cols-4 gap-4 p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border-2 border-gray-100">
                                    {details.bedrooms > 0 && (
                                        <div className="text-center">
                                            <div className="w-12 h-12 mx-auto bg-[#11224E] rounded-full flex items-center justify-center mb-2">
                                                <Bed className="h-6 w-6 text-white" />
                                            </div>
                                            <div className="font-bold text-[#11224E] text-lg">{details.bedrooms}</div>
                                            <div className="text-xs text-gray-500">ห้องนอน</div>
                                        </div>
                                    )}
                                    {details.bathrooms > 0 && (
                                        <div className="text-center">
                                            <div className="w-12 h-12 mx-auto bg-[#11224E] rounded-full flex items-center justify-center mb-2">
                                                <Bath className="h-6 w-6 text-white" />
                                            </div>
                                            <div className="font-bold text-[#11224E] text-lg">{details.bathrooms}</div>
                                            <div className="text-xs text-gray-500">ห้องน้ำ</div>
                                        </div>
                                    )}
                                    {details.sq_m && (
                                        <div className="text-center">
                                            <div className="w-12 h-12 mx-auto bg-[#11224E] rounded-full flex items-center justify-center mb-2">
                                                <Maximize className="h-6 w-6 text-white" />
                                            </div>
                                            <div className="font-bold text-[#11224E] text-lg">{details.sq_m}</div>
                                            <div className="text-xs text-gray-500">ตร.ม.</div>
                                        </div>
                                    )}
                                    {details.year_built && (
                                        <div className="text-center">
                                            <div className="w-12 h-12 mx-auto bg-[#11224E] rounded-full flex items-center justify-center mb-2">
                                                <Calendar className="h-6 w-6 text-white" />
                                            </div>
                                            <div className="font-bold text-[#11224E] text-lg">{details.year_built}</div>
                                            <div className="text-xs text-gray-500">ปีสร้าง</div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Description */}
                        {property.description && (
                            <Card className="border-0 shadow-md">
                                <CardContent className="p-6">
                                    <h2 className="text-xl font-bold text-[#11224E] mb-4 flex items-center gap-2">
                                        <span className="w-1 h-6 bg-[#F87B1B] rounded-full"></span>
                                        รายละเอียด
                                    </h2>
                                    <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                                        {property.description}
                                    </p>
                                </CardContent>
                            </Card>
                        )}

                        {/* Property Details Table */}
                        {details && (
                            <Card className="border-0 shadow-md">
                                <CardContent className="p-6">
                                    <h2 className="text-xl font-bold text-[#11224E] mb-4 flex items-center gap-2">
                                        <span className="w-1 h-6 bg-[#F87B1B] rounded-full"></span>
                                        ข้อมูลทรัพย์
                                    </h2>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {details.sq_m && (
                                            <div className="flex justify-between py-3 border-b">
                                                <span className="text-gray-600">พื้นที่ใช้สอย</span>
                                                <span className="font-semibold">{details.sq_m} ตร.ม.</span>
                                            </div>
                                        )}
                                        {details.land_sq_m && (
                                            <div className="flex justify-between py-3 border-b">
                                                <span className="text-gray-600">ขนาดที่ดิน</span>
                                                <span className="font-semibold">{details.land_sq_m} ตร.ม.</span>
                                            </div>
                                        )}
                                        {details.bedrooms > 0 && (
                                            <div className="flex justify-between py-3 border-b">
                                                <span className="text-gray-600">ห้องนอน</span>
                                                <span className="font-semibold">{details.bedrooms} ห้อง</span>
                                            </div>
                                        )}
                                        {details.bathrooms > 0 && (
                                            <div className="flex justify-between py-3 border-b">
                                                <span className="text-gray-600">ห้องน้ำ</span>
                                                <span className="font-semibold">{details.bathrooms} ห้อง</span>
                                            </div>
                                        )}
                                        {details.parking > 0 && (
                                            <div className="flex justify-between py-3 border-b">
                                                <span className="text-gray-600">ที่จอดรถ</span>
                                                <span className="font-semibold">{details.parking} คัน</span>
                                            </div>
                                        )}
                                        {details.floors && (
                                            <div className="flex justify-between py-3 border-b">
                                                <span className="text-gray-600">จำนวนชั้น</span>
                                                <span className="font-semibold">{details.floors} ชั้น</span>
                                            </div>
                                        )}
                                        {details.furniture && (
                                            <div className="flex justify-between py-3 border-b">
                                                <span className="text-gray-600">เฟอร์นิเจอร์</span>
                                                <span className="font-semibold">
                                                    {details.furniture === 'fully' ? 'ครบ' :
                                                        details.furniture === 'partially' ? 'บางส่วน' : 'ไม่มี'}
                                                </span>
                                            </div>
                                        )}
                                        {details.year_built && (
                                            <div className="flex justify-between py-3 border-b">
                                                <span className="text-gray-600">ปีที่สร้าง</span>
                                                <span className="font-semibold">{details.year_built}</span>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Amenities */}
                        {amenities.length > 0 && (
                            <Card className="border-0 shadow-md">
                                <CardContent className="p-6">
                                    <h2 className="text-xl font-bold text-[#11224E] mb-4 flex items-center gap-2">
                                        <span className="w-1 h-6 bg-[#F87B1B] rounded-full"></span>
                                        สิ่งอำนวยความสะดวก
                                    </h2>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {amenities.map((amenity: string, index: number) => (
                                            <div key={index} className="flex items-center gap-2 text-gray-700 bg-gray-50 p-3 rounded-lg">
                                                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                                                <span className="text-sm">{amenity}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Location */}
                        {location && (
                            <Card className="border-0 shadow-md">
                                <CardContent className="p-6">
                                    <h2 className="text-xl font-bold text-[#11224E] mb-4 flex items-center gap-2">
                                        <span className="w-1 h-6 bg-[#F87B1B] rounded-full"></span>
                                        ที่ตั้ง
                                    </h2>
                                    <p className="text-gray-700 mb-4">{location.address}</p>
                                    {location.bts_mrt_station && (
                                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                                            <span className="text-lg">🚇</span>
                                            <span>ใกล้ {location.bts_mrt_station}</span>
                                            {location.distance_to_bts && (
                                                <span className="text-gray-500">({location.distance_to_bts} ม.)</span>
                                            )}
                                        </div>
                                    )}
                                    {/* Google Maps */}
                                    <PropertyMap
                                        latitude={location.latitude}
                                        longitude={location.longitude}
                                        address={location.address}
                                        propertyTitle={property.title}
                                    />
                                </CardContent>
                            </Card>
                        )}

                        {/* Similar Properties */}
                        {similarProperties && similarProperties.length > 0 && (
                            <Card className="border-0 shadow-md">
                                <CardContent className="p-6">
                                    <h2 className="text-xl font-bold text-[#11224E] mb-6 flex items-center gap-2">
                                        <span className="w-1 h-6 bg-[#F87B1B] rounded-full"></span>
                                        ทรัพย์สินที่คล้ายกัน
                                    </h2>
                                    <div className="grid md:grid-cols-3 gap-4">
                                        {similarProperties.map((sim: any) => {
                                            const simImage = sim.media?.find((m: any) => m.is_main)?.url ||
                                                'https://images.unsplash.com/photo-1560518883-ce09059eeffa';
                                            const simDetails = Array.isArray(sim.property_details)
                                                ? sim.property_details[0]
                                                : sim.property_details;
                                            const simLocation = Array.isArray(sim.locations)
                                                ? sim.locations[0]
                                                : sim.locations;

                                            return (
                                                <Link
                                                    key={sim.id}
                                                    href={`/properties/${sim.slug}`}
                                                    className="group block"
                                                >
                                                    <Card className="border-0 shadow-sm hover:shadow-xl transition-all">
                                                        <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                                                            <img
                                                                src={simImage}
                                                                alt={sim.title}
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                            />
                                                        </div>
                                                        <CardContent className="p-3">
                                                            <h3 className="font-bold text-sm text-[#11224E] mb-2 line-clamp-2 group-hover:text-[#F87B1B] transition-colors">
                                                                {sim.title}
                                                            </h3>
                                                            {simLocation && (
                                                                <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                                                                    <MapPin className="h-3 w-3" />
                                                                    {simLocation.district}
                                                                </div>
                                                            )}
                                                            <div className="text-lg font-bold text-[#11224E]">
                                                                ฿{formatPrice(Number(sim.price))}
                                                            </div>
                                                        </CardContent>
                                                    </Card>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Contact Card */}
                        <Card className="sticky top-24 border-0 shadow-xl">
                            <CardContent className="p-6">
                                <h3 className="font-bold text-[#11224E] text-lg mb-6">สนใจทรัพย์สินนี้?</h3>

                                {/* Contact Form */}
                                <form className="space-y-3" action="/api/leads" method="POST">
                                    <input type="hidden" name="property_id" value={property.id} />
                                    <input type="hidden" name="source" value="website" />

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="ชื่อ-นามสกุล *"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E] focus:border-transparent"
                                    />
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="เบอร์โทรศัพท์ *"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E] focus:border-transparent"
                                    />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="อีเมล"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E] focus:border-transparent"
                                    />
                                    <textarea
                                        name="message"
                                        placeholder="ข้อความ"
                                        rows={3}
                                        defaultValue={`สนใจทรัพย์: ${property.title}`}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E] focus:border-transparent resize-none"
                                    />
                                    <Button type="submit" className="w-full bg-[#F87B1B] hover:bg-[#e06a10] text-white">
                                        <Mail className="h-4 w-4 mr-2" />
                                        ส่งข้อความ
                                    </Button>
                                </form>

                                <Separator className="my-6" />

                                {/* Quick Contact */}
                                <div className="space-y-3">
                                    <Button variant="outline" className="w-full border-[#11224E] text-[#11224E] hover:bg-[#11224E] hover:text-white" asChild>
                                        <a href="tel:02-115-6792">
                                            <Phone className="h-4 w-4 mr-2" />
                                            02-115-6792
                                        </a>
                                    </Button>
                                    <Button className="w-full bg-[#06C755] hover:bg-[#05b34c] text-white" asChild>
                                        <a href="https://lin.ee/sYz3ab7" target="_blank" rel="noopener noreferrer">
                                            <MessageCircle className="h-4 w-4 mr-2" />
                                            LINE: @zienproperty
                                        </a>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Property Stats */}
                        <Card className="border-0 shadow-md">
                            <CardContent className="p-6">
                                <h3 className="font-bold text-[#11224E] mb-4">ข้อมูลทั่วไป</h3>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between items-center py-2 border-b">
                                        <span className="text-gray-600">รหัสทรัพย์</span>
                                        <span className="font-mono font-semibold">#{property.id.substring(0, 8)}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b">
                                        <span className="text-gray-600">เข้าชม</span>
                                        <span className="font-semibold">{property.view_count || 0} ครั้ง</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2">
                                        <span className="text-gray-600">ลงประกาศ</span>
                                        <span className="font-semibold">{formatDate(property.created_at)}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}
