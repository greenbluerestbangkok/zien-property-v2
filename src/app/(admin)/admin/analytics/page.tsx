import {
    BarChart3,
    TrendingUp,
    Eye,
    Users,
    Building2,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

// Mock analytics data
const stats = [
    {
        title: "ยอดเข้าชมทั้งหมด",
        value: "12,456",
        change: "+18%",
        changeType: "increase",
        icon: Eye,
        color: "bg-blue-500",
    },
    {
        title: "Lead ทั้งหมด",
        value: "89",
        change: "+24%",
        changeType: "increase",
        icon: Users,
        color: "bg-green-500",
    },
    {
        title: "ทรัพย์สินที่ขายได้",
        value: "12",
        change: "+2",
        changeType: "increase",
        icon: Building2,
        color: "bg-purple-500",
    },
    {
        title: "มูลค่าขายรวม",
        value: "฿45.2M",
        change: "+32%",
        changeType: "increase",
        icon: TrendingUp,
        color: "bg-amber-500",
    },
];

const topProperties = [
    { id: 1, name: "บ้านเดี่ยว รามอินทรา", views: 1245, leads: 12 },
    { id: 2, name: "คอนโด สุขุมวิท", views: 987, leads: 18 },
    { id: 3, name: "ทาวน์เฮาส์ ลาดพร้าว", views: 756, leads: 8 },
    { id: 4, name: "ที่ดิน บางนา", views: 543, leads: 6 },
    { id: 5, name: "คอนโด Life Asoke", views: 421, leads: 9 },
];

const trafficSources = [
    { source: "Google Search", visits: 4532, percentage: 45 },
    { source: "Facebook", visits: 2345, percentage: 24 },
    { source: "Direct", visits: 1876, percentage: 19 },
    { source: "LINE", visits: 987, percentage: 10 },
    { source: "Other", visits: 216, percentage: 2 },
];

const monthlyData = [
    { month: "ก.ค.", views: 8500, leads: 45 },
    { month: "ส.ค.", views: 9200, leads: 52 },
    { month: "ก.ย.", views: 8800, leads: 48 },
    { month: "ต.ค.", views: 10500, leads: 61 },
    { month: "พ.ย.", views: 11200, leads: 72 },
    { month: "ธ.ค.", views: 12456, leads: 89 },
];

export default function AdminAnalyticsPage() {
    return (
        <>
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#11224E]">รายงาน</h1>
                    <p className="text-gray-500">ภาพรวมและสถิติการใช้งานเว็บไซต์</p>
                </div>
                <Select defaultValue="30days">
                    <SelectTrigger className="w-[180px]">
                        <Calendar className="h-4 w-4 mr-2" />
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="7days">7 วันที่ผ่านมา</SelectItem>
                        <SelectItem value="30days">30 วันที่ผ่านมา</SelectItem>
                        <SelectItem value="90days">90 วันที่ผ่านมา</SelectItem>
                        <SelectItem value="year">ปีนี้</SelectItem>
                    </SelectContent>
                </Select>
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
                                <Badge
                                    className={`${stat.changeType === "increase"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {stat.changeType === "increase" ? (
                                        <ArrowUpRight className="h-3 w-3 mr-1" />
                                    ) : (
                                        <ArrowDownRight className="h-3 w-3 mr-1" />
                                    )}
                                    {stat.change}
                                </Badge>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold text-[#11224E]">{stat.value}</h3>
                            <p className="text-gray-500 text-sm">{stat.title}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
                {/* Traffic Chart Placeholder */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg text-[#11224E]">
                            ยอดเข้าชมรายเดือน
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-64 flex items-end gap-4 justify-around pb-4 border-b">
                            {monthlyData.map((data, i) => (
                                <div key={data.month} className="flex flex-col items-center gap-2">
                                    <div
                                        className="w-8 md:w-12 bg-[#11224E] rounded-t transition-all hover:bg-[#C9A86C]"
                                        style={{ height: `${(data.views / 14000) * 180}px` }}
                                    />
                                    <span className="text-xs text-gray-500">{data.month}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-center gap-6 mt-4">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#11224E]" />
                                <span className="text-sm text-gray-600">ยอดเข้าชม</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Traffic Sources */}
                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg text-[#11224E]">
                            แหล่งที่มาของผู้เยี่ยมชม
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {trafficSources.map((source) => (
                                <div key={source.source}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm text-gray-700">{source.source}</span>
                                        <span className="text-sm text-gray-500">{source.visits.toLocaleString()}</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-[#11224E] rounded-full transition-all"
                                            style={{ width: `${source.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Top Properties */}
            <Card className="border-0 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg text-[#11224E]">
                        ทรัพย์สินยอดนิยม
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">อันดับ</th>
                                    <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">ชื่อทรัพย์สิน</th>
                                    <th className="text-right py-3 px-4 font-medium text-gray-500 text-sm">ยอดเข้าชม</th>
                                    <th className="text-right py-3 px-4 font-medium text-gray-500 text-sm">Lead</th>
                                    <th className="text-right py-3 px-4 font-medium text-gray-500 text-sm">Conversion</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topProperties.map((property, i) => (
                                    <tr key={property.id} className="border-b last:border-0 hover:bg-gray-50">
                                        <td className="py-3 px-4">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${i === 0 ? 'bg-amber-100 text-amber-700' :
                                                    i === 1 ? 'bg-gray-100 text-gray-600' :
                                                        i === 2 ? 'bg-orange-100 text-orange-700' :
                                                            'bg-gray-50 text-gray-500'
                                                }`}>
                                                {i + 1}
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 font-medium text-gray-800">{property.name}</td>
                                        <td className="py-3 px-4 text-right text-gray-600">{property.views.toLocaleString()}</td>
                                        <td className="py-3 px-4 text-right">
                                            <Badge variant="outline">{property.leads}</Badge>
                                        </td>
                                        <td className="py-3 px-4 text-right text-gray-600">
                                            {((property.leads / property.views) * 100).toFixed(1)}%
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </>
    );
}
