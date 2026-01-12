import { createAdminClient } from "./server";

const BUCKET_NAME = "property-images";

/**
 * Upload image to Supabase Storage
 * @param file - File to upload
 * @param propertyId - Property ID for organizing files
 * @returns Public URL of uploaded image
 */
export async function uploadPropertyImage(
    file: File,
    propertyId: string
): Promise<{ url: string; path: string }> {
    const supabase = createAdminClient();

    // Generate unique filename
    const fileExt = file.name.split(".").pop();
    const fileName = `${propertyId}/${Date.now()}.${fileExt}`;

    // Upload file
    const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(fileName, file, {
            cacheControl: "3600",
            upsert: false,
        });

    if (error) {
        throw new Error(`Upload failed: ${error.message}`);
    }

    // Get public URL
    const {
        data: { publicUrl },
    } = supabase.storage.from(BUCKET_NAME).getPublicUrl(data.path);

    return {
        url: publicUrl,
        path: data.path,
    };
}

/**
 * Delete image from Supabase Storage
 * @param path - File path to delete
 */
export async function deletePropertyImage(path: string): Promise<void> {
    const supabase = createAdminClient();

    const { error } = await supabase.storage.from(BUCKET_NAME).remove([path]);

    if (error) {
        throw new Error(`Delete failed: ${error.message}`);
    }
}

/**
 * Upload multiple images
 * @param files - Array of files to upload
 * @param propertyId - Property ID
 * @returns Array of upload results
 */
export async function uploadMultipleImages(
    files: File[],
    propertyId: string
): Promise<Array<{ url: string; path: string }>> {
    const uploadPromises = files.map((file) =>
        uploadPropertyImage(file, propertyId)
    );

    return await Promise.all(uploadPromises);
}

/**
 * Create bucket if not exists (run once during setup)
 */
export async function setupStorageBucket() {
    const supabase = createAdminClient();

    // Create bucket
    const { data: bucket, error: bucketError } = await supabase.storage
        .createBucket(BUCKET_NAME, {
            public: true,
            fileSizeLimit: 5242880, // 5MB
            allowedMimeTypes: ["image/png", "image/jpeg", "image/jpg", "image/webp"],
        });

    if (bucketError && !bucketError.message.includes("already exists")) {
        throw new Error(`Bucket creation failed: ${bucketError.message}`);
    }

    return bucket;
}
