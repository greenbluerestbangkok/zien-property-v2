import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, MessageCircle } from "lucide-react";

const footerLinks = {
    services: [
        { name: "ซื้อบ้าน", href: "/properties?type=house&listing=sale" },
        { name: "เช่าคอนโด", href: "/properties?type=condo&listing=rent" },
        { name: "ขายทรัพย์", href: "/services#sell" },
        { name: "ลงประกาศ", href: "/services#list" },
    ],
    company: [
        { name: "เกี่ยวกับเรา", href: "/about" },
        { name: "บริการของเรา", href: "/services" },
        { name: "บทความ", href: "/blog" },
        { name: "ติดต่อเรา", href: "/contact" },
    ],
    legal: [
        { name: "นโยบายความเป็นส่วนตัว", href: "/privacy" },
        { name: "ข้อกำหนดการใช้งาน", href: "/terms" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-[#11224E] text-white">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#11224E] font-bold">
                                Z
                            </div>
                            <div>
                                <span className="text-xl font-bold">ZIEN</span>
                                <span className="text-xl font-light text-[#C9A86C] ml-1">PROPERTY</span>
                            </div>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            ศูนย์รวมอสังหาริมทรัพย์คุณภาพ บ้าน คอนโด ทาวน์เฮาส์ ที่ดิน
                            ในกรุงเทพและปริมณฑล บริการครบวงจร
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://facebook.com/zienproperty"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                            >
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a
                                href="https://line.me/ti/p/@zienproperty"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                            >
                                <MessageCircle className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">บริการ</h3>
                        <ul className="space-y-2">
                            {footerLinks.services.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 hover:text-white text-sm transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">บริษัท</h3>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 hover:text-white text-sm transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">ติดต่อเรา</h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="tel:02-115-6792"
                                    className="flex items-start gap-3 text-gray-300 hover:text-white text-sm transition-colors"
                                >
                                    <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                    <span>02-115-6792</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:zien.property@gmail.com"
                                    className="flex items-start gap-3 text-gray-300 hover:text-white text-sm transition-colors"
                                >
                                    <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                    <span>zien.property@gmail.com</span>
                                </a>
                            </li>
                            <li>
                                <div className="flex items-start gap-3 text-gray-300 text-sm">
                                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                    <span>99/21 หมู่ที่ 13 ตำบลบางแก้ว<br />อำเภอบางพลี จ.สมุทรปราการ 10540</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} ZIEN PROPERTY. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        {footerLinks.legal.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-gray-400 hover:text-white text-sm transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
