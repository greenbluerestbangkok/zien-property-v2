"use client";

import { useState, useCallback } from "react";
import { Upload, X, ImageIcon, Check, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Image from "next/image";

interface ImageUploadProps {
    images: string[];
    onImagesChange: (images: string[]) => void;
    maxImages?: number;
}

interface UploadProgress {
    file: File;
    progress: number;
    status: 'uploading' | 'success' | 'error';
    url?: string;
    error?: string;
}

export function ImageUpload({ images, onImagesChange, maxImages = 10 }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [uploadQueue, setUploadQueue] = useState<Map<string, UploadProgress>>(new Map());
    const [deleting, setDeleting] = useState<number | null>(null);

    const handleFiles = useCallback(
        async (files: FileList | null) => {
            if (!files || files.length === 0) return;

            // Check max images
            if (images.length + files.length > maxImages) {
                toast.error(`สามารถอัพโหลดได้สูงสุด ${maxImages} รูป`);
                return;
            }

            // Validate file types and sizes
            const validFiles = Array.from(files).filter((file) => {
                if (!file.type.startsWith("image/")) {
                    toast.error(`${file.name} ไม่ใช่ไฟล์รูปภาพ`);
                    return false;
                }
                if (file.size > 5 * 1024 * 1024) {
                    toast.error(`${file.name} มีขนาดใหญ่เกิน 5MB`);
                    return false;
                }
                return true;
            });

            if (validFiles.length === 0) return;

            setUploading(true);
            let successCount = 0;
            let failCount = 0;

            // Initialize upload queue
            const newQueue = new Map<string, UploadProgress>();
            validFiles.forEach((file, index) => {
                newQueue.set(`upload-${Date.now()}-${index}`, {
                    file,
                    progress: 0,
                    status: 'uploading'
                });
            });
            setUploadQueue(newQueue);

            // ✨ Upload one by one and show immediately
            let index = 0;
            for (const [key, item] of newQueue.entries()) {
                try {
                    const formData = new FormData();
                    formData.append("file", item.file);
                    formData.append("propertyId", `temp-${Date.now()}`);

                    const response = await fetch("/api/upload", {
                        method: "POST",
                        body: formData,
                    });

                    const result = await response.json();

                    if (!result.success) {
                        throw new Error(result.error || "Upload failed");
                    }

                    // ✅ Update queue status
                    setUploadQueue(prev => {
                        const updated = new Map(prev);
                        updated.set(key, {
                            ...item,
                            progress: 100,
                            status: 'success',
                            url: result.data.url
                        });
                        return updated;
                    });

                    // ✅ Add to images immediately
                    const newImages = [...images, result.data.url];
                    onImagesChange(newImages);
                    successCount++;

                    toast.success(`${item.file.name} - สำเร็จ (${successCount + failCount}/${validFiles.length})`);

                } catch (error: any) {
                    console.error(`Upload error for ${item.file.name}:`, error);

                    // ❌ Mark as failed
                    setUploadQueue(prev => {
                        const updated = new Map(prev);
                        updated.set(key, {
                            ...item,
                            status: 'error',
                            error: error.message
                        });
                        return updated;
                    });

                    failCount++;
                    toast.error(`${item.file.name} - ล้มเหลว`);
                }

                index++;
            }

            // Clear queue after 2 seconds
            setTimeout(() => {
                setUploadQueue(new Map());
            }, 2000);

            setUploading(false);

            // Final summary
            if (successCount > 0) {
                toast.success(`อัพโหลดเสร็จสิ้น: ${successCount}/${validFiles.length} รูป`, {
                    duration: 3000
                });
            }
            if (failCount > 0) {
                toast.error(`อัพโหลดล้มเหลว: ${failCount} รูป`);
            }
        },
        [images, onImagesChange, maxImages]
    );

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            setDragActive(false);

            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                handleFiles(e.dataTransfer.files);
            }
        },
        [handleFiles]
    );

    const handleRemove = async (index: number) => {
        try {
            setDeleting(index);
            const imageUrl = images[index];

            // Extract storage path from URL
            // URL format: https://xxx.supabase.co/storage/v1/object/public/property-images/temp-xxx/file.jpg
            const pathMatch = imageUrl.match(/property-images\/(.+)$/);

            if (pathMatch) {
                const path = pathMatch[1];

                // Delete from Supabase Storage
                const response = await fetch(`/api/upload?path=${encodeURIComponent(path)}`, {
                    method: 'DELETE',
                });

                if (!response.ok) {
                    throw new Error('Failed to delete from storage');
                }
            }

            // Remove from UI
            const newImages = images.filter((_, i) => i !== index);
            onImagesChange(newImages);
            toast.success("ลบรูปภาพแล้ว");

        } catch (error: any) {
            console.error('Delete error:', error);
            toast.error("เกิดข้อผิดพลาดในการลบ");
        } finally {
            setDeleting(null);
        }
    };

    const moveImage = (fromIndex: number, toIndex: number) => {
        const newImages = [...images];
        const [movedImage] = newImages.splice(fromIndex, 1);
        newImages.splice(toIndex, 0, movedImage);
        onImagesChange(newImages);
    };

    return (
        <div className="space-y-4">
            {/* Upload Area */}
            <div
                className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${dragActive
                    ? "border-[#C9A86C] bg-[#C9A86C]/5"
                    : "border-gray-300 hover:border-gray-400"
                    }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    id="image-upload"
                    className="hidden"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleFiles(e.target.files)}
                    disabled={uploading || images.length >= maxImages}
                />

                <label
                    htmlFor="image-upload"
                    className="cursor-pointer flex flex-col items-center gap-2"
                >
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                        <Upload className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-700">
                            {uploading ? "กำลังอัพโหลด..." : "คลิกหรือลากไฟล์มาที่นี่"}
                        </p>
                        <p className="text-xs text-gray-500">
                            PNG, JPG, WEBP สูงสุด 5MB ({images.length}/{maxImages})
                        </p>
                    </div>
                </label>
            </div>

            {/* Upload Progress Queue */}
            {uploadQueue.size > 0 && (
                <div className="space-y-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                        กำลังอัพโหลด ({Array.from(uploadQueue.values()).filter(v => v.status === 'success').length}/{uploadQueue.size})
                    </p>
                    {Array.from(uploadQueue.entries()).map(([key, item]) => (
                        <div key={key} className="flex items-center gap-3 text-sm">
                            {/* Status Icon */}
                            {item.status === 'uploading' && (
                                <Loader2 className="w-4 h-4 text-blue-500 animate-spin flex-shrink-0" />
                            )}
                            {item.status === 'success' && (
                                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                            )}
                            {item.status === 'error' && (
                                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                            )}

                            {/* File Name */}
                            <span className="flex-1 truncate text-gray-700">
                                {item.file.name}
                            </span>

                            {/* Status Text */}
                            {item.status === 'uploading' && (
                                <span className="text-xs text-blue-600">กำลังอัพโหลด...</span>
                            )}
                            {item.status === 'success' && (
                                <span className="text-xs text-green-600">สำเร็จ</span>
                            )}
                            {item.status === 'error' && (
                                <span className="text-xs text-red-600">ล้มเหลว</span>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Image Grid */}
            {images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200 hover:shadow-md transition-shadow"
                        >
                            <Image
                                src={image}
                                alt={`Property image ${index + 1}`}
                                fill
                                className="object-cover"
                            />

                            {/* Main Image Badge */}
                            {index === 0 && (
                                <div className="absolute top-2 left-2 bg-[#C9A86C] text-white text-xs px-2 py-1 rounded">
                                    รูปหลัก
                                </div>
                            )}

                            {/* Remove Button */}
                            <button
                                type="button"
                                onClick={() => handleRemove(index)}
                                disabled={deleting === index}
                                className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {deleting === index ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <X className="w-4 h-4" />
                                )}
                            </button>

                            {/* Reorder Buttons */}
                            <div className="absolute bottom-2 left-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                {index > 0 && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="secondary"
                                        onClick={() => moveImage(index, index - 1)}
                                        className="flex-1 h-7 text-xs"
                                    >
                                        ←
                                    </Button>
                                )}
                                {index < images.length - 1 && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="secondary"
                                        onClick={() => moveImage(index, index + 1)}
                                        className="flex-1 h-7 text-xs"
                                    >
                                        →
                                    </Button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Empty State */}
            {images.length === 0 && (
                <div className="text-center py-8 text-gray-400">
                    <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">ยังไม่มีรูปภาพ</p>
                </div>
            )}
        </div>
    );
}
