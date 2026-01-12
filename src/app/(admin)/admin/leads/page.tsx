import Link from "next/link";
import {
    Search,
    Phone,
    Mail,
    MoreHorizontal,
    MessageCircle,
    Clock,
    User,
    CheckCircle,
    XCircle,
    Eye,
} from "lucide-react";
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
    title: "ลูกค้าที่สนใจ | Admin",
};

const statusColors: Record<string, string> = {
    new: "bg-red-100 text-red-700",
    contacted: "bg-blue-100 text-blue-700",
    qualified: "bg-green-100 text-green-700",
    viewing_scheduled: "bg-amber-100 text-amber-700",
    viewing_completed: "bg-purple-100 text-purple-700",
    offer_made: "bg-pink-100 text-pink-700",
    closed_won: "bg-emerald-100 text-emerald-700",
    closed_lost: "bg-gray-100 text-gray-700",
    nurturing: "bg-indigo-100 text-indigo-700",
};

const statusLabels: Record<string, string> = {
    new: "ใหม่",
    contacted: "ติดต่อแล้ว",
    qualified: "มีศักยภาพ",
    viewing_scheduled: "นัดดู",
    viewing_completed: "ดูแล้ว",
    offer_made: "ยื่นข้อเสนอ",
    closed_won: "ปิดการขาย",
    closed_lost: "ยกเลิก",
    nurturing: "ติดตาม",
};

function formatTimeAgo(date: string): string {
    const now = new Date();
    const created = new Date(date);
    const diffMs = now.getTime() - created.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return "เมื่อสักครู่";
    if (diffMins < 60) return `${diffMins} นาทีที่แล้ว`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} ชั่วโมงที่แล้ว`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays} วันที่แล้ว`;
    const diffWeeks = Math.floor(diffDays / 7);
    return `${diffWeeks} สัปดาห์ที่แล้ว`;
}

export default async function AdminLeadsPage() {
    // Use admin client to bypass RLS for admin pages
    const { createAdminClient } = await import("@/lib/supabase/server");
    const supabase = createAdminClient();

    // Fetch all leads with related property info
    const { data: leads, error } = await supabase
        .from("leads")
        .select(`
            *,
            properties(title, slug, type)
        `)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching leads:", error);
    }

    const totalLeads = leads?.length || 0;
    const newLeadsCount = leads?.filter((l) => l.status === "new").length || 0;
    const contactedCount = leads?.filter((l) => l.status === "contacted").length || 0;
    const qualifiedCount =
        leads?.filter(
            (l) => l.status === "qualified" || l.status === "viewing_scheduled"
        ).length || 0;

    return (
        <>
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#11224E]">
                        ลูกค้าที่สนใจทรัพย์สิน
                    </h1>
                    <p className="text-gray-500">
                        Lead ทั้งหมด {totalLeads} รายการ ({newLeadsCount} รายการใหม่)
                    </p>
                </div>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                        <div className="text-2xl font-bold text-[#11224E]">{totalLeads}</div>
                        <div className="text-sm text-gray-500">ทั้งหมด</div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm border-l-4 border-l-red-500">
                    <CardContent className="p-4">
                        <div className="text-2xl font-bold text-red-600">{newLeadsCount}</div>
                        <div className="text-sm text-gray-500">Lead ใหม่</div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                        <div className="text-2xl font-bold text-blue-600">{contactedCount}</div>
                        <div className="text-sm text-gray-500">ติดต่อแล้ว</div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                        <div className="text-2xl font-bold text-green-600">
                            {qualifiedCount}
                        </div>
                        <div className="text-sm text-gray-500">มีศักยภาพ</div>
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
                                placeholder="ค้นหาตามชื่อ, เบอร์โทร, อีเมล..."
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E]"
                            />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Select>
                                <SelectTrigger className="w-[130px]">
                                    <SelectValue placeholder="สถานะ" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">ทั้งหมด</SelectItem>
                                    <SelectItem value="new">ใหม่</SelectItem>
                                    <SelectItem value="contacted">ติดต่อแล้ว</SelectItem>
                                    <SelectItem value="qualified">มีศักยภาพ</SelectItem>
                                    <SelectItem value="viewing_scheduled">นัดดู</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select>
                                <SelectTrigger className="w-[120px]">
                                    <SelectValue placeholder="ช่องทาง" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">ทั้งหมด</SelectItem>
                                    <SelectItem value="website_form">เว็บไซต์</SelectItem>
                                    <SelectItem value="line">LINE</SelectItem>
                                    <SelectItem value="facebook">Facebook</SelectItem>
                                    <SelectItem value="phone">โทรศัพท์</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Leads Table */}
            <Card className="border-0 shadow-sm">
                <CardContent className="p-0">
                    {leads && leads.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[250px]">ลูกค้า</TableHead>
                                    <TableHead>ทรัพย์สินที่สนใจ</TableHead>
                                    <TableHead>ข้อความ</TableHead>
                                    <TableHead>สถานะ</TableHead>
                                    <TableHead>เวลา</TableHead>
                                    <TableHead className="text-right">การดำเนินการ</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {leads.map((lead) => {
                                    const property = Array.isArray(lead.properties)
                                        ? lead.properties[0]
                                        : lead.properties;

                                    return (
                                        <TableRow
                                            key={lead.id}
                                            className={!lead.is_read ? "bg-blue-50/50" : ""}
                                        >
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className={`w-10 h-10 rounded-full flex items-center justify-center ${lead.is_read
                                                            ? "bg-gray-100"
                                                            : "bg-[#11224E]"
                                                            }`}
                                                    >
                                                        <User
                                                            className={`h-5 w-5 ${lead.is_read
                                                                ? "text-gray-500"
                                                                : "text-white"
                                                                }`}
                                                        />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-medium text-gray-900">
                                                                {lead.name}
                                                            </span>
                                                            {!lead.is_read && (
                                                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                                            {lead.phone && (
                                                                <>
                                                                    <Phone className="h-3 w-3" />
                                                                    {lead.phone}
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                {property ? (
                                                    <Link
                                                        href={`/properties/${property.slug}`}
                                                        target="_blank"
                                                        className="text-[#11224E] hover:underline line-clamp-2"
                                                    >
                                                        {property.title}
                                                    </Link>
                                                ) : (
                                                    <span className="text-gray-500 text-sm">
                                                        ติดต่อทั่วไป
                                                    </span>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <p className="text-sm text-gray-600 line-clamp-2 max-w-[200px]">
                                                    {lead.message || "ไม่มีข้อความ"}
                                                </p>
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={statusColors[lead.status || "new"]}>
                                                    {statusLabels[lead.status || "new"]}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1 text-sm text-gray-500">
                                                    <Clock className="h-3 w-3" />
                                                    {formatTimeAgo(lead.created_at)}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    {lead.phone && (
                                                        <Button variant="ghost" size="icon" asChild>
                                                            <a href={`tel:${lead.phone}`}>
                                                                <Phone className="h-4 w-4 text-green-600" />
                                                            </a>
                                                        </Button>
                                                    )}
                                                    {lead.email && (
                                                        <Button variant="ghost" size="icon" asChild>
                                                            <a href={`mailto:${lead.email}`}>
                                                                <Mail className="h-4 w-4 text-blue-600" />
                                                            </a>
                                                        </Button>
                                                    )}
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>
                                                                เปลี่ยนสถานะ
                                                            </DropdownMenuLabel>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem>
                                                                <CheckCircle className="mr-2 h-4 w-4 text-blue-600" />
                                                                ติดต่อแล้ว
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem>
                                                                <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                                                                มีศักยภาพ
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem>
                                                                <Clock className="mr-2 h-4 w-4 text-amber-600" />
                                                                นัดดู
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem className="text-red-600">
                                                                <XCircle className="mr-2 h-4 w-4" />
                                                                ยกเลิก
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    ) : (
                        <div className="p-12 text-center">
                            <MessageCircle className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                ยังไม่มีข้อมูล Lead
                            </h3>
                            <p className="text-gray-500 mb-4">
                                เมื่อมีลูกค้าสนใจทรัพย์สินจะแสดงที่นี่
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </>
    );
}
