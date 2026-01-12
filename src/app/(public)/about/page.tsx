import Link from "next/link";
import {
    Award,
    Users,
    Target,
    Heart,
    CheckCircle,
    Phone,
    Mail,
    MapPin,
    ArrowRight,
    Building2,
    Handshake,
    TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "เกี่ยวกับเรา",
    description: "รู้จัก ZIEN PROPERTY ศูนย์รวมอสังหาริมทรัพย์คุณภาพ ด้วยประสบการณ์กว่า 10 ปี",
};

const values = [
    {
        icon: Target,
        title: "มุ่งมั่น",
        description: "มุ่งมั่นในการให้บริการที่ดีที่สุดแก่ลูกค้าทุกท่าน",
    },
    {
        icon: Handshake,
        title: "ซื่อสัตย์",
        description: "ดำเนินธุรกิจด้วยความซื่อสัตย์และโปร่งใส",
    },
    {
        icon: Heart,
        title: "ใส่ใจ",
        description: "ใส่ใจในทุกรายละเอียดและความต้องการของลูกค้า",
    },
    {
        icon: TrendingUp,
        title: "พัฒนา",
        description: "พัฒนาตัวเองและบริการอย่างต่อเนื่อง",
    },
];

const team = [
    {
        name: "คุณสมชาย ใจดี",
        role: "ผู้ก่อตั้ง / CEO",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
        bio: "ประสบการณ์กว่า 15 ปีในวงการอสังหาริมทรัพย์",
    },
    {
        name: "คุณสมหญิง รักดี",
        role: "ผู้จัดการฝ่ายขาย",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
        bio: "ผู้เชี่ยวชาญด้านการตลาดอสังหาริมทรัพย์",
    },
    {
        name: "คุณวิชัย ปราชญ์",
        role: "ที่ปรึกษาด้านกฎหมาย",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
        bio: "ทนายความผู้เชี่ยวชาญด้านนิติกรรมสัญญา",
    },
];

const milestones = [
    { year: "2016", event: "ก่อตั้งบริษัท ZIEN PROPERTY" },
    { year: "2018", event: "ขยายสาขาครอบคลุมกรุงเทพและปริมณฑล" },
    { year: "2020", event: "ปิดการขายทรัพย์สินครบ 100 รายการ" },
    { year: "2022", event: "เปิดตัวระบบออนไลน์เต็มรูปแบบ" },
    { year: "2024", event: "ขยายบริการครอบคลุมภาคตะวันออก" },
    { year: "2026", event: "อัพเกรดสู่ระบบ Enterprise" },
];

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section className="bg-gradient-to-br from-[#11224E] to-[#1a3468] text-white py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            เกี่ยวกับ
                            <span className="text-[#C9A86C] block">ZIEN PROPERTY</span>
                        </h1>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            เราคือศูนย์รวมอสังหาริมทรัพย์คุณภาพ ด้วยประสบการณ์กว่า 10 ปี
                            ในการให้บริการด้านการซื้อ ขาย เช่า และฝากขายอสังหาริมทรัพย์
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-12 bg-white border-b">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-[#11224E] mb-2">10+</div>
                            <div className="text-gray-600">ปีประสบการณ์</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-[#11224E] mb-2">500+</div>
                            <div className="text-gray-600">ทรัพย์สินในระบบ</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-[#11224E] mb-2">300+</div>
                            <div className="text-gray-600">ลูกค้าที่พึงพอใจ</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-[#11224E] mb-2">98%</div>
                            <div className="text-gray-600">อัตราความสำเร็จ</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-[#11224E] mb-6">
                                เรื่องราวของเรา
                            </h2>
                            <div className="space-y-4 text-gray-600 leading-relaxed">
                                <p>
                                    ZIEN PROPERTY ก่อตั้งขึ้นในปี 2559 ด้วยความมุ่งมั่นที่จะเป็นตัวกลาง
                                    ที่เชื่อมต่อผู้ซื้อและผู้ขายอสังหาริมทรัพย์อย่างมีประสิทธิภาพ
                                </p>
                                <p>
                                    เราได้รวบรวมทีมผู้เชี่ยวชาญที่มีประสบการณ์ในวงการอสังหาริมทรัพย์
                                    มากกว่า 15 ปี พร้อมให้คำปรึกษาและดูแลทุกขั้นตอน
                                    ตั้งแต่การเลือกทรัพย์สินจนถึงการโอนกรรมสิทธิ์
                                </p>
                                <p>
                                    ด้วยความซื่อสัตย์ ความใส่ใจ และการบริการที่เป็นเลิศ
                                    เราได้รับความไว้วางใจจากลูกค้ากว่า 300 รายทั่วประเทศ
                                </p>
                            </div>
                            <Button className="mt-6 bg-[#11224E] hover:bg-[#1a3468]" asChild>
                                <Link href="/contact">
                                    ติดต่อเรา
                                    <ArrowRight className="h-4 w-4 ml-2" />
                                </Link>
                            </Button>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                                alt="ZIEN Property Office"
                                className="rounded-2xl shadow-2xl"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-[#C9A86C] text-white p-6 rounded-xl shadow-xl">
                                <Award className="h-8 w-8 mb-2" />
                                <div className="font-bold text-lg">บริษัทนายหน้าจดทะเบียน</div>
                                <div className="text-sm opacity-90">ใบอนุญาตถูกต้องตามกฎหมาย</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-16 lg:py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#11224E] mb-4">
                            ค่านิยมของเรา
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            หลักการที่เราใช้ในการดำเนินธุรกิจและให้บริการลูกค้า
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value) => (
                            <Card key={value.title} className="border-0 shadow-md text-center">
                                <CardContent className="pt-8 pb-6">
                                    <div className="w-16 h-16 rounded-2xl bg-[#11224E] flex items-center justify-center mx-auto mb-4">
                                        <value.icon className="h-8 w-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#11224E] mb-2">
                                        {value.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm">{value.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#11224E] mb-4">
                            เส้นทางของเรา
                        </h2>
                    </div>
                    <div className="max-w-3xl mx-auto">
                        <div className="relative">
                            {/* Line */}
                            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2" />

                            {milestones.map((milestone, i) => (
                                <div key={milestone.year} className={`relative flex items-center gap-6 mb-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                    <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                                        <Card className="border-0 shadow-md">
                                            <CardContent className="p-4">
                                                <div className="font-bold text-[#C9A86C] mb-1">{milestone.year}</div>
                                                <div className="text-gray-700">{milestone.event}</div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                    <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-[#11224E] rounded-full flex items-center justify-center z-10">
                                        <CheckCircle className="h-4 w-4 text-white" />
                                    </div>
                                    <div className="flex-1 hidden md:block" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-16 lg:py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#11224E] mb-4">
                            ทีมงานของเรา
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            ผู้เชี่ยวชาญที่พร้อมดูแลคุณในทุกขั้นตอน
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {team.map((member) => (
                            <Card key={member.name} className="border-0 shadow-md overflow-hidden">
                                <div className="aspect-square">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <CardContent className="p-6 text-center">
                                    <h3 className="font-bold text-[#11224E] text-lg mb-1">
                                        {member.name}
                                    </h3>
                                    <div className="text-[#C9A86C] text-sm mb-3">{member.role}</div>
                                    <p className="text-gray-600 text-sm">{member.bio}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 lg:py-24 bg-[#11224E] text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        พร้อมเริ่มต้นกับเรา?
                    </h2>
                    <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                        ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรี ไม่ว่าคุณจะต้องการซื้อ ขาย หรือเช่า
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-[#C9A86C] hover:bg-[#b89a5c]" asChild>
                            <Link href="/properties">
                                <Building2 className="h-5 w-5 mr-2" />
                                ดูทรัพย์สิน
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#11224E]" asChild>
                            <Link href="/contact">
                                <Phone className="h-5 w-5 mr-2" />
                                ติดต่อเรา
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
