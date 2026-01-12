# 📸 Upload Progress & Preview - ตอบคำถาม

## ❓ **คำถาม: "ระหว่างที่อัปโหลด มีฟังก์ชันแสดงภาพที่อัปโหลดสำเร็จแล้วหรือไม่?"**

---

## 📊 **สถานะปัจจุบัน:**

### ⚠️ **ไม่มี! - แสดงหลังอัปโหลดเสร็จทั้งหมดเท่านั้น**

จาก code ปัจจุบัน:

```typescript
// src/components/admin/ImageUpload.tsx (line 47-69)

const uploadPromises = validFiles.map(async (file) => {
    // Upload each file
    const response = await fetch("/api/upload", {...});
    const result = await response.json();
    return result.data.url;
});

// รอจนกว่า ALL files จะ upload เสร็จ
const newImageUrls = await Promise.all(uploadPromises);

// แล้วค่อยแสดงทั้งหมดพร้อมกัน
onImagesChange([...images, ...newImageUrls]);
toast.success(`อัพโหลด ${validFiles.length} รูปเรียบร้อย`);
```

### ปัญหา

1. ❌ **ไม่มี progressive preview** - รอจน upload ครบทุกไฟล์ถึงแสดง
2. ❌ **ไม่มี individual progress** - ไม่รู้ว่ารูปไหน upload เสร็จแล้ว
3. ⚠️ **Loading state แบบ global** - แสดงแค่ "กำลังอัพโหลด..." ทั้งหมด

---

## ✅ **สิ่งที่มี:**

### 1. Global Loading State

```typescript
const [uploading, setUploading] = useState(false);

// แสดงในขณะ upload
{uploading ? "กำลังอัพโหลด..." : "คลิกหรือลากไฟล์มาที่นี่"}
```

**ผลลัพธ์:**

- เห็น "กำลังอัพโหลด..." ระหว่าง upload
- แต่ไม่รู้ว่ารูปไหนเสร็จแล้ว

### 2. Success Toast (หลังเสร็จทั้งหมด)

```typescript
toast.success(`อัพโหลด ${validFiles.length} รูปเรียบร้อย`);
```

---

## 🚀 **วิธีแก้ไข: เพิ่ม Progressive Preview**

### Option 1: แสดงทีละรูปเมื่ออัปโหลดเสร็จ (แนะนำ)

```typescript
const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    
    setUploading(true);
    const validFiles = Array.from(files).filter(/* validation */);
    
    // ✨ Upload และแสดงทีละรูป
    for (const file of validFiles) {
        try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("propertyId", `temp-${Date.now()}`);

            const response = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();
            
            if (result.success) {
                // ✅ แสดงรูปทันทีที่ upload เสร็จ
                onImagesChange(prev => [...prev, result.data.url]);
                toast.success(`อัพโหลด ${file.name} สำเร็จ`);
            }
        } catch (error) {
            toast.error(`อัพโหลด ${file.name} ล้มเหลว`);
        }
    }
    
    setUploading(false);
};
```

**ข้อดี:**

- ✅ เห็นรูปทีละรูปเมื่ออัปโหลดเสร็จ
- ✅ รู้ว่ารูปไหนสำเร็จ รูปไหนล้มเหลว
- ✅ UX ดีกว่า (ไม่ต้องรอนาน)

**ข้อเสีย:**

- ⚠️ อัปโหลดทีละรูป (ช้ากว่า parallel)

---

### Option 2: แสดง Progress แต่ละรูป (Advanced)

```typescript
const [uploadProgress, setUploadProgress] = useState<{
    [key: string]: {
        file: File;
        progress: number;
        url?: string;
        error?: string;
    }
}>({});

const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    
    const validFiles = Array.from(files).filter(/* validation */);
    
    // สร้าง entries สำหรับ tracking
    const initialProgress = {};
    validFiles.forEach((file, i) => {
        initialProgress[`upload-${i}`] = {
            file,
            progress: 0,
        };
    });
    setUploadProgress(initialProgress);
    
    // Upload พร้อมกัน
    const uploadPromises = validFiles.map(async (file, i) => {
        const key = `upload-${i}`;
        
        try {
            // สำหรับ progress ต้องใช้ XMLHttpRequest
            const formData = new FormData();
            formData.append("file", file);
            
            const xhr = new XMLHttpRequest();
            
            xhr.upload.addEventListener("progress", (e) => {
                if (e.lengthComputable) {
                    const percent = (e.loaded / e.total) * 100;
                    setUploadProgress(prev => ({
                        ...prev,
                        [key]: { ...prev[key], progress: percent }
                    }));
                }
            });
            
            xhr.addEventListener("load", () => {
                const result = JSON.parse(xhr.responseText);
                setUploadProgress(prev => ({
                    ...prev,
                    [key]: { 
                        ...prev[key], 
                        progress: 100,
                        url: result.data.url 
                    }
                }));
                
                // ✅ เพิ่มรูปเมื่ออัปโหลดเสร็จ
                onImagesChange(prev => [...prev, result.data.url]);
            });
            
            xhr.open("POST", "/api/upload");
            xhr.send(formData);
        } catch (error) {
            setUploadProgress(prev => ({
                ...prev,
                [key]: { ...prev[key], error: error.message }
            }));
        }
    });
};
```

**แสดง Progress Bar:**

```tsx
{Object.entries(uploadProgress).map(([key, data]) => (
    <div key={key} className="flex items-center gap-2">
        <span>{data.file.name}</span>
        <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${data.progress}%` }}
            />
        </div>
        {data.url && <Check className="text-green-500" />}
        {data.error && <X className="text-red-500" />}
    </div>
))}
```

---

## 🎯 **แนะนำ: ใช้ Option 1 (Progressive Sequential Upload)**

เพราะ:

- ✅ ง่ายที่สุด
- ✅ แสดงผลทันที
- ✅ Error handling ดี
- ✅ ไม่ซับซ้อน

---

## 🔧 **Code ที่แก้ไขแล้ว (พร้อมใช้):**

```typescript
const handleFiles = useCallback(
    async (files: FileList | null) => {
        if (!files || files.length === 0) return;

        if (images.length + files.length > maxImages) {
            toast.error(`สามารถอัพโหลดได้สูงสุด ${maxImages} รูป`);
            return;
        }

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

        // ✨ Upload และแสดงผลทีละรูป
        for (const file of validFiles) {
            try {
                const formData = new FormData();
                formData.append("file", file);
                formData.append("propertyId", `temp-${Date.now()}`);

                const response = await fetch("/api/upload", {
                    method: "POST",
                    body: formData,
                });

                const result = await response.json();

                if (!result.success) {
                    throw new Error(result.error || "Upload failed");
                }

                // ✅ แสดงรูปทันทีที่อัปโหลดเสร็จ
                onImagesChange(prev => [...prev, result.data.url]);
                successCount++;
                
                // แสดง toast สำหรับแต่ละรูป
                toast.success(`${file.name} - อัพโหลดสำเร็จ (${successCount}/${validFiles.length})`);
                
            } catch (error: any) {
                console.error(`Upload error for ${file.name}:`, error);
                toast.error(`${file.name} - อัพโหลดล้มเหลว`);
            }
        }

        setUploading(false);
        
        if (successCount > 0) {
            toast.success(`อัพโหลดเสร็จสิ้น: ${successCount}/${validFiles.length} รูป`);
        }
    },
    [images, onImagesChange, maxImages]
);
```

---

## 📊 **เปรียบเทียบ:**

| Feature | ปัจจุบัน | หลังแก้ไข |
|---------|----------|-----------|
| **แสดงรูประหว่าง upload** | ❌ ไม่มี | ✅ แสดงทีละรูป |
| **รู้ว่ารูปไหนเสร็จ** | ❌ ไม่รู้ | ✅ Toast แต่ละรูป |
| **Loading indicator** | ⚠️ Global only | ✅ Per-file |
| **Error handling** | ⚠️ Fail all | ✅ Individual |
| **Speed** | ⚡ Fast (parallel) | 🐌 Slower (sequential) |

---

## ✅ **สรุปคำตอบ:**

### ปัจจุบัน: **ไม่มี** ฟังก์ชันแสดงภาพระหว่างอัปโหลด

- รอจน upload ครบทั้งหมดถึงแสดง
- ไม่รู้ว่ารูปไหนเสร็จแล้ว

### แนะนำ: **แก้ไขโดย**

1. Upload ทีละรูป (sequential)
2. แสดง preview ทันทีที่แต่ละรูปเสร็จ
3. Toast notification per file

**ต้องการให้ผมแก้ไข code เพื่อเพิ่มฟีเจอร์นี้ไหมครับ?** 🔧
