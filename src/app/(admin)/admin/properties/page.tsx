import Link from "next/link";
import {
    Plus,
    Search,
    Eye,
    Building2,
    Star,
} from "lucide-react";
import { PropertyActions } from "@/components/admin/PropertyActions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "จัดการทรัพย์สิน | Admin",
};

const propertyTypeNames: Record<string, string> = {
    house: "บ้านเดี่ยว",
    condo: "คอนโด",
    townhouse: "ทาวน์เฮาส์",
    land: "ที่ดิน",
    commercial: "อาคารพาณิชย์",
    apartment: "อพาร์ทเมนท์",
};

const listingTypeNames: Record<string, string> = {
    sale: "ขาย",
    rent: "เช่า",
};

const statusColors: Record<string, string> = {
    available: "bg-green-100 text-green-700",
    pending: "bg-amber-100 text-amber-700",
    sold: "bg-purple-100 text-purple-700",
    rented: "bg-blue-100 text-blue-700",
    inactive: "bg-gray-100 text-gray-700",
    draft: "bg-gray-100 text-gray-600",
};

const statusLabels: Record<string, string> = {
    available: "ว่าง",
    pending: "รอตรวจสอบ",
    sold: "ขายแล้ว",
    rented: "ให้เช่าแล้ว",
    inactive: "ไม่แสดง",
    draft: "ร่าง",
};

function formatPrice(price: number): string {
    return new Intl.NumberFormat("th-TH").format(price);
}

export default async function AdminPropertiesPage() {
    // Use admin client to bypass RLS for admin pages
    const { createAdminClient } = await import("@/lib/supabase/server");
    const supabase = createAdminClient();

    // Fetch all properties with relations
    const { data: properties, error } = await supabase
        .from("properties")
        .select(`
            *,
            locations(district, province),
            property_details(bedrooms, bathrooms, sq_m),
            media(url, is_main)
        `)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching properties:", error);
    }

    const totalProperties = properties?.length || 0;
    const activeProperties = properties?.filter((p) => p.status === "available").length || 0;
    const pendingProperties = properties?.filter((p) => p.status === "pending").length || 0;
    const soldProperties = properties?.filter((p) => p.status === "sold" || p.status === "rented").length || 0;

    return (
        <>
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#11224E]">จัดการทรัพย์สิน</h1>
                    <p className="text-gray-500">
                        ทรัพย์สินทั้งหมด {totalProperties} รายการ ({activeProperties} กำลังประกาศ)
                    </p>
                </div>
                <Button className="bg-[#11224E] hover:bg-[#1a3468]" asChild>
                    <Link href="/admin/properties/new">
                        <Plus className="h-4 w-4 mr-2" />
                        เพิ่มทรัพย์สินใหม่
                    </Link>
                </Button>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                        <div className="text-2xl font-bold text-[#11224E]">{totalProperties}</div>
                        <div className="text-sm text-gray-500">ทั้งหมด</div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                        <div className="text-2xl font-bold text-green-600">{activeProperties}</div>
                        <div className="text-sm text-gray-500">กำลังประกาศ</div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                        <div className="text-2xl font-bold text-amber-600">{pendingProperties}</div>
                        <div className="text-sm text-gray-500">รอตรวจสอบ</div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                        <div className="text-2xl font-bold text-purple-600">{soldProperties}</div>
                        <div className="text-sm text-gray-500">ปิดการขาย</div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card className="border-0 shadow-sm mb-6">
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="ค้นหาตามชื่อ, รหัส, ทำเล..."
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E]"
                            />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Select>
                                <SelectTrigger className="w-[130px]">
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
                                    <SelectValue placeholder="สถานะ" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">ทั้งหมด</SelectItem>
                                    <SelectItem value="available">ว่าง</SelectItem>
                                    <SelectItem value="sold">ขายแล้ว</SelectItem>
                                    <SelectItem value="inactive">ไม่แสดง</SelectItem>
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
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Properties Table */}
            <Card className="border-0 shadow-sm">
                <CardContent className="p-0">
                    {properties && properties.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[400px]">ทรัพย์สิน</TableHead>
                                    <TableHead>ราคา</TableHead>
                                    <TableHead>สถานะ</TableHead>
                                    <TableHead className="text-center">เข้าชม</TableHead>
                                    <TableHead className="text-right">การดำเนินการ</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {properties.map((property) => {
                                    const location = Array.isArray(property.locations)
                                        ? property.locations[0]
                                        : property.locations;
                                    const details = Array.isArray(property.property_details)
                                        ? property.property_details[0]
                                        : property.property_details;
                                    const mainImage =
                                        property.media?.find((m: any) => m.is_main)?.url ||
                                        property.media?.[0]?.url ||
                                        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&q=80";

                                    return (
                                        <TableRow key={property.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={mainImage}
                                                        alt={property.title}
                                                        className="w-16 h-12 rounded-lg object-cover"
                                                    />
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-medium text-gray-900 line-clamp-1">
                                                                {property.title}
                                                            </span>
                                                            {property.is_featured && (
                                                                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                                            <Badge variant="outline" className="text-xs">
                                                                {propertyTypeNames[property.type]}
                                                            </Badge>
                                                            {location && <span>{location.district}</span>}
                                                        </div>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="font-medium text-[#11224E]">
                                                    ฿{formatPrice(Number(property.price))}
                                                    {property.listing_type === "rent" && (
                                                        <span className="font-normal text-gray-500 text-sm">
                                                            /ด.
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    {listingTypeNames[property.listing_type]}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={statusColors[property.status]}>
                                                    {statusLabels[property.status]}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <div className="flex items-center justify-center gap-1 text-gray-600">
                                                    <Eye className="h-4 w-4" />
                                                    {property.view_count || 0}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <PropertyActions
                                                    propertyId={property.id}
                                                    propertySlug={property.slug}
                                                    propertyTitle={property.title}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    ) : (
                        <div className="p-12 text-center">
                            <Building2 className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                ยังไม่มีทรัพย์สิน
                            </h3>
                            <p className="text-gray-500 mb-4">
                                เริ่มต้นโดยการเพิ่มทรัพย์สินแรกของคุณ
                            </p>
                            <Button className="bg-[#F87B1B] hover:bg-[#e06a10]" asChild>
                                <Link href="/admin/properties/new">
                                    <Plus className="h-4 w-4 mr-2" />
                                    เพิ่มทรัพย์สินใหม่
                                </Link>
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </>
    );
}
