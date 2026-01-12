"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import {
    ArrowLeft,
    Save,
    Upload,
    X,
    MapPin,
    Home,
    DollarSign,
    Ruler,
    Bed,
    Bath,
    Calendar,
    Star,
    Eye,
    Image as ImageIcon,
    Loader2,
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
import { toast } from "sonner";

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

export default function EditPropertyPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;

    const [isLoading, setIsLoading] = useState(true);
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

    // Load property data
    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const response = await fetch(`/api/properties/${id}`);
                const result = await response.json();

                if (!result.success) {
                    throw new Error(result.error);
                }

                const property = result.data;
                const location = Array.isArray(property.locations)
                    ? property.locations[0]
                    : property.locations;
                const details = Array.isArray(property.property_details)
                    ? property.property_details[0]
                    : property.property_details;
                const media = property.media || [];

                setFormData({
                    title: property.title || "",
                    description: property.description || "",
                    property_type: property.type || "",
                    listing_type: property.listing_type || "",
                    price_sale: property.listing_type === "sale" ? String(property.price || "") : "",
                    price_rent: property.listing_type === "rent" ? String(property.price || "") : "",
                    bedrooms: String(details?.bedrooms || ""),
                    bathrooms: String(details?.bathrooms || ""),
                    floor_area: String(details?.sq_m || ""),
                    land_area: String(details?.land_size || ""),
                    floor_number: String(details?.floor_number || ""),
                    total_floors: String(details?.total_floors || ""),
                    year_built: String(details?.year_built || ""),
                    address: location?.address || "",
                    district: location?.district || "",
                    province: location?.province || "",
                    postal_code: location?.postal_code || "",
                    latitude: String(location?.latitude || ""),
                    longitude: String(location?.longitude || ""),
                    status: property.status || "draft",
                    is_featured: property.is_featured || false,
                    meta_title: property.meta_title || "",
                    meta_description: property.meta_description || "",
                });

                setImages(media.map((m: any) => m.url));
            } catch (error: any) {
                console.error("Error fetching property:", error);
                toast.error("ไม่พบข้อมูลทรัพย์สิน");
                router.push("/admin/properties");
            } finally {
                setIsLoading(false);
            }
        };

        fetchProperty();
    }, [id, router]);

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

    const removeImage = (index: number) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent, status?: string) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const propertyData = {
                ...formData,
                status: status || formData.status,
                features: selectedFeatures,
                images,
            };

            const response = await fetch(`/api/properties/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(propertyData),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.error || "เกิดข้อผิดพลาด");
            }

            toast.success("บันทึกการเปลี่ยนแปลงสำเร็จ");
            router.push("/admin/properties");
        } catch (error: any) {
            console.error("Error:", error);
            toast.error(error.message || "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-[#11224E]" />
            </div>
        );
    }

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
                        <h1 className="text-2xl font-bold text-[#11224E]">แก้ไขทรัพย์สิน</h1>
                        <p className="text-gray-500 line-clamp-1">{formData.title}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        disabled={isSubmitting}
                        onClick={(e) => handleSubmit(e)}
                    >
                        <Save className="h-4 w-4 mr-2" />
                        บันทึก
                    </Button>
                    <Button
                        className="bg-[#11224E] hover:bg-[#1a3468]"
                        disabled={isSubmitting}
                        onClick={(e) => handleSubmit(e, "available")}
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
                                    placeholder="อธิบายรายละเอียดของทรัพย์สิน"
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
                                        value={formData.land_area}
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
                            <div>
                                <Label htmlFor="address">ที่อยู่ *</Label>
                                <Textarea
                                    id="address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className="mt-1"
                                />
                            </div>

                            <div className="grid md:grid-cols-3 gap-4">
                                <div>
                                    <Label htmlFor="district">เขต/อำเภอ</Label>
                                    <Input
                                        id="district"
                                        name="district"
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
                                <ImageIcon className="h-5 w-5 text-[#11224E]" />
                                รูปภาพ
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-2">
                                {images.map((img, i) => (
                                    <div key={i} className="relative aspect-square rounded-lg overflow-hidden group">
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(i)}
                                            className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                        {i === 0 && (
                                            <Badge className="absolute bottom-2 left-2 bg-[#C9A86C]">หลัก</Badge>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                                <Upload className="h-8 w-8 text-gray-400 mb-2" />
                                <span className="text-sm text-gray-500">คลิกเพื่ออัปโหลดรูปภาพ</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    className="hidden"
                                />
                            </label>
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
                                        <SelectItem value="available">ว่าง</SelectItem>
                                        <SelectItem value="pending">รอตรวจสอบ</SelectItem>
                                        <SelectItem value="sold">ขายแล้ว</SelectItem>
                                        <SelectItem value="rented">ให้เช่าแล้ว</SelectItem>
                                        <SelectItem value="inactive">ไม่แสดง</SelectItem>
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
                </div>
            </form>
        </>
    );
}
