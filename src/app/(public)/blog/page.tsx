import Link from "next/link";
import { Calendar, User, ArrowRight, Search, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "บทความ",
    description: "บทความและข้อมูลน่ารู้เกี่ยวกับอสังหาริมทรัพย์ การซื้อบ้าน เช่าคอนโด และอื่นๆ",
};

// Mock blog posts
const posts = [
    {
        id: 1,
        title: "5 ข้อควรรู้ก่อนซื้อบ้านหลังแรก",
        slug: "5-things-to-know-before-buying-first-home",
        excerpt: "การซื้อบ้านหลังแรกเป็นการตัดสินใจครั้งสำคัญในชีวิต มาดูกันว่ามีอะไรบ้างที่ควรพิจารณาก่อนตัดสินใจ",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
        category: "คู่มือซื้อบ้าน",
        author: "ZIEN PROPERTY",
        date: "5 ม.ค. 2569",
        readTime: "5 นาที",
    },
    {
        id: 2,
        title: "เปรียบเทียบ: คอนโดกับบ้านเดี่ยว เลือกแบบไหนดี?",
        slug: "condo-vs-house-comparison",
        excerpt: "แต่ละประเภทมีข้อดีข้อเสียต่างกัน ขึ้นอยู่กับไลฟ์สไตล์และความต้องการของคุณ",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
        category: "เปรียบเทียบ",
        author: "ZIEN PROPERTY",
        date: "3 ม.ค. 2569",
        readTime: "7 นาที",
    },
    {
        id: 3,
        title: "วิธีขอสินเชื่อบ้านให้ผ่านง่าย",
        slug: "how-to-get-home-loan-approved",
        excerpt: "เคล็ดลับการเตรียมเอกสารและปรับปรุงเครดิตเพื่อเพิ่มโอกาสผ่านการอนุมัติสินเชื่อ",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
        category: "สินเชื่อ",
        author: "ZIEN PROPERTY",
        date: "1 ม.ค. 2569",
        readTime: "6 นาที",
    },
    {
        id: 4,
        title: "ทำเลทองกรุงเทพ 2569: ที่ไหนน่าลงทุนที่สุด?",
        slug: "bangkok-golden-locations-2026",
        excerpt: "วิเคราะห์ทำเลที่มีศักยภาพในการเติบโตสูงสำหรับนักลงทุนอสังหาริมทรัพย์",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
        category: "การลงทุน",
        author: "ZIEN PROPERTY",
        date: "28 ธ.ค. 2568",
        readTime: "8 นาที",
    },
    {
        id: 5,
        title: "ค่าใช้จ่ายซ่อนเร้นที่ต้องรู้ก่อนซื้อคอนโด",
        slug: "hidden-costs-of-buying-condo",
        excerpt: "นอกจากราคาคอนโดแล้ว ยังมีค่าใช้จ่ายอื่นๆ ที่ต้องเตรียมตัว",
        image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800&q=80",
        category: "คู่มือซื้อคอนโด",
        author: "ZIEN PROPERTY",
        date: "25 ธ.ค. 2568",
        readTime: "5 นาที",
    },
    {
        id: 6,
        title: "ตกแต่งบ้านด้วยงบ 100,000 บาท",
        slug: "home-decoration-100k-budget",
        excerpt: "ไอเดียและเคล็ดลับการตกแต่งบ้านให้สวยงามด้วยงบประมาณจำกัด",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
        category: "ตกแต่งบ้าน",
        author: "ZIEN PROPERTY",
        date: "20 ธ.ค. 2568",
        readTime: "6 นาที",
    },
];

const categories = [
    "ทั้งหมด",
    "คู่มือซื้อบ้าน",
    "คู่มือซื้อคอนโด",
    "สินเชื่อ",
    "การลงทุน",
    "ตกแต่งบ้าน",
    "เปรียบเทียบ",
];

export default function BlogPage() {
    const featuredPost = posts[0];
    const otherPosts = posts.slice(1);

    return (
        <>
            {/* Hero */}
            <section className="bg-gradient-to-br from-[#11224E] to-[#1a3468] text-white py-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center">บทความ</h1>
                    <p className="text-gray-300 text-center max-w-2xl mx-auto mb-8">
                        ความรู้และเคล็ดลับเกี่ยวกับอสังหาริมทรัพย์ การซื้อบ้าน เช่าคอนโด
                        และการลงทุนที่คุณควรรู้
                    </p>
                    {/* Search */}
                    <div className="max-w-xl mx-auto relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                            placeholder="ค้นหาบทความ..."
                            className="pl-12 py-6 text-gray-800 rounded-full"
                        />
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-6 bg-white border-b sticky top-16 z-30">
                <div className="container mx-auto px-4">
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((cat) => (
                            <Badge
                                key={cat}
                                variant={cat === "ทั้งหมด" ? "default" : "outline"}
                                className={`cursor-pointer whitespace-nowrap px-4 py-2 ${cat === "ทั้งหมด" ? "bg-[#11224E]" : "hover:bg-gray-100"
                                    }`}
                            >
                                {cat}
                            </Badge>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    {/* Featured Post */}
                    <Card className="border-0 shadow-lg overflow-hidden mb-12">
                        <div className="grid md:grid-cols-2">
                            <div className="aspect-[4/3] md:aspect-auto">
                                <img
                                    src={featuredPost.image}
                                    alt={featuredPost.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <CardContent className="p-8 flex flex-col justify-center">
                                <Badge className="w-fit mb-4 bg-[#C9A86C]">แนะนำ</Badge>
                                <Link href={`/blog/${featuredPost.slug}`}>
                                    <h2 className="text-2xl md:text-3xl font-bold text-[#11224E] mb-4 hover:text-[#C9A86C] transition-colors">
                                        {featuredPost.title}
                                    </h2>
                                </Link>
                                <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                                    <span className="flex items-center gap-1">
                                        <User className="h-4 w-4" />
                                        {featuredPost.author}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        {featuredPost.date}
                                    </span>
                                </div>
                                <Button className="w-fit bg-[#11224E] hover:bg-[#1a3468]" asChild>
                                    <Link href={`/blog/${featuredPost.slug}`}>
                                        อ่านต่อ
                                        <ArrowRight className="h-4 w-4 ml-2" />
                                    </Link>
                                </Button>
                            </CardContent>
                        </div>
                    </Card>

                    {/* Other Posts Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {otherPosts.map((post) => (
                            <Card key={post.id} className="border-0 shadow-md overflow-hidden group">
                                <Link href={`/blog/${post.slug}`}>
                                    <div className="aspect-[16/10] overflow-hidden">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                </Link>
                                <CardContent className="p-5">
                                    <Badge variant="outline" className="mb-3">
                                        {post.category}
                                    </Badge>
                                    <Link href={`/blog/${post.slug}`}>
                                        <h3 className="font-bold text-[#11224E] mb-2 line-clamp-2 group-hover:text-[#C9A86C] transition-colors">
                                            {post.title}
                                        </h3>
                                    </Link>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between text-xs text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            {post.date}
                                        </span>
                                        <span>{post.readTime}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Load More */}
                    <div className="text-center mt-12">
                        <Button variant="outline" size="lg">
                            โหลดเพิ่มเติม
                        </Button>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-16 bg-[#11224E] text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">
                        รับข่าวสารและบทความใหม่
                    </h2>
                    <p className="text-gray-300 mb-8 max-w-xl mx-auto">
                        สมัครรับข่าวสารเพื่อไม่พลาดบทความดีๆ และโปรโมชั่นพิเศษจาก ZIEN PROPERTY
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <Input
                            type="email"
                            placeholder="อีเมลของคุณ"
                            className="flex-1 text-gray-800"
                        />
                        <Button className="bg-[#C9A86C] hover:bg-[#b89a5c]">สมัคร</Button>
                    </div>
                </div>
            </section>
        </>
    );
}
