import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "ติดต่อเรา",
    description: "ติดต่อ ZIEN PROPERTY สำหรับการซื้อ ขาย เช่า อสังหาริมทรัพย์ หรือสอบถามข้อมูลเพิ่มเติม",
};

const contactInfo = [
    {
        icon: Phone,
        title: "โทรศัพท์",
        value: "02-115-6792",
        href: "tel:02-115-6792",
        description: "โทรหาเราได้ทุกวัน",
    },
    {
        icon: Mail,
        title: "อีเมล",
        value: "zien.property@gmail.com",
        href: "mailto:zien.property@gmail.com",
        description: "ตอบกลับภายใน 24 ชม.",
    },
    {
        icon: MessageCircle,
        title: "LINE",
        value: "@zienproperty",
        href: "https://line.me/ti/p/@zienproperty",
        description: "แชทกับเราได้เลย",
    },
    {
        icon: Clock,
        title: "เวลาทำการ",
        value: "จันทร์-เสาร์ 09:00-18:00",
        description: "หยุดวันอาทิตย์",
    },
];

export default function ContactPage() {
    return (
        <>
            {/* Hero */}
            <section className="bg-gradient-to-br from-[#11224E] to-[#1a3468] text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">ติดต่อเรา</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto">
                        พร้อมให้บริการและตอบทุกคำถามของคุณ ทีมงาน ZIEN PROPERTY
                        ยินดีช่วยเหลือคุณในทุกเรื่องเกี่ยวกับอสังหาริมทรัพย์
                    </p>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((item) => (
                            <Card key={item.title} className="text-center border-0 shadow-md">
                                <CardContent className="p-6">
                                    <div className="w-14 h-14 rounded-2xl bg-[#11224E]/10 flex items-center justify-center mx-auto mb-4">
                                        <item.icon className="h-6 w-6 text-[#11224E]" />
                                    </div>
                                    <h3 className="font-bold text-[#11224E] mb-1">{item.title}</h3>
                                    {item.href ? (
                                        <a
                                            href={item.href}
                                            target={item.href.startsWith('http') ? '_blank' : undefined}
                                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                            className="text-lg font-medium text-[#C9A86C] hover:underline"
                                        >
                                            {item.value}
                                        </a>
                                    ) : (
                                        <p className="text-lg font-medium text-gray-800">{item.value}</p>
                                    )}
                                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-2xl font-bold text-[#11224E] mb-6">ส่งข้อความถึงเรา</h2>
                            <form className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            ชื่อ-นามสกุล *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E]"
                                            placeholder="ชื่อของคุณ"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            เบอร์โทรศัพท์ *
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E]"
                                            placeholder="0xx-xxx-xxxx"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        อีเมล
                                    </label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E]"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        หัวข้อ *
                                    </label>
                                    <select
                                        required
                                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E]"
                                    >
                                        <option value="">เลือกหัวข้อ</option>
                                        <option value="buy">สนใจซื้อทรัพย์สิน</option>
                                        <option value="sell">ต้องการฝากขาย</option>
                                        <option value="rent">สนใจเช่า</option>
                                        <option value="consult">ขอคำปรึกษา</option>
                                        <option value="other">อื่นๆ</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        ข้อความ *
                                    </label>
                                    <textarea
                                        required
                                        rows={5}
                                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#11224E] resize-none"
                                        placeholder="รายละเอียดที่ต้องการสอบถาม..."
                                    />
                                </div>
                                <Button size="lg" className="w-full md:w-auto bg-[#11224E] hover:bg-[#1a3468]">
                                    <Send className="h-4 w-4 mr-2" />
                                    ส่งข้อความ
                                </Button>
                            </form>
                        </div>

                        {/* Map & Address */}
                        <div>
                            <h2 className="text-2xl font-bold text-[#11224E] mb-6">ที่ตั้งสำนักงาน</h2>
                            <Card className="border-0 shadow-md overflow-hidden">
                                <div className="aspect-video bg-gray-200 flex items-center justify-center">
                                    <div className="text-center text-gray-500">
                                        <MapPin className="h-8 w-8 mx-auto mb-2" />
                                        <p>แผนที่ Google Maps</p>
                                        <p className="text-sm">(จะเชื่อมต่อหลัง Setup)</p>
                                    </div>
                                </div>
                                <CardContent className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#11224E]/10 flex items-center justify-center flex-shrink-0">
                                            <MapPin className="h-5 w-5 text-[#11224E]" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#11224E] mb-1">ZIEN PROPERTY</h3>
                                            <p className="text-gray-600">
                                                99/21 หมู่ที่ 13 ตำบลบางแก้ว<br />
                                                อำเภอบางพลี จังหวัดสมุทรปราการ 10540
                                            </p>
                                            <a
                                                href="https://maps.google.com/?q=ZIEN+PROPERTY+สมุทรปราการ"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block mt-3 text-[#C9A86C] hover:underline text-sm font-medium"
                                            >
                                                ดูเส้นทางใน Google Maps →
                                            </a>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
