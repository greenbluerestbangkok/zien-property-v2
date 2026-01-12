import Link from "next/link";
import {
    Home,
    Building2,
    TrendingUp,
    FileText,
    Shield,
    Users,
    CheckCircle,
    ArrowRight,
    Phone,
    MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "บริการของเรา",
    description: "บริการด้านอสังหาริมทรัพย์ครบวงจร ซื้อ ขาย เช่า ฝากขาย และให้คำปรึกษา",
};

const services = [
    {
        icon: Home,
        title: "บริการซื้อบ้าน",
        description: "ค้นหาบ้านในฝันจากรายการทรัพย์สินคุณภาพกว่า 500 รายการ พร้อมทีมที่ปรึกษาดูแลทุกขั้นตอน",
        features: [
            "ค้นหาทรัพย์สินตรงความต้องการ",
            "นัดดูบ้านพร้อมผู้เชี่ยวชาญ",
            "ให้คำปรึกษาด้านสินเชื่อ",
            "ดูแลจนกว่าจะโอนกรรมสิทธิ์",
        ],
        href: "/properties?listing=sale",
    },
    {
        icon: Building2,
        title: "บริการเช่าอสังหาฯ",
        description: "คอนโด อพาร์ทเมนท์ บ้านเช่า หลากหลายทำเลทั่วกรุงเทพฯ พร้อมบริการตรวจสอบสัญญา",
        features: [
            "ทรัพย์สินให้เช่าหลากหลาย",
            "ตรวจสอบสัญญาให้ฟรี",
            "ไม่มีค่านายหน้าจากผู้เช่า",
            "รับประกันทรัพย์สินคุณภาพ",
        ],
        href: "/properties?listing=rent",
    },
    {
        icon: TrendingUp,
        title: "บริการฝากขาย-เช่า",
        description: "ให้เราช่วยขายหรือปล่อยเช่าทรัพย์สินของคุณได้รวดเร็วด้วยทีมการตลาดมืออาชีพ",
        features: [
            "ถ่ายภาพและวิดีโอระดับมืออาชีพ",
            "โปรโมตผ่านหลากหลายช่องทาง",
            "คัดกรองผู้สนใจคุณภาพ",
            "เจรจาต่อรองให้ได้ราคาดี",
        ],
        href: "/contact?subject=consign",
    },
    {
        icon: FileText,
        title: "บริการด้านสินเชื่อ",
        description: "ช่วยเตรียมเอกสารและประสานงานกับธนาคารเพื่อให้คุณได้สินเชื่อที่ดีที่สุด",
        features: [
            "วิเคราะห์กำลังซื้อ",
            "เตรียมเอกสารครบถ้วน",
            "เปรียบเทียบธนาคารหลายแห่ง",
            "ติดตามผลจนอนุมัติ",
        ],
        href: "/contact?subject=loan",
    },
    {
        icon: Shield,
        title: "บริการด้านกฎหมาย",
        description: "ทีมทนายความพร้อมให้คำปรึกษาและดูแลด้านนิติกรรมสัญญาอสังหาริมทรัพย์",
        features: [
            "ตรวจสอบเอกสารสิทธิ์",
            "ร่างและตรวจสัญญา",
            "ดำเนินการโอนกรรมสิทธิ์",
            "ให้คำปรึกษาด้านภาษี",
        ],
        href: "/contact?subject=legal",
    },
    {
        icon: Users,
        title: "บริการประเมินราคา",
        description: "ประเมินมูลค่าทรัพย์สินอย่างถูกต้องโดยผู้เชี่ยวชาญที่มีใบอนุญาต",
        features: [
            "ประเมินโดยผู้เชี่ยวชาญ",
            "วิเคราะห์ตลาดเปรียบเทียบ",
            "รายงานประเมินเป็นลายลักษณ์อักษร",
            "ให้คำแนะนำราคาที่เหมาะสม",
        ],
        href: "/contact?subject=appraisal",
    },
];

const process = [
    {
        step: 1,
        title: "ติดต่อเรา",
        description: "แจ้งความต้องการของคุณผ่านโทรศัพท์ LINE หรือเว็บไซต์",
    },
    {
        step: 2,
        title: "ปรึกษาผู้เชี่ยวชาญ",
        description: "ทีมงานจะรับฟังความต้องการและให้คำปรึกษาเบื้องต้น",
    },
    {
        step: 3,
        title: "นำเสนอทรัพย์สิน",
        description: "คัดเลือกและนำเสนอทรัพย์สินที่ตรงกับความต้องการ",
    },
    {
        step: 4,
        title: "นัดดูสถานที่",
        description: "พาไปดูทรัพย์สินจริงพร้อมผู้เชี่ยวชาญ",
    },
    {
        step: 5,
        title: "เจรจาและทำสัญญา",
        description: "ช่วยเจรจาต่อรองและดูแลเอกสารสัญญา",
    },
    {
        step: 6,
        title: "โอนกรรมสิทธิ์",
        description: "ดำเนินการโอนกรรมสิทธิ์และส่งมอบทรัพย์สิน",
    },
];

export default function ServicesPage() {
    return (
        <>
            {/* Hero */}
            <section className="bg-gradient-to-br from-[#11224E] to-[#1a3468] text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">บริการของเรา</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        บริการด้านอสังหาริมทรัพย์ครบวงจร ตั้งแต่ซื้อ ขาย เช่า
                        ไปจนถึงสินเชื่อและกฎหมาย ดูแลโดยทีมผู้เชี่ยวชาญ
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <Card key={service.title} className="border-0 shadow-lg hover:shadow-xl transition-shadow group">
                                <CardHeader>
                                    <div className="w-14 h-14 rounded-2xl bg-[#11224E] flex items-center justify-center mb-4 group-hover:bg-[#C9A86C] transition-colors">
                                        <service.icon className="h-7 w-7 text-white" />
                                    </div>
                                    <CardTitle className="text-xl text-[#11224E]">
                                        {service.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 mb-4">{service.description}</p>
                                    <ul className="space-y-2 mb-6">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                                                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button variant="outline" className="w-full group-hover:bg-[#11224E] group-hover:text-white transition-colors" asChild>
                                        <Link href={service.href}>
                                            เรียนรู้เพิ่มเติม
                                            <ArrowRight className="h-4 w-4 ml-2" />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-16 lg:py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#11224E] mb-4">
                            ขั้นตอนการทำงาน
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            เราดูแลคุณทุกขั้นตอน ตั้งแต่เริ่มต้นจนถึงส่งมอบทรัพย์สิน
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {process.map((item) => (
                            <div key={item.step} className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-full bg-[#11224E] text-white flex items-center justify-center font-bold text-lg">
                                        {item.step}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#11224E] mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 lg:py-24 bg-[#11224E] text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        พร้อมเริ่มต้นหรือยัง?
                    </h2>
                    <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                        ติดต่อเราวันนี้ รับคำปรึกษาฟรี ไม่มีค่าใช้จ่ายแอบแฝง
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="bg-[#C9A86C] hover:bg-[#b89a5c]" asChild>
                            <a href="tel:02-115-6792">
                                <Phone className="h-5 w-5 mr-2" />
                                02-115-6792
                            </a>
                        </Button>
                        <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#11224E]" asChild>
                            <a href="https://line.me/ti/p/@zienproperty" target="_blank" rel="noopener noreferrer">
                                <MessageCircle className="h-5 w-5 mr-2" />
                                LINE: @zienproperty
                            </a>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
