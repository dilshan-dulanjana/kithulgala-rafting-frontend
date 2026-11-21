"use client";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { adminApi } from "@/lib/api";
import { Loader2, Upload, Trash2, Image as ImageIcon } from "lucide-react";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";

interface MediaItem {
  id: string;
  url: string;
  alt: string;
  created_at: string;
}

const DEMO_MEDIA: MediaItem[] = [
  { id: "1", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400", alt: "River rafting", created_at: "2026-10-01" },
  { id: "2", url: "https://images.unsplash.com/photo-1534009916851-c89aeb90e5b3?w=400", alt: "White water", created_at: "2026-10-02" },
  { id: "3", url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400", alt: "Family rafting", created_at: "2026-10-03" },
  { id: "4", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400", alt: "Jungle river", created_at: "2026-10-04" },
  { id: "5", url: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400", alt: "Adventure", created_at: "2026-10-05" },
  { id: "6", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400", alt: "Nature view", created_at: "2026-10-06" },
];

export default function AdminMediaPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !user) router.push("/admin/login");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!token) return;
    adminApi.media.list(token)
      .then((d) => setMedia(d as MediaItem[]))
      .catch(() => setMedia(DEMO_MEDIA))
      .finally(() => setLoading(false));
  }, [token]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!token || !e.target.files?.length) return;
    setUploading(true);
    const formData = new FormData();
    Array.from(e.target.files).forEach((f) => formData.append("files", f));
    try {
      await adminApi.media.upload(formData, token);
      toast.success("Media uploaded!");
      const updated = await adminApi.media.list(token);
      setMedia(updated as MediaItem[]);
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!token || !confirm("Delete this image?")) return;
    setDeleting(id);
    try {
      await adminApi.media.delete(id, token);
      setMedia((m) => m.filter((x) => x.id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Failed to delete");
    } finally {
      setDeleting(null);
    }
  };

  if (isLoading || !user) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 text-sun-yellow animate-spin" /></div>;

  const display = media.length ? media : DEMO_MEDIA;

  return (
    <div className="flex h-screen overflow-hidden">
      <Toaster position="top-right" toastOptions={{ style: { background: "#1a1a1a", color: "#F8F4E9", border: "1px solid rgba(255,255,255,0.1)" } }} />
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl font-bold text-cream">Media Library</h1>
            <p className="text-cream/40 text-sm mt-1">{display.length} files • Cloudinary CDN</p>
          </div>
          <label className="btn-primary py-2.5 px-5 text-sm cursor-pointer">
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {uploading ? "Uploading..." : "Upload Images"}
            <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
          </label>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 text-sun-yellow animate-spin" /></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {/* Upload dropzone */}
            <label className="border-2 border-dashed border-white/10 hover:border-sun-yellow/30 rounded-xl aspect-square flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:bg-sun-yellow/5">
              <ImageIcon className="w-8 h-8 text-cream/20" />
              <span className="text-xs text-cream/30">Upload</span>
              <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
            </label>

            {display.map((img) => (
              <div key={img.id} className="relative group aspect-square rounded-xl overflow-hidden border border-white/5">
                <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all flex items-center justify-center">
                  <button
                    onClick={() => handleDelete(img.id)}
                    disabled={deleting === img.id}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-2.5 bg-red-500/80 hover:bg-red-500 rounded-xl"
                  >
                    {deleting === img.id ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Trash2 className="w-4 h-4 text-white" />}
                  </button>
                </div>
                <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/80 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-xs text-white/70 truncate">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
