import Link from "next/link";
import {
    Building2,
    Users,
    TrendingUp,
    Eye,
    ArrowUpRight,
    Plus,
    MoreHorizontal,
    Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";

function formatPrice(price: number): string {
    return new Intl.NumberFormat("th-TH").format(price);
}

function formatTimeAgo(date: string): string {
    const now = new Date();
    const created = new Date(date);
    const diffMs = now.getTime() - created.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 60) return `${diffMins} นาทีที่แล้ว`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} ชั่วโมงที่แล้ว`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} วันที่แล้ว`;
}

const statusColors: Record<string, string> = {
    new: "bg-red-100 text-red-700",
    contacted: "bg-blue-100 text-blue-700",
    viewing: "bg-amber-100 text-amber-700",
    available: "bg-green-100 text-green-700",
    pending: "bg-amber-100 text-amber-700",
    sold: "bg-purple-100 text-purple-700",
    inactive: "bg-gray-100 text-gray-700",
};

const statusLabels: Record<string, string> = {
    new: "ใหม่",
    contacted: "ติดต่อแล้ว",
    viewing: "นัดดู",
    available: "ประกาศ",
    pending: "รอดำเนินการ",
    sold: "ขายแล้ว",
    inactive: "ปิดการขาย",
};

export default async function AdminDashboardPage() {
    // Use admin client to bypass RLS for admin pages
    const { createAdminClient } = await import("@/lib/supabase/server");
    const supabase = createAdminClient();

    // Fetch statistics
    const { count: totalProperties } = await supabase
        .from('properties')
        .select('*', { count: 'exact', head: true });

    const { count: activeProperties } = await supabase
        .from('properties')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'available');

    const { count: totalLeads } = await supabase
        .from('leads')
        .select('*', { count: 'exact', head: true });

    const { data: viewsData } = await supabase
        .from('properties')
        .select('view_count');

    const totalViews = viewsData?.reduce((sum, prop) => sum + (prop.view_count || 0), 0) || 0;

    // Fetch recent properties
    const { data: recentProperties } = await supabase
        .from('properties')
        .select(`
            *,
            locations(district, province),
            media(url, is_main)
        `)
        .order('created_at', { ascending: false })
        .limit(3);

    // Fetch recent leads
    const { data: recentLeads } = await supabase
        .from('leads')
        .select(`
            *,
            properties(title)
        `)
        .order('created_at', { ascending: false })
        .limit(4);

    const stats = [
        {
            title: "ทรัพย์สินทั้งหมด",
            value: totalProperties?.toString() || "0",
            change: "+0",
            changeType: "increase",
            icon: Building2,
            color: "bg-blue-500",
        },
        {
            title: "กำลังประกาศ",
            value: activeProperties?.toString() || "0",
            change: "+0",
            changeType: "increase",
            icon: Eye,
            color: "bg-green-500",
        },
        {
            title: "Lead ทั้งหมด",
            value: totalLeads?.toString() || "0",
            change: "+0",
            changeType: "increase",
            icon: Users,
            color: "bg-amber-500",
        },
        {
            title: "ยอดเข้าชม",
            value: totalViews.toLocaleString('th-TH'),
            change: "+0%",
            changeType: "increase",
            icon: TrendingUp,
            color: "bg-purple-500",
        },
    ];

    return (
        <>
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-[#11224E] to-[#1a3468] rounded-2xl p-6 mb-6 text-white">
                <h1 className="text-2xl font-bold mb-2">สวัสดี, Admin! 👋</h1>
                <p className="text-gray-300">ยินดีต้อนรับเข้าสู่ระบบจัดการ ZIEN PROPERTY</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {stats.map((stat) => (
                    <Card key={stat.title} className="border-0 shadow-sm">
                        <CardContent className="p-4 md:p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                                    <stat.icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                                </div>
                                <Badge className="bg-green-100 text-green-700">
                                    <ArrowUpRight className="h-3 w-3 mr-1" />
                                    {stat.change}
                                </Badge>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold text-[#11224E]">{stat.value}</h3>
                            <p className="text-gray-500 text-sm">{stat.title}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Content Grid */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Leads */}
                <Card className="border-0 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-lg font-bold text-[#11224E]">
                            ลูกค้าที่สนใจล่าสุด
                        </CardTitle>
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/admin/leads">ดูทั้งหมด</Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="p-0">
                        {recentLeads && recentLeads.length > 0 ? (
                            <div className="divide-y">
                                {recentLeads.map((lead) => {
                                    const property = Array.isArray(lead.properties) ? lead.properties[0] : lead.properties;
                                    return (
                                        <div key={lead.id} className="p-4 hover:bg-gray-50 transition-colors">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="font-medium text-gray-900 truncate">
                                                            {lead.name}
                                                        </span>
                                                        <Badge className={statusColors[lead.status || 'new']}>
                                                            {statusLabels[lead.status || 'new']}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-sm text-gray-600 truncate">
                                                        {property?.title || 'ไม่ระบุทรัพย์สิน'}
                                                    </p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-xs text-gray-400 flex items-center gap-1">
                                                            <Clock className="h-3 w-3" />
                                                            {formatTimeAgo(lead.created_at)}
                                                        </span>
                                                    </div>
                                                </div>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="p-8 text-center text-gray-500">
                                ยังไม่มีข้อมูล Lead
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Recent Properties */}
                <Card className="border-0 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-lg font-bold text-[#11224E]">
                            ทรัพย์สินล่าสุด
                        </CardTitle>
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/admin/properties">ดูทั้งหมด</Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="p-0">
                        {recentProperties && recentProperties.length > 0 ? (
                            <div className="divide-y">
                                {recentProperties.map((property) => {
                                    const location = Array.isArray(property.locations)
                                        ? property.locations[0]
                                        : property.locations;
                                    const mainImage = property.media?.find((m: any) => m.is_main)?.url ||
                                        property.media?.[0]?.url ||
                                        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200&q=80';

                                    return (
                                        <div key={property.id} className="p-4 hover:bg-gray-50 transition-colors">
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={mainImage}
                                                    alt={property.title}
                                                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="font-medium text-gray-900 truncate">
                                                            {property.title}
                                                        </span>
                                                        <Badge className={statusColors[property.status]}>
                                                            {statusLabels[property.status]}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-sm text-gray-500">
                                                        {location?.district || 'ไม่ระบุที่อยู่'}
                                                    </p>
                                                    <div className="flex items-center justify-between mt-1">
                                                        <span className="font-bold text-[#11224E]">
                                                            ฿{formatPrice(Number(property.price))}
                                                            {property.listing_type === 'rent' && (
                                                                <span className="font-normal text-gray-500 text-sm">
                                                                    /เดือน
                                                                </span>
                                                            )}
                                                        </span>
                                                        <span className="text-xs text-gray-400 flex items-center gap-1">
                                                            <Eye className="h-3 w-3" />
                                                            {property.view_count || 0}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="p-8 text-center text-gray-500">
                                ยังไม่มีข้อมูลทรัพย์สิน
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <div className="mt-6">
                <h2 className="font-bold text-[#11224E] mb-4">การดำเนินการด่วน</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
                        <Link href="/admin/properties/new">
                            <Plus className="h-5 w-5" />
                            <span>เพิ่มทรัพย์สิน</span>
                        </Link>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
                        <Link href="/admin/leads">
                            <Users className="h-5 w-5" />
                            <span>จัดการ Lead</span>
                        </Link>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
                        <Link href="/admin/analytics">
                            <TrendingUp className="h-5 w-5" />
                            <span>ดูรายงาน</span>
                        </Link>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
                        <Link href="/admin/settings">
                            <Building2 className="h-5 w-5" />
                            <span>ตั้งค่าเว็บไซต์</span>
                        </Link>
                    </Button>
                </div>
            </div>
        </>
    );
}
