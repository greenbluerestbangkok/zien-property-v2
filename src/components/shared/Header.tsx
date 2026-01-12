"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, Search, Home, Building2, FileText, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

// เมนูหลักตามที่ผู้ใช้ต้องการ
const navigation = [
    { name: "หน้าแรก", href: "/", icon: Home },
    { name: "ค้นหาทรัพย์ที่ต้องการ", href: "/properties", icon: Search },
    { name: "บทความ", href: "/blog", icon: FileText },
    { name: "เกี่ยวกับเรา", href: "/about", icon: Info },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-[#11224E] text-white shadow-lg">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <img
                        src="/images/Header Logo.png"
                        alt="ZIEN PROPERTY Logo"
                        className="h-10 w-auto"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-1">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="px-4 py-2 text-sm font-medium text-white hover:text-[#F87B1B] hover:bg-white/10 rounded-lg transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-3">
                    <Button
                        className="bg-[#F87B1B] hover:bg-[#e06a10] text-white rounded-full px-6"
                        asChild
                    >
                        <a href="https://lin.ee/sYz3ab7" target="_blank" rel="noopener noreferrer">
                            ปรึกษาฟรี
                        </a>
                    </Button>
                </div>

                {/* Mobile Menu */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                            <Menu className="h-6 w-6" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-80 bg-[#11224E] border-l-0">
                        <div className="flex flex-col gap-6 pt-6">
                            {/* Mobile Logo */}
                            <div className="flex items-center gap-2 px-2">
                                <img
                                    src="/images/Header Logo.png"
                                    alt="ZIEN PROPERTY Logo"
                                    className="h-10 w-auto"
                                />
                            </div>

                            {/* Mobile Navigation */}
                            <nav className="flex flex-col gap-1">
                                {navigation.map((item) => (
                                    <SheetClose asChild key={item.name}>
                                        <Link
                                            href={item.href}
                                            className="flex items-center gap-3 px-4 py-3 text-base font-medium text-white hover:text-[#F87B1B] hover:bg-white/10 rounded-lg transition-colors"
                                        >
                                            <item.icon className="h-5 w-5" />
                                            {item.name}
                                        </Link>
                                    </SheetClose>
                                ))}
                            </nav>

                            {/* Mobile Actions */}
                            <div className="flex flex-col gap-3 pt-4 border-t border-white/20">
                                <Button
                                    className="w-full justify-center bg-[#F87B1B] hover:bg-[#e06a10] text-white rounded-full"
                                    asChild
                                >
                                    <a href="https://lin.ee/sYz3ab7" target="_blank" rel="noopener noreferrer">
                                        ปรึกษาฟรี
                                    </a>
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-center border-white text-white hover:bg-white hover:text-[#11224E] rounded-full"
                                    asChild
                                >
                                    <a href="tel:02-115-6792">
                                        <Phone className="h-4 w-4 mr-2" />
                                        02-115-6792
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}
