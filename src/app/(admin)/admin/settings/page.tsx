"use client";

import { useState } from "react";
import {
    Settings,
    Building2,
    User,
    Bell,
    Shield,
    Database,
    Globe,
    Mail,
    Phone,
    MessageCircle,
    Save,
    Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

const tabs = [
    { id: "general", label: "ทั่วไป", icon: Building2 },
    { id: "contact", label: "ข้อมูลติดต่อ", icon: Phone },
    { id: "seo", label: "SEO", icon: Globe },
    { id: "notifications", label: "แจ้งเตือน", icon: Bell },
    { id: "security", label: "ความปลอดภัย", icon: Shield },
];

export default function AdminSettingsPage() {
    const [activeTab, setActiveTab] = useState("general");
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        setIsLoading(true);
        await new Promise((r) => setTimeout(r, 1500));
        toast.success("บันทึกการตั้งค่าสำเร็จ");
        setIsLoading(false);
    };

    return (
        <>
            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#11224E]">ตั้งค่า</h1>
                    <p className="text-gray-500">จัดการการตั้งค่าเว็บไซต์และระบบ</p>
                </div>
                <Button
                    className="bg-[#11224E] hover:bg-[#1a3468]"
                    disabled={isLoading}
                    onClick={handleSave}
                >
                    <Save className="h-4 w-4 mr-2" />
                    {isLoading ? "กำลังบันทึก..." : "บันทึก"}
                </Button>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
                {/* Sidebar Navigation */}
                <Card className="border-0 shadow-sm h-fit">
                    <CardContent className="p-4">
                        <nav className="space-y-1">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === tab.id
                                            ? "bg-[#11224E] text-white"
                                            : "text-gray-600 hover:bg-gray-100"
                                        }`}
                                >
                                    <tab.icon className="h-5 w-5" />
                                    {tab.label}
                                </button>
                            ))}
                        </nav>
                    </CardContent>
                </Card>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-6">
                    {/* General Settings */}
                    {activeTab === "general" && (
                        <>
                            <Card className="border-0 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <Building2 className="h-5 w-5 text-[#11224E]" />
                                        ข้อมูลบริษัท
                                    </CardTitle>
                                    <CardDescription>
                                        ข้อมูลพื้นฐานของบริษัทที่จะแสดงบนเว็บไซต์
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <Label htmlFor="site_name">ชื่อเว็บไซต์</Label>
                                        <Input
                                            id="site_name"
                                            defaultValue="ZIEN PROPERTY"
                                            className="mt-1"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="tagline">คำโปรย</Label>
                                        <Input
                                            id="tagline"
                                            defaultValue="ศูนย์รวมอสังหาริมทรัพย์คุณภาพ"
                                            className="mt-1"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="description">คำอธิบาย</Label>
                                        <Textarea
                                            id="description"
                                            defaultValue="ZIEN PROPERTY ให้บริการด้านอสังหาริมทรัพย์ครบวงจร ตั้งแต่ซื้อ ขาย เช่า และฝากขาย"
                                            className="mt-1"
                                        />
                                    </div>
                                    <Separator />
                                    <div>
                                        <Label>โลโก้</Label>
                                        <div className="mt-2 flex items-center gap-4">
                                            <div className="w-20 h-20 bg-[#11224E] rounded-xl flex items-center justify-center text-white font-bold text-2xl">
                                                Z
                                            </div>
                                            <Button variant="outline">
                                                <Upload className="h-4 w-4 mr-2" />
                                                อัปโหลดโลโก้ใหม่
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </>
                    )}

                    {/* Contact Settings */}
                    {activeTab === "contact" && (
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Phone className="h-5 w-5 text-[#11224E]" />
                                    ข้อมูลติดต่อ
                                </CardTitle>
                                <CardDescription>
                                    ช่องทางการติดต่อที่จะแสดงบนเว็บไซต์
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="phone" className="flex items-center gap-2">
                                            <Phone className="h-4 w-4" /> โทรศัพท์
                                        </Label>
                                        <Input
                                            id="phone"
                                            defaultValue="02-115-6792"
                                            className="mt-1"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="mobile" className="flex items-center gap-2">
                                            <Phone className="h-4 w-4" /> มือถือ
                                        </Label>
                                        <Input
                                            id="mobile"
                                            defaultValue="081-234-5678"
                                            className="mt-1"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label htmlFor="email" className="flex items-center gap-2">
                                        <Mail className="h-4 w-4" /> อีเมล
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        defaultValue="zien.property@gmail.com"
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="line" className="flex items-center gap-2">
                                        <MessageCircle className="h-4 w-4" /> LINE ID
                                    </Label>
                                    <Input
                                        id="line"
                                        defaultValue="@zienproperty"
                                        className="mt-1"
                                    />
                                </div>
                                <Separator />
                                <div>
                                    <Label htmlFor="address">ที่อยู่</Label>
                                    <Textarea
                                        id="address"
                                        defaultValue="99/21 หมู่ที่ 13 ตำบลบางแก้ว อำเภอบางพลี จังหวัดสมุทรปราการ 10540"
                                        className="mt-1"
                                    />
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="lat">Latitude</Label>
                                        <Input
                                            id="lat"
                                            defaultValue="13.5874"
                                            className="mt-1"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="lng">Longitude</Label>
                                        <Input
                                            id="lng"
                                            defaultValue="100.6947"
                                            className="mt-1"
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* SEO Settings */}
                    {activeTab === "seo" && (
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Globe className="h-5 w-5 text-[#11224E]" />
                                    SEO Settings
                                </CardTitle>
                                <CardDescription>
                                    การตั้งค่าเพื่อเพิ่มอันดับในผลการค้นหา
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <Label htmlFor="meta_title">Meta Title</Label>
                                    <Input
                                        id="meta_title"
                                        defaultValue="ZIEN PROPERTY | ซื้อ ขาย เช่า อสังหาริมทรัพย์"
                                        className="mt-1"
                                    />
                                    <p className="text-xs text-gray-400 mt-1">แนะนำ 50-60 ตัวอักษร</p>
                                </div>
                                <div>
                                    <Label htmlFor="meta_description">Meta Description</Label>
                                    <Textarea
                                        id="meta_description"
                                        defaultValue="ZIEN PROPERTY ศูนย์รวมอสังหาริมทรัพย์คุณภาพ บ้าน คอนโด ทาวน์เฮาส์ ที่ดิน ในกรุงเทพและปริมณฑล บริการครบวงจร"
                                        className="mt-1"
                                    />
                                    <p className="text-xs text-gray-400 mt-1">แนะนำ 150-160 ตัวอักษร</p>
                                </div>
                                <div>
                                    <Label htmlFor="keywords">Keywords</Label>
                                    <Input
                                        id="keywords"
                                        defaultValue="อสังหาริมทรัพย์, บ้านขาย, คอนโดเช่า, ซื้อบ้าน, ขายบ้าน"
                                        className="mt-1"
                                    />
                                    <p className="text-xs text-gray-400 mt-1">คั่นด้วยเครื่องหมาย ,</p>
                                </div>
                                <Separator />
                                <div>
                                    <Label htmlFor="google_analytics">Google Analytics ID</Label>
                                    <Input
                                        id="google_analytics"
                                        placeholder="GA-XXXXXXXXX-X"
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="facebook_pixel">Facebook Pixel ID</Label>
                                    <Input
                                        id="facebook_pixel"
                                        placeholder="XXXXXXXXXXXXXXXXX"
                                        className="mt-1"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Notification Settings */}
                    {activeTab === "notifications" && (
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Bell className="h-5 w-5 text-[#11224E]" />
                                    การแจ้งเตือน
                                </CardTitle>
                                <CardDescription>
                                    ตั้งค่าการแจ้งเตือนทางอีเมลและการแจ้งเตือนอื่นๆ
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <div className="font-medium">แจ้งเตือน Lead ใหม่</div>
                                        <div className="text-sm text-gray-500">ได้รับแจ้งเตือนเมื่อมีลูกค้าติดต่อเข้ามา</div>
                                    </div>
                                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                                </div>
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <div className="font-medium">สรุปรายวัน</div>
                                        <div className="text-sm text-gray-500">รับสรุปยอดเข้าชมและ Lead ทุกวัน</div>
                                    </div>
                                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                                </div>
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <div className="font-medium">สรุปรายสัปดาห์</div>
                                        <div className="text-sm text-gray-500">รับรายงานสถิติทุกสัปดาห์</div>
                                    </div>
                                    <input type="checkbox" className="w-5 h-5" />
                                </div>
                                <Separator />
                                <div>
                                    <Label htmlFor="notification_email">อีเมลรับแจ้งเตือน</Label>
                                    <Input
                                        id="notification_email"
                                        type="email"
                                        defaultValue="admin@zienproperty.com"
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="line_token">LINE Notify Token</Label>
                                    <Input
                                        id="line_token"
                                        type="password"
                                        placeholder="สำหรับแจ้งเตือนผ่าน LINE"
                                        className="mt-1"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Security Settings */}
                    {activeTab === "security" && (
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Shield className="h-5 w-5 text-[#11224E]" />
                                    ความปลอดภัย
                                </CardTitle>
                                <CardDescription>
                                    ตั้งค่าความปลอดภัยและการเข้าถึง
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <div className="font-medium">Two-Factor Authentication</div>
                                        <div className="text-sm text-gray-500">เพิ่มความปลอดภัยด้วยการยืนยันตัวตนสองขั้นตอน</div>
                                    </div>
                                    <Button variant="outline" size="sm">เปิดใช้งาน</Button>
                                </div>
                                <Separator />
                                <div>
                                    <Label>เปลี่ยนรหัสผ่าน</Label>
                                    <div className="space-y-3 mt-2">
                                        <Input type="password" placeholder="รหัสผ่านปัจจุบัน" />
                                        <Input type="password" placeholder="รหัสผ่านใหม่" />
                                        <Input type="password" placeholder="ยืนยันรหัสผ่านใหม่" />
                                        <Button variant="outline">อัปเดตรหัสผ่าน</Button>
                                    </div>
                                </div>
                                <Separator />
                                <div>
                                    <Label>Active Sessions</Label>
                                    <div className="mt-2 p-4 border rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <div className="font-medium">Chrome บน MacOS</div>
                                                <div className="text-sm text-gray-500">กรุงเทพฯ • ใช้งานอยู่</div>
                                            </div>
                                            <Button variant="outline" size="sm" className="text-red-600">ออกจากระบบ</Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </>
    );
}
