"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Save,
    Upload,
    X,
    Plus,
    MapPin,
    Home,
    Building2,
    DollarSign,
    Ruler,
    Bed,
    Bath,
    Calendar,
    Star,
    Eye,
    Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { LocationPicker } from "@/components/admin/LocationPicker";

const propertyTypes = [
    { value: "house", label: "บ้านเดี่ยว" },
    { value: "condo", label: "คอนโด" },
    { value: "townhouse", label: "ทาวน์เฮาส์" },
    { value: "land", label: "ที่ดิน" },
    { value: "commercial", label: "อาคารพาณิชย์" },
    { value: "apartment", label: "อพาร์ทเมนท์" },
];

const listingTypes = [
    { value: "sale", label: "ขาย" },
    { value: "rent", label: "เช่า" },
    { value: "both", label: "ขาย/เช่า" },
];

const provinces = [
    "กรุงเทพมหานคร",
    "สมุทรปราการ",
    "นนทบุรี",
    "ปทุมธานี",
    "นครปฐม",
    "สมุทรสาคร",
    "ชลบุรี",
    "ระยอง",
    "เชียงใหม่",
    "ภูเก็ต",
];

const features = [
    "ที่จอดรถ",
    "สระว่ายน้ำ",
    "ฟิตเนส",
    "รปภ. 24 ชม.",
    "กล้องวงจรปิด",
    "แอร์",
    "เฟอร์นิเจอร์ครบ",
    "ครัวไทย",
    "ครัวฝรั่ง",
    "ห้องรับแขก",
    "ระเบียง",
    "สวน",
    "ใกล้ BTS/MRT",
    "ใกล้ห้างสรรพสินค้า",
    "ใกล้โรงเรียน",
    "ใกล้โรงพยาบาล",
];

export default function NewPropertyPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [images, setImages] = useState<string[]>([]);
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        property_type: "",
        listing_type: "",
        price_sale: "",
        price_rent: "",
        bedrooms: "",
        bathrooms: "",
        floor_area: "",
        land_area: "",
        floor_number: "",
        total_floors: "",
        year_built: "",
        address: "",
        district: "",
        province: "",
        postal_code: "",
        latitude: "",
        longitude: "",
        status: "draft",
        is_featured: false,
        meta_title: "",
        meta_description: "",
    });

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
        }));
    };

    const handleSelectChange = (name: string, value: string) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const toggleFeature = (feature: string) => {
        setSelectedFeatures((prev) =>
            prev.includes(feature)
                ? prev.filter((f) => f !== feature)
                : [...prev, feature]
        );
    };

    const handleSubmit = async (e: React.FormEvent, status: "draft" | "active") => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const propertyData = {
                ...formData,
                status,
                features: selectedFeatures,
                images,
            };

            const response = await fetch("/api/properties", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(propertyData),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.error || "เกิดข้อผิดพลาด");
            }

            toast.success(
                status === "draft"
                    ? "บันทึกร่างทรัพย์สินสำเร็จ"
                    : "เผยแพร่ทรัพย์สินสำเร็จ"
            );

            router.push("/admin/properties");
        } catch (error: any) {
            console.error("Error:", error);
            toast.error(error.message || "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/admin/properties">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold text-[#11224E]">เพิ่มทรัพย์สินใหม่</h1>
                        <p className="text-gray-500">กรอกข้อมูลทรัพย์สินที่ต้องการประกาศ</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        disabled={isSubmitting}
                        onClick={(e) => handleSubmit(e, "draft")}
                    >
                        <Save className="h-4 w-4 mr-2" />
                        บันทึกร่าง
                    </Button>
                    <Button
                        className="bg-[#11224E] hover:bg-[#1a3468]"
                        disabled={isSubmitting}
                        onClick={(e) => handleSubmit(e, "active")}
                    >
                        <Eye className="h-4 w-4 mr-2" />
                        เผยแพร่
                    </Button>
                </div>
            </div>

            <form className="grid lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Basic Info */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Home className="h-5 w-5 text-[#11224E]" />
                                ข้อมูลพื้นฐาน
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="title">ชื่อทรัพย์สิน *</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    placeholder="เช่น บ้านเดี่ยว 2 ชั้น สไตล์โมเดิร์น รามอินทรา"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    className="mt-1"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <Label>ประเภททรัพย์สิน *</Label>
                                    <Select
                                        value={formData.property_type}
                                        onValueChange={(v) => handleSelectChange("property_type", v)}
                                    >
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="เลือกประเภท" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {propertyTypes.map((type) => (
                                                <SelectItem key={type.value} value={type.value}>
                                                    {type.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label>ประเภทประกาศ *</Label>
                                    <Select
                                        value={formData.listing_type}
                                        onValueChange={(v) => handleSelectChange("listing_type", v)}
                                    >
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="เลือกประเภท" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {listingTypes.map((type) => (
                                                <SelectItem key={type.value} value={type.value}>
                                                    {type.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="description">รายละเอียด</Label>
                                <Textarea
                                    id="description"
                                    name="description"
                                    placeholder="อธิบายรายละเอียดของทรัพย์สิน จุดเด่น สิ่งอำนวยความสะดวก ฯลฯ"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    className="mt-1 min-h-[150px]"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Pricing */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <DollarSign className="h-5 w-5 text-[#11224E]" />
                                ราคา
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="price_sale">ราคาขาย (บาท)</Label>
                                    <Input
                                        id="price_sale"
                                        name="price_sale"
                                        type="number"
                                        placeholder="5,900,000"
                                        value={formData.price_sale}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="price_rent">ราคาเช่า (บาท/เดือน)</Label>
                                    <Input
                                        id="price_rent"
                                        name="price_rent"
                                        type="number"
                                        placeholder="15,000"
                                        value={formData.price_rent}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Details */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Ruler className="h-5 w-5 text-[#11224E]" />
                                รายละเอียดทรัพย์สิน
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                    <Label htmlFor="bedrooms" className="flex items-center gap-1">
                                        <Bed className="h-4 w-4" /> ห้องนอน
                                    </Label>
                                    <Input
                                        id="bedrooms"
                                        name="bedrooms"
                                        type="number"
                                        placeholder="3"
                                        value={formData.bedrooms}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="bathrooms" className="flex items-center gap-1">
                                        <Bath className="h-4 w-4" /> ห้องน้ำ
                                    </Label>
                                    <Input
                                        id="bathrooms"
                                        name="bathrooms"
                                        type="number"
                                        placeholder="3"
                                        value={formData.bathrooms}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="floor_area">พื้นที่ใช้สอย (ตร.ม.)</Label>
                                    <Input
                                        id="floor_area"
                                        name="floor_area"
                                        type="number"
                                        placeholder="180"
                                        value={formData.floor_area}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="land_area">พื้นที่ดิน (ตร.ว.)</Label>
                                    <Input
                                        id="land_area"
                                        name="land_area"
                                        type="number"
                                        placeholder="50"
                                        value={formData.land_area}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <div>
                                    <Label htmlFor="total_floors">จำนวนชั้น</Label>
                                    <Input
                                        id="total_floors"
                                        name="total_floors"
                                        type="number"
                                        placeholder="2"
                                        value={formData.total_floors}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="floor_number">ชั้นที่ (คอนโด)</Label>
                                    <Input
                                        id="floor_number"
                                        name="floor_number"
                                        type="number"
                                        placeholder="15"
                                        value={formData.floor_number}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="year_built" className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" /> ปีที่สร้าง
                                    </Label>
                                    <Input
                                        id="year_built"
                                        name="year_built"
                                        type="number"
                                        placeholder="2565"
                                        value={formData.year_built}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Location */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <MapPin className="h-5 w-5 text-[#11224E]" />
                                ที่ตั้ง
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <LocationPicker
                                address={formData.address}
                                latitude={formData.latitude}
                                longitude={formData.longitude}
                                onAddressChange={(addr) =>
                                    setFormData((prev) => ({ ...prev, address: addr }))
                                }
                                onCoordinatesChange={(lat, lng) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        latitude: lat.toString(),
                                        longitude: lng.toString(),
                                    }))
                                }
                            />

                            <div className="grid md:grid-cols-3 gap-4">
                                <div>
                                    <Label htmlFor="district">เขต/อำเภอ</Label>
                                    <Input
                                        id="district"
                                        name="district"
                                        placeholder="บางเขน"
                                        value={formData.district}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label>จังหวัด *</Label>
                                    <Select
                                        value={formData.province}
                                        onValueChange={(v) => handleSelectChange("province", v)}
                                    >
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="เลือกจังหวัด" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {provinces.map((p) => (
                                                <SelectItem key={p} value={p}>
                                                    {p}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label htmlFor="postal_code">รหัสไปรษณีย์</Label>
                                    <Input
                                        id="postal_code"
                                        name="postal_code"
                                        placeholder="10220"
                                        value={formData.postal_code}
                                        onChange={handleInputChange}
                                        className="mt-1"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Features */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Star className="h-5 w-5 text-[#11224E]" />
                                สิ่งอำนวยความสะดวก
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {features.map((feature) => (
                                    <Badge
                                        key={feature}
                                        variant={selectedFeatures.includes(feature) ? "default" : "outline"}
                                        className={`cursor-pointer text-sm py-2 px-3 ${selectedFeatures.includes(feature)
                                            ? "bg-[#11224E] hover:bg-[#1a3468]"
                                            : "hover:bg-gray-100"
                                            }`}
                                        onClick={() => toggleFeature(feature)}
                                    >
                                        {feature}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Images */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <ImageIcon className="h-5 w-5" />
                                รูปภาพ
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ImageUpload
                                images={images}
                                onImagesChange={setImages}
                                maxImages={10}
                            />
                        </CardContent>
                    </Card>

                    {/* Status */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">สถานะ</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label>สถานะการประกาศ</Label>
                                <Select
                                    value={formData.status}
                                    onValueChange={(v) => handleSelectChange("status", v)}
                                >
                                    <SelectTrigger className="mt-1">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="draft">ร่าง</SelectItem>
                                        <SelectItem value="active">ประกาศ</SelectItem>
                                        <SelectItem value="pending">รอตรวจสอบ</SelectItem>
                                        <SelectItem value="inactive">ปิดประกาศ</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="is_featured"
                                    checked={formData.is_featured}
                                    onChange={(e) =>
                                        setFormData((prev) => ({ ...prev, is_featured: e.target.checked }))
                                    }
                                    className="w-4 h-4 rounded border-gray-300 text-[#11224E] focus:ring-[#11224E]"
                                />
                                <Label htmlFor="is_featured" className="cursor-pointer flex items-center gap-2">
                                    <Star className="h-4 w-4 text-amber-500" />
                                    ทรัพย์สินแนะนำ
                                </Label>
                            </div>
                        </CardContent>
                    </Card>

                    {/* SEO */}
                    <Card className="border-0 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-lg">SEO</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="meta_title">Meta Title</Label>
                                <Input
                                    id="meta_title"
                                    name="meta_title"
                                    placeholder="หัวข้อสำหรับ SEO"
                                    value={formData.meta_title}
                                    onChange={handleInputChange}
                                    className="mt-1"
                                />
                                <p className="text-xs text-gray-400 mt-1">
                                    {formData.meta_title.length}/60 ตัวอักษร
                                </p>
                            </div>
                            <div>
                                <Label htmlFor="meta_description">Meta Description</Label>
                                <Textarea
                                    id="meta_description"
                                    name="meta_description"
                                    placeholder="คำอธิบายสำหรับ SEO"
                                    value={formData.meta_description}
                                    onChange={handleInputChange}
                                    className="mt-1"
                                    rows={3}
                                />
                                <p className="text-xs text-gray-400 mt-1">
                                    {formData.meta_description.length}/160 ตัวอักษร
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </form>
        </>
    );
}
