import Link from "next/link";
import { Calendar, User, ArrowLeft, Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ShareButton } from "@/components/property/ShareButton";
import type { Metadata } from "next";

// Mock blog post data
const post = {
    id: 1,
    title: "5 ข้อควรรู้ก่อนซื้อบ้านหลังแรก",
    slug: "5-things-to-know-before-buying-first-home",
    excerpt: "การซื้อบ้านหลังแรกเป็นการตัดสินใจครั้งสำคัญในชีวิต มาดูกันว่ามีอะไรบ้างที่ควรพิจารณาก่อนตัดสินใจ",
    content: `
## 1. ประเมินกำลังซื้อของตัวเอง

ก่อนเริ่มมองหาบ้าน สิ่งสำคัญที่สุดคือการประเมินกำลังซื้อของตัวเอง โดยพิจารณาจาก:

- **รายได้ต่อเดือน**: ควรเตรียมเงินผ่อนไม่เกิน 30-40% ของรายได้
- **เงินเก็บสำรอง**: ควรมีเงินสำรองอย่างน้อย 6 เดือน
- **ค่าใช้จ่ายแฝง**: ค่าโอน ค่าจดจำนอง ค่าตกแต่ง ฯลฯ

## 2. เลือกทำเลที่เหมาะสม

ทำเลเป็นปัจจัยสำคัญที่ส่งผลต่อมูลค่าบ้านในระยะยาว ควรพิจารณา:

- ใกล้ที่ทำงานหรือเส้นทางคมนาคม
- มีสิ่งอำนวยความสะดวกครบครัน (ห้าง โรงเรียน โรงพยาบาล)
- ศักยภาพการเติบโตของพื้นที่

## 3. ตรวจสอบโครงการและผู้พัฒนา

ก่อนตัดสินใจซื้อ ควรตรวจสอบ:

- **ประวัติบริษัท**: ผลงานที่ผ่านมา การส่งมอบบ้านตรงเวลา
- **ใบอนุญาต**: EIA, ใบอนุญาตก่อสร้าง
- **รีวิวจากลูกบ้าน**: ความพึงพอใจในการอยู่อาศัย

## 4. เตรียมเอกสารสำหรับขอสินเชื่อ

เอกสารที่ต้องเตรียม:

1. สำเนาบัตรประชาชน
2. สำเนาทะเบียนบ้าน
3. สลิปเงินเดือนย้อนหลัง 6 เดือน
4. หนังสือรับรองเงินเดือน
5. Statement บัญชีย้อนหลัง 6 เดือน

## 5. อ่านสัญญาให้ละเอียด

ก่อนเซ็นสัญญา ต้องตรวจสอบ:

- เงื่อนไขการชำระเงิน
- กำหนดส่งมอบบ้าน
- การรับประกันโครงสร้าง
- เงื่อนไขการยกเลิกสัญญา

---

## สรุป

การซื้อบ้านหลังแรกอาจดูซับซ้อน แต่หากเตรียมตัวดีและศึกษาข้อมูลให้รอบด้าน คุณก็จะสามารถตัดสินใจได้อย่างมั่นใจ

หากต้องการคำปรึกษาเพิ่มเติม ทีมงาน ZIEN PROPERTY พร้อมช่วยเหลือคุณในทุกขั้นตอน

**ติดต่อเรา**: 02-115-6792
  `,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80",
    category: "คู่มือซื้อบ้าน",
    author: "ZIEN PROPERTY",
    date: "5 ม.ค. 2569",
    readTime: "5 นาที",
};

const relatedPosts = [
    {
        id: 2,
        title: "วิธีขอสินเชื่อบ้านให้ผ่านง่าย",
        slug: "how-to-get-home-loan-approved",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
        category: "สินเชื่อ",
        date: "1 ม.ค. 2569",
    },
    {
        id: 3,
        title: "ค่าใช้จ่ายซ่อนเร้นที่ต้องรู้ก่อนซื้อคอนโด",
        slug: "hidden-costs-of-buying-condo",
        image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=400&q=80",
        category: "คู่มือซื้อคอนโด",
        date: "25 ธ.ค. 2568",
    },
    {
        id: 4,
        title: "เปรียบเทียบ: คอนโดกับบ้านเดี่ยว",
        slug: "condo-vs-house-comparison",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80",
        category: "เปรียบเทียบ",
        date: "3 ม.ค. 2569",
    },
];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    // In production, fetch from database
    return {
        title: `${post.title} | ZIEN PROPERTY Blog`,
        description: post.excerpt,
    };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    // Generate JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        image: post.image,
        author: {
            '@type': 'Organization',
            name: post.author,
        },
        publisher: {
            '@type': 'Organization',
            name: 'ZIEN PROPERTY',
            logo: {
                '@type': 'ImageObject',
                url: `${process.env.NEXT_PUBLIC_APP_URL || 'https://zienproperty.com'}/logo.png`,
            },
        },
        datePublished: post.date,
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${process.env.NEXT_PUBLIC_APP_URL || 'https://zienproperty.com'}/blog/${post.slug}`,
        },
    };

    return (
        <>
            {/* JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Breadcrumb */}
            <div className="bg-gray-50 py-3 border-b">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-2 text-sm">
                        <Link href="/" className="text-gray-500 hover:text-[#11224E]">
                            หน้าแรก
                        </Link>
                        <span className="text-gray-400">/</span>
                        <Link href="/blog" className="text-gray-500 hover:text-[#11224E]">
                            บทความ
                        </Link>
                        <span className="text-gray-400">/</span>
                        <span className="text-[#11224E] font-medium truncate max-w-[200px]">
                            {post.title}
                        </span>
                    </div>
                </div>
            </div>

            <article className="py-8">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto">
                        {/* Back Link */}
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#11224E] mb-6"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            กลับไปหน้าบทความ
                        </Link>

                        {/* Header */}
                        <header className="mb-8">
                            <Badge className="mb-4 bg-[#C9A86C]">{post.category}</Badge>
                            <h1 className="text-3xl md:text-4xl font-bold text-[#11224E] mb-4">
                                {post.title}
                            </h1>
                            <p className="text-xl text-gray-600 mb-6">{post.excerpt}</p>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                                <span className="flex items-center gap-1">
                                    <User className="h-4 w-4" />
                                    {post.author}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {post.date}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    อ่าน {post.readTime}
                                </span>
                            </div>
                        </header>

                        {/* Featured Image */}
                        <div className="aspect-video rounded-2xl overflow-hidden mb-8">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Content */}
                        <div className="prose prose-lg max-w-none prose-headings:text-[#11224E] prose-a:text-[#C9A86C] prose-strong:text-[#11224E]">
                            {/* Render markdown-like content */}
                            {post.content.split('\n').map((line, i) => {
                                if (line.startsWith('## ')) {
                                    return <h2 key={i} className="text-2xl font-bold text-[#11224E] mt-8 mb-4">{line.replace('## ', '')}</h2>;
                                }
                                if (line.startsWith('- **')) {
                                    const [bold, rest] = line.replace('- **', '').split('**:');
                                    return <p key={i} className="flex gap-2 text-gray-700 ml-4 my-2">• <span><strong className="text-[#11224E]">{bold}:</strong> {rest}</span></p>;
                                }
                                if (line.startsWith('- ')) {
                                    return <p key={i} className="text-gray-700 ml-4 my-2">• {line.replace('- ', '')}</p>;
                                }
                                if (line.match(/^\d\. /)) {
                                    return <p key={i} className="text-gray-700 ml-4 my-2">{line}</p>;
                                }
                                if (line.startsWith('**') && line.endsWith('**')) {
                                    return <p key={i} className="font-bold text-[#11224E] my-4">{line.replace(/\*\*/g, '')}</p>;
                                }
                                if (line === '---') {
                                    return <Separator key={i} className="my-8" />;
                                }
                                if (line.trim()) {
                                    return <p key={i} className="text-gray-700 my-4">{line}</p>;
                                }
                                return null;
                            })}
                        </div>

                        {/* Share */}
                        <div className="mt-12 pt-6 border-t">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="text-gray-600">แชร์บทความ:</span>
                                    <ShareButton
                                        title={post.title}
                                        url={`/blog/${post.slug}`}
                                        variant="outline"
                                        size="default"
                                    />
                                </div>
                                <Badge variant="outline">
                                    <Tag className="h-3 w-3 mr-1" />
                                    {post.category}
                                </Badge>
                            </div>
                        </div>

                        {/* Author Box */}
                        <Card className="mt-8 border-0 shadow-md">
                            <CardContent className="p-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-[#11224E] flex items-center justify-center text-white font-bold text-xl">
                                        Z
                                    </div>
                                    <div>
                                        <div className="font-bold text-[#11224E]">{post.author}</div>
                                        <p className="text-gray-600 text-sm">
                                            ศูนย์รวมอสังหาริมทรัพย์คุณภาพ ด้วยประสบการณ์กว่า 10 ปี
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </article>

            {/* Related Posts */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl font-bold text-[#11224E] mb-8 text-center">
                        บทความที่เกี่ยวข้อง
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {relatedPosts.map((relatedPost) => (
                            <Card key={relatedPost.id} className="border-0 shadow-md overflow-hidden group">
                                <Link href={`/blog/${relatedPost.slug}`}>
                                    <div className="aspect-video overflow-hidden">
                                        <img
                                            src={relatedPost.image}
                                            alt={relatedPost.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                </Link>
                                <CardContent className="p-4">
                                    <Badge variant="outline" className="mb-2 text-xs">
                                        {relatedPost.category}
                                    </Badge>
                                    <Link href={`/blog/${relatedPost.slug}`}>
                                        <h3 className="font-bold text-[#11224E] text-sm line-clamp-2 group-hover:text-[#C9A86C] transition-colors">
                                            {relatedPost.title}
                                        </h3>
                                    </Link>
                                    <p className="text-xs text-gray-500 mt-2">{relatedPost.date}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-12 bg-[#11224E] text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">
                        พร้อมหาบ้านในฝันหรือยัง?
                    </h2>
                    <p className="text-gray-300 mb-6">
                        ติดต่อ ZIEN PROPERTY วันนี้ เราพร้อมช่วยคุณทุกขั้นตอน
                    </p>
                    <Button className="bg-[#C9A86C] hover:bg-[#b89a5c]" asChild>
                        <Link href="/contact">ติดต่อเรา</Link>
                    </Button>
                </div>
            </section>
        </>
    );
}
