import Link from "next/link";
import { Search, MapPin, SlidersHorizontal, Grid3X3, List, Star, Bed, Bath, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
    title: "ค้นหาทรัพย์สิน",
    description: "ค้นหาบ้าน คอนโด ทาวน์เฮาส์ ที่ดิน ราคาดี ทำเลเยี่ยม กับ ZIEN PROPERTY",
};

// Property type mapping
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

function formatPrice(price: number, listingType: string): string {
    const formatted = new Intl.NumberFormat("th-TH").format(price);
    return listingType === 'rent' ? `${formatted}/เดือน` : formatted;
}

export default async function PropertiesPage() {
    const supabase = await createClient();

    // Fetch properties with all related data
    const { data: properties, error } = await supabase
        .from('properties')
        .select(`
            *,
            property_details(*),
            locations(*),
            media(url, is_main, display_order)
        `)
        .eq('status', 'available')
        .not('published_at', 'is', null)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching properties:', error);
    }

    const propertyCount = properties?.length || 0;

    return (
        <>
            {/* Page Header */}
            <section className="bg-gradient-to-br from-[#11224E] to-[#1a3468] text-white py-12">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">ค้นหาทรัพย์ที่ต้องการ</h1>
                    <p className="text-gray-300">
                        พบทรัพย์สิน {propertyCount} รายการ พร้อมให้คุณเลือก
                    </p>
                </div>
            </section>

            {/* Search & Filters */}
            <section className="bg-white border-b py-4 sticky top-16 z-30">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Search */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="ค้นหาตามชื่อ, ทำเล..."
                                className="w-full pl-10 pr-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E]"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex flex-wrap gap-2">
                            <Select>
                                <SelectTrigger className="w-[140px]">
                                    <SelectValue placeholder="ประเภท" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">ทั้งหมด</SelectItem>
                                    <SelectItem value="house">บ้านเดี่ยว</SelectItem>
                                    <SelectItem value="condo">คอนโด</SelectItem>
                                    <SelectItem value="townhouse">ทาวน์เฮาส์</SelectItem>
                                    <SelectItem value="land">ที่ดิน</SelectItem>
                                </SelectContent>
                            </Select>

                            <Select>
                                <SelectTrigger className="w-[120px]">
                                    <SelectValue placeholder="ซื้อ/เช่า" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">ทั้งหมด</SelectItem>
                                    <SelectItem value="sale">ขาย</SelectItem>
                                    <SelectItem value="rent">เช่า</SelectItem>
                                </SelectContent>
                            </Select>

                            <Select>
                                <SelectTrigger className="w-[140px]">
                                    <SelectValue placeholder="ราคา" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">ทุกราคา</SelectItem>
                                    <SelectItem value="0-3m">ไม่เกิน 3 ล้าน</SelectItem>
                                    <SelectItem value="3-5m">3 - 5 ล้าน</SelectItem>
                                    <SelectItem value="5-10m">5 - 10 ล้าน</SelectItem>
                                    <SelectItem value="10m+">10 ล้านขึ้นไป</SelectItem>
                                </SelectContent>
                            </Select>

                            <Button variant="outline">
                                <SlidersHorizontal className="h-4 w-4 mr-2" />
                                ตัวกรองเพิ่มเติม
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Results */}
            <section className="py-8 bg-gray-50 min-h-screen">
                <div className="container mx-auto px-4">
                    {/* Results Header */}
                    <div className="flex items-center justify-between mb-6">
                        <p className="text-gray-600">
                            พบ <span className="font-bold text-[#11224E]">{propertyCount}</span> รายการ
                        </p>
                        <div className="flex items-center gap-2">
                            <Select defaultValue="newest">
                                <SelectTrigger className="w-[150px]">
                                    <SelectValue placeholder="เรียงตาม" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="newest">ใหม่ล่าสุด</SelectItem>
                                    <SelectItem value="price-low">ราคา: ต่ำ-สูง</SelectItem>
                                    <SelectItem value="price-high">ราคา: สูง-ต่ำ</SelectItem>
                                    <SelectItem value="popular">ยอดนิยม</SelectItem>
                                </SelectContent>
                            </Select>
                            <div className="hidden sm:flex border rounded-lg overflow-hidden">
                                <Button variant="ghost" size="icon" className="rounded-none bg-[#11224E] text-white">
                                    <Grid3X3 className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="rounded-none">
                                    <List className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Property Grid */}
                    {properties && properties.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {properties.map((property) => {
                                // Get main image
                                const mainImage = property.media?.find((m: any) => m.is_main)?.url ||
                                    property.media?.[0]?.url ||
                                    'https://images.unsplash.com/photo-1560518883-ce09059eeffa';

                                const details = property.property_details?.[0];
                                const location = property.locations?.[0];

                                return (
                                    <Card key={property.id} className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300">
                                        <Link href={`/properties/${property.slug}`}>
                                            <div className="relative aspect-[4/3] overflow-hidden">
                                                <img
                                                    src={mainImage}
                                                    alt={property.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                                {property.is_featured && (
                                                    <Badge className="absolute top-3 left-3 bg-[#C9A86C]">
                                                        <Star className="h-3 w-3 mr-1 fill-current" />
                                                        แนะนำ
                                                    </Badge>
                                                )}
                                                <Badge className="absolute top-3 right-3 bg-[#11224E]">
                                                    {listingTypeNames[property.listing_type]}
                                                </Badge>
                                                <Badge className="absolute bottom-3 left-3 bg-white/90 text-gray-700">
                                                    {propertyTypeNames[property.type]}
                                                </Badge>
                                            </div>
                                            <CardContent className="p-4">
                                                {location && (
                                                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                                                        <MapPin className="h-4 w-4 flex-shrink-0" />
                                                        <span className="line-clamp-1">
                                                            {location.district}, {location.province}
                                                        </span>
                                                    </div>
                                                )}
                                                <h3 className="font-bold text-[#11224E] mb-3 line-clamp-2 group-hover:text-[#C9A86C] transition-colors min-h-[3rem]">
                                                    {property.title}
                                                </h3>
                                                {details && (
                                                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                                                        {details.bedrooms > 0 && (
                                                            <div className="flex items-center gap-1">
                                                                <Bed className="h-4 w-4" />
                                                                {details.bedrooms}
                                                            </div>
                                                        )}
                                                        {details.bathrooms > 0 && (
                                                            <div className="flex items-center gap-1">
                                                                <Bath className="h-4 w-4" />
                                                                {details.bathrooms}
                                                            </div>
                                                        )}
                                                        {details.sq_m && (
                                                            <div className="flex items-center gap-1">
                                                                <Maximize className="h-4 w-4" />
                                                                {details.sq_m} ตร.ม.
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                                <div className="text-2xl font-bold text-[#11224E]">
                                                    ฿{formatPrice(Number(property.price), property.listing_type)}
                                                </div>
                                            </CardContent>
                                        </Link>
                                    </Card>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">ไม่พบทรัพย์สินที่ค้นหา</p>
                            <p className="text-gray-400 mt-2">ลองปรับเปลี่ยนตัวกรองเพื่อค้นหาทรัพย์สินอื่นๆ</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
