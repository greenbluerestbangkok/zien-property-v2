import Link from "next/link";
import {
    Phone,
    MapPin,
    CheckCircle,
    Shield,
    Users,
    Zap,
    MessageCircle,
    Search,
    FileText,
    TrendingUp,
    Award,
    Clock,
    DollarSign,
    Home,
    Building2,
    Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "ZIEN PROPERTY CO., LTD. - มืออาชีพเรื่องอสังหาฯ",
    description: "บริการรับฝากขาย-เช่า บ้าน คอนโด และที่ดิน พร้อมทำการตลาดฟรี จนกว่าจะขายได้ ครอบคลุมทุกพื้นที่ทั่วประเทศไทย",
    openGraph: {
        title: "ZIEN PROPERTY CO., LTD. - มืออาชีพเรื่องอสังหาฯ",
        description: "บริการรับฝากขาย-เช่า บ้าน คอนโด และที่ดิน พร้อมทำการตลาดฟรี จนกว่าจะขายได้",
        url: "https://zienproperty.co",
        images: ["/images/broker-coverage.png"],
    },
};

// Stats data from original site
const stats = [
    { value: "8+", label: "ปีประสบการณ์", suffix: "" },
    { value: "1,000+", label: "ปิดการขายแล้ว", suffix: "" },
    { value: "95+", label: "% ลูกค้าพึงพอใจ", suffix: "" },
    { value: "500+", label: "ล้านบาท มูลค่าทรัพย์", suffix: "" },
];

// Enhanced stats from original
const enhancedStats = [
    { value: "10,000+", label: "ล้านบาท/ปี", sublabel: "มูลค่าการขายรวม", color: "text-[#F87B1B]", bgColor: "bg-[#F87B1B]" },
    { value: "400+", label: "ทีมงานทั่วประเทศ", sublabel: "นายหน้ามืออาชีพ", color: "text-[#11224E]", bgColor: "bg-[#11224E]" },
    { value: "30 นาที", label: "สถิติขายเร็วที่สุด", sublabel: "บริการรวดเร็ว", color: "text-[#06C755]", bgColor: "bg-[#06C755]" },
    { value: "300 ล้าน", label: "ทรัพย์มูลค่าสูงสุด", sublabel: "ดีลที่ยิ่งใหญ่ที่สุด", color: "text-[#7C3AED]", bgColor: "bg-[#7C3AED]" },
];

// Why choose us data from original
const whyChooseUs = [
    {
        icon: CheckCircle,
        title: "คัดกรองลูกค้าที่มีศักยภาพ",
        description: "ทีมงานมืออาชีพคัดเลือกผู้ซื้อที่จริงจัง ประหยัดเวลาและโอกาส",
        color: "bg-[#F87B1B]",
    },
    {
        icon: DollarSign,
        title: "ประเมินราคาที่เหมาะสม",
        description: "วิเคราะห์ตลาดและประเมินราคาที่ถูกต้อง ขายได้ราคาดีที่สุด",
        color: "bg-[#11224E]",
    },
    {
        icon: MessageCircle,
        title: "เจรจาต่อรองอย่างมือโปร",
        description: "ตัวแทนช่วยเจรจาด้วยความเป็นมืออาชีพ ได้ข้อตกลงที่ดีที่สุด",
        color: "bg-[#11224E]",
    },
    {
        icon: FileText,
        title: "ดูแลเรื่องกฎหมายและเอกสาร",
        description: "ครบครันด้านกฎหมาย เอกสารถูกต้อง การโอนปลอดภัย",
        color: "bg-[#F87B1B]",
    },
    {
        icon: TrendingUp,
        title: "การตลาดครบทุกช่องทาง",
        description: "โปรโมทผ่าน 100+ เว็บไซต์ พร้อมป้ายและการตลาดออฟไลน์",
        color: "bg-[#11224E]",
    },
    {
        icon: Heart,
        title: "ดูแลและให้คำปรึกษา",
        description: "ลดความเครียด มีที่ปรึกษาคอยดูแลทุกขั้นตอน ตั้งแต่ต้นจนจบ",
        color: "bg-[#F87B1B]",
    },
];

// Services from original
const services = [
    {
        icon: "🏠",
        title: "รับฝากขาย/เช่า",
        description: "การตลาดเข้มข้น ถ่ายภาพสวย วิเคราะห์ราคาโดยผู้เชี่ยวชาญ",
        features: ["ถ่ายภาพมืออาชีพ", "การตลาดออนไลน์ครบวงจร", "วิเคราะห์ราคาโดยผู้เชี่ยวชาญ", "ดูแลจนกว่าจะขายได้"],
        recommended: true,
    },
    {
        icon: "🔍",
        title: "จัดหาที่อยู่อาศัย",
        description: "ตามงบประมาณ ในทำเลที่คุณต้องการ",
        features: ["ค้นหาตามความต้องการ", "ภายในงบประมาณที่กำหนด", "ทำเลที่ตั้งตามที่ต้องการ", "ดูแลการเจรจาต่อรอง"],
        recommended: false,
    },
    {
        icon: "💰",
        title: "ปรึกษาสินเชื่อ",
        description: "ดูแลเรื่องยื่นกู้ธนาคาร ฟรี",
        features: ["ให้คำปรึกษาฟรี", "ช่วยเตรียมเอกสาร", "ประสานกับธนาคาร", "ดูแลจนอนุมัติ"],
        recommended: false,
    },
];

// Awards from original
const awards = [
    { icon: "🥇", title: "บริษัทนายหน้าดีเด่น", description: "มูลนิธิประเมินค่า-นายหน้าแห่งประเทศไทย ประจำปี 2562" },
    { icon: "⭐", title: "Top 5 ระดับประเทศ", description: "1 ใน 5 บริษัทนายหน้าชั้นนำของประเทศไทย" },
    { icon: "🎖️", title: "Brand Ambassador", description: "สมาคมนายหน้าอสังหาริมทรัพย์แห่งประเทศไทย" },
];

// Core values from original
const coreValues = [
    { icon: Shield, label: "ความซื่อสัตย์", color: "border-[#F87B1B]", bgColor: "bg-[#F87B1B]" },
    { icon: Users, label: "มืออาชีพ", color: "border-[#11224E]", bgColor: "bg-[#11224E]" },
    { icon: Zap, label: "รวดเร็ว", color: "border-green-500", bgColor: "bg-[#06C755]" },
];

export default function HomePage() {
    return (
        <>
            {/* Hero Section - Matching Original Design */}
            <section className="relative min-h-[80vh] lg:min-h-screen flex items-center bg-gradient-to-br from-[#11224E] via-[#1a3468] to-[#11224E] overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }} />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            มืออาชีพเรื่องอสังหาฯ
                            <br />
                            <span className="text-[#F87B1B]">ดูแลครบ จบทุกขั้นตอน</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
                            บริการรับฝากขาย-เช่า บ้าน คอนโด และที่ดิน พร้อมทำการตลาดฟรี จนกว่าจะขายได้
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                            <Button
                                size="lg"
                                className="bg-[#F87B1B] hover:bg-[#e06a10] text-white px-8 py-6 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all"
                                asChild
                            >
                                <a href="https://lin.ee/sYz3ab7" target="_blank" rel="noopener noreferrer">
                                    ฝากขายทรัพย์กับเรา
                                </a>
                            </Button>
                            <Button
                                size="lg"
                                className="bg-white text-[#11224E] hover:bg-white/90 px-8 py-6 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all"
                                asChild
                            >
                                <Link href="/properties">
                                    ค้นหาทรัพย์สินเอง
                                </Link>
                            </Button>
                        </div>

                        {/* Facebook Follow Button */}
                        <a
                            href="https://www.facebook.com/zienproperty.co"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-white/95 hover:bg-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-white/50 hover:border-[#1877F2] hover:scale-105"
                        >
                            <div className="w-8 h-8 bg-[#1877F2] rounded-full flex items-center justify-center">
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </div>
                            <div className="text-left">
                                <div className="text-sm font-bold text-[#11224E] leading-tight">ติดตามเพจของเรา</div>
                                <div className="text-xs text-gray-600 leading-tight">เซียน พร็อพเพอร์ตี้ - Zien Property</div>
                            </div>
                            <Heart className="w-5 h-5 text-[#1877F2]" />
                        </a>
                    </div>
                </div>
            </section>

            {/* Broker Coverage Map Section */}
            <section className="py-12 lg:py-16 bg-[#EEEEEE]">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#11224E] mb-4">
                            ครอบคลุมทุกพื้นที่ทั่วประเทศไทย
                        </h2>
                        <p className="text-xl text-[#11224E]/80">
                            ทำให้เราสามารถเข้าถึงผู้ซื้อที่มีศักยภาพได้อย่างรวดเร็ว
                        </p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl mx-auto">
                        <img
                            src="/images/broker-coverage.png"
                            alt="ZIEN PROPERTY Broker Coverage - ครอบคลุมทั่วประเทศไทย"
                            className="w-full hover:opacity-90 transition-opacity cursor-pointer"
                        />
                    </div>

                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {stats.map((stat) => (
                            <div key={stat.label} className="group">
                                <div className="text-4xl md:text-5xl font-bold text-[#F87B1B] mb-2 group-hover:scale-110 transition-transform">
                                    {stat.value}
                                </div>
                                <p className="text-gray-600 font-medium">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <span className="bg-[#F87B1B] text-white px-6 py-2 rounded-full text-sm font-semibold tracking-wide shadow-lg inline-block mb-4">
                            เกี่ยวกับเรา
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#11224E] mb-4">
                            รู้จักกับ <span className="text-[#F87B1B]">ZIEN PROPERTY</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            ผู้นำด้านการทำการตลาดและให้คำปรึกษาอสังหาริมทรัพย์ครบวงจร
                        </p>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                        {/* Left: Image */}
                        <div className="relative">
                            <div className="rounded-2xl overflow-hidden shadow-2xl hover:scale-[1.02] transition-transform duration-500">
                                <img
                                    src="/images/Team-image.png"
                                    alt="ทีมงาน ZIEN PROPERTY"
                                    className="w-full h-auto"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-2xl border-4 border-[#F87B1B] hidden md:block">
                                <div className="text-4xl font-bold text-[#11224E] mb-1">8+</div>
                                <div className="text-sm text-gray-600 font-semibold">ปีของความเชี่ยวชาญ</div>
                            </div>
                        </div>

                        {/* Right: Company Story */}
                        <div className="space-y-6">
                            <Card className="border-0 shadow-xl">
                                <CardContent className="p-8">
                                    <div className="flex items-start gap-4 mb-6">
                                        <div className="w-16 h-16 bg-[#F87B1B] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                            <Building2 className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-[#11224E] mb-2">บริษัท เซียน พร็อพเพอร์ตี จำกัด</h3>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Clock className="w-5 h-5 text-[#F87B1B]" />
                                                <span className="font-semibold">ก่อตั้งเมื่อ พฤษภาคม 2559 (2016)</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-4 text-gray-700 leading-relaxed">
                                        <p className="text-lg">
                                            ก่อตั้งขึ้นด้วยแนวคิดหลักที่ว่า <strong className="text-[#11224E]">ความเป็นธรรมและความซื่อสัตย์</strong> คือรากฐานสำคัญในธุรกิจอสังหาริมทรัพย์
                                        </p>
                                        <p>
                                            ปัจจุบัน เราเป็น<strong className="text-[#11224E]">ผู้นำด้านการทำการตลาดและให้คำปรึกษา</strong>ด้านอสังหาริมทรัพย์ทุกชนิด ครอบคลุมพื้นที่กรุงเทพมหานคร ปริมณฑล และทั่วประเทศไทย
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Vision Card */}
                            <div className="bg-[#11224E] text-white p-8 rounded-2xl shadow-2xl">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                        <span className="text-3xl">🎯</span>
                                    </div>
                                    <h3 className="text-2xl font-bold">วิสัยทัศน์</h3>
                                </div>
                                <p className="leading-relaxed text-white/95 text-lg">
                                    สร้างชุมชน Broker มืออาชีพ ทั้งด้านวิชาชีพ คุณธรรม และจรรยาบรรณ พัฒนาระบบมาตรฐานและเป็นผู้เชี่ยวชาญในธุรกิจอสังหาริมทรัพย์แบบครบวงจร
                                </p>
                            </div>

                            {/* Core Values */}
                            <div className="grid grid-cols-3 gap-4">
                                {coreValues.map((value) => (
                                    <div
                                        key={value.label}
                                        className={`bg-white p-4 rounded-xl shadow-lg text-center hover:shadow-2xl transition-shadow border-2 ${value.color}/20 hover:${value.color} group`}
                                    >
                                        <div className={`w-12 h-12 ${value.bgColor} rounded-xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                            <value.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="text-sm font-bold text-[#11224E]">{value.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Statistics */}
                    <div className="mb-16">
                        <h3 className="text-2xl font-bold text-center text-[#11224E] mb-8">📊 ผลงานที่น่าภาคภูมิใจ</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {enhancedStats.map((stat) => (
                                <Card
                                    key={stat.label}
                                    className={`border-2 border-${stat.color}/20 hover:border-${stat.color} hover:scale-105 transition-all duration-300`}
                                >
                                    <CardContent className="pt-8 pb-6 text-center">
                                        <div className={`w-16 h-16 ${stat.bgColor} rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg`}>
                                            <DollarSign className="w-8 h-8 text-white" />
                                        </div>
                                        <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                                        <p className="text-gray-600 text-sm font-semibold">{stat.label}</p>
                                        <p className="text-xs text-gray-500 mt-1">{stat.sublabel}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Photo Gallery */}
                    <div>
                        <h3 className="text-2xl font-bold text-center text-[#11224E] mb-8">📸 บรรยากาศการทำงาน</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {["/images/12.png", "/images/13.png", "/images/14.png", "/images/20.png"].map((img, i) => (
                                <div
                                    key={i}
                                    className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer aspect-video hover:scale-105 duration-300"
                                >
                                    <img
                                        src={img}
                                        alt={`ภาพกิจกรรม ZIEN PROPERTY ${i + 1}`}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards Section */}
            <section className="py-16 bg-[#11224E] text-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            🏆 รางวัลและการยอมรับ
                        </h2>
                        <p className="text-xl text-white/90 mb-8">
                            ความภาคภูมิใจและความมุ่งมั่นของเรา
                        </p>
                        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-[#F87B1B]/50">
                            <img
                                src="/images/awards_collage.png"
                                alt="รางวัลเกียรติยศ บริษัท เซียน พร็อพเพอร์ตี จำกัด"
                                className="w-full h-auto"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {awards.map((award) => (
                            <div key={award.title} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center hover:bg-white/20 transition-all">
                                <div className="text-5xl mb-4">{award.icon}</div>
                                <h3 className="text-xl font-bold mb-3">{award.title}</h3>
                                <p className="text-white/90">{award.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#11224E] mb-4">
                            ทำไมถึงต้องเลือก <span className="text-[#F87B1B] font-bold">ZIEN PROPERTY</span>
                        </h2>
                        <p className="text-xl text-gray-600">
                            ปัญหาที่คุณพบเมื่อขายเอง เราช่วยแก้ได้
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {whyChooseUs.map((item) => (
                            <Card key={item.title} className="border-0 shadow-lg hover:shadow-2xl transition-all">
                                <CardContent className="p-6">
                                    <div className={`w-14 h-14 ${item.color} rounded-full flex items-center justify-center mb-4`}>
                                        <item.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#11224E] mb-3">{item.title}</h3>
                                    <p className="text-gray-600">{item.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#11224E] mb-4">
                            บริการของเรา
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            เรามีบริการครบวงจรสำหรับอสังหาริมทรัพย์ของคุณ
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <Card key={service.title} className="border-2 border-gray-200 hover:shadow-2xl transition-all relative overflow-hidden">
                                {service.recommended && (
                                    <div className="absolute top-4 right-4 bg-[#F87B1B] text-white px-3 py-1 rounded-full text-sm font-bold">
                                        แนะนำ
                                    </div>
                                )}
                                <CardContent className="p-8">
                                    <div className="text-4xl mb-4">{service.icon}</div>
                                    <h3 className="text-2xl font-bold mb-4 text-[#11224E]">{service.title}</h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                                    <ul className="text-sm text-gray-600 space-y-2">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-2">
                                                <CheckCircle className="w-4 h-4 text-green-500" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* CTA Banner */}
                    <div className="mt-12 bg-[#F87B1B] text-white p-8 rounded-2xl text-center">
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">พร้อมเริ่มต้นหรือยัง?</h3>
                        <p className="text-lg mb-6 opacity-90">ปรึกษาฟรี! ไม่มีค่าใช้จ่ายจนกว่าจะขายได้</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" className="bg-white text-[#F87B1B] hover:bg-gray-100" asChild>
                                <a href="https://lin.ee/sYz3ab7" target="_blank" rel="noopener noreferrer">
                                    <MessageCircle className="w-5 h-5 mr-2" />
                                    LINE: @zienproperty
                                </a>
                            </Button>
                            <Button size="lg" className="bg-[#11224E] text-white hover:bg-[#1a3468]" asChild>
                                <a href="tel:02-115-6792">
                                    <Phone className="w-5 h-5 mr-2" />
                                    02-115-6792
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
