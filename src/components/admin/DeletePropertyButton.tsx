"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

interface DeletePropertyButtonProps {
    propertyId: string;
    propertyTitle: string;
}

export function DeletePropertyButton({ propertyId, propertyTitle }: DeletePropertyButtonProps) {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            const response = await fetch(`/api/properties/${propertyId}`, {
                method: "DELETE",
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error);
            }

            toast.success("ลบทรัพย์สินสำเร็จ");
            router.refresh();
        } catch (error: any) {
            console.error("Error deleting property:", error);
            toast.error(error.message || "เกิดข้อผิดพลาดในการลบ");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <button className="flex w-full items-center text-red-600 px-2 py-1.5 text-sm hover:bg-red-50 rounded-sm">
                    <Trash2 className="mr-2 h-4 w-4" />
                    ลบ
                </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>ยืนยันการลบทรัพย์สิน</AlertDialogTitle>
                    <AlertDialogDescription>
                        คุณต้องการลบ <strong>"{propertyTitle}"</strong> หรือไม่?<br />
                        การดำเนินการนี้ไม่สามารถย้อนกลับได้
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDelete}
                        className="bg-red-600 hover:bg-red-700"
                        disabled={isDeleting}
                    >
                        {isDeleting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                กำลังลบ...
                            </>
                        ) : (
                            "ลบทรัพย์สิน"
                        )}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
