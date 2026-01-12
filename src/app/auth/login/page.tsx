"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Check if Supabase is configured
            const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

            if (!supabaseUrl) {
                // Demo mode - allow login with any credentials
                if (formData.email && formData.password) {
                    toast.success("เข้าสู่ระบบสำเร็จ (Demo Mode)");
                    router.push("/admin");
                    return;
                }
            }

            // TODO: Implement actual Supabase auth
            // const { createClient } = await import("@/lib/supabase/client");
            // const supabase = createClient();
            // const { data, error } = await supabase.auth.signInWithPassword({
            //   email: formData.email,
            //   password: formData.password,
            // });

            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));

            // For demo, accept specific credentials
            if (formData.email === "admin@zienproperty.com" && formData.password === "admin123") {
                toast.success("เข้าสู่ระบบสำเร็จ");
                router.push("/admin");
            } else {
                toast.error("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
            }
        } catch (error) {
            toast.error("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#11224E] via-[#1a3468] to-[#11224E] p-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#11224E] font-bold text-xl">
                            Z
                        </div>
                    </Link>
                    <h1 className="text-2xl font-bold text-white">
                        <span>ZIEN</span>
                        <span className="font-light text-[#C9A86C] ml-2">ADMIN</span>
                    </h1>
                    <p className="text-gray-300 mt-2">ระบบจัดการ ZIEN PROPERTY</p>
                </div>

                {/* Login Card */}
                <Card className="border-0 shadow-2xl">
                    <CardHeader className="text-center pb-4">
                        <CardTitle className="text-xl text-[#11224E]">เข้าสู่ระบบ</CardTitle>
                        <CardDescription>
                            กรอกอีเมลและรหัสผ่านเพื่อเข้าสู่ระบบ
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">อีเมล</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="admin@zienproperty.com"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                                        }
                                        className="pl-10"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password">รหัสผ่าน</Label>
                                    <Link
                                        href="/auth/forgot-password"
                                        className="text-sm text-[#C9A86C] hover:underline"
                                    >
                                        ลืมรหัสผ่าน?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) =>
                                            setFormData((prev) => ({ ...prev, password: e.target.value }))
                                        }
                                        className="pl-10 pr-10"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-[#11224E] hover:bg-[#1a3468]"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        กำลังเข้าสู่ระบบ...
                                    </>
                                ) : (
                                    "เข้าสู่ระบบ"
                                )}
                            </Button>
                        </form>

                        {/* Demo Credentials */}
                        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 text-center mb-2">
                                สำหรับทดสอบใช้ข้อมูลนี้:
                            </p>
                            <div className="text-xs text-gray-600 space-y-1">
                                <p>
                                    <span className="font-medium">Email:</span> admin@zienproperty.com
                                </p>
                                <p>
                                    <span className="font-medium">Password:</span> admin123
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Footer */}
                <div className="text-center mt-6">
                    <Link
                        href="/"
                        className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                        ← กลับหน้าเว็บไซต์
                    </Link>
                </div>
            </div>
        </div>
    );
}
