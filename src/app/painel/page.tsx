import type { Metadata } from "next";
import AdminStudio from "@/components/AdminStudio";
import { isAdminConfigured, isRequestAuthenticated } from "@/lib/adminAuth";
import { getMediaStorageDir, getResolvedMediaMap } from "@/lib/mediaStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Media Studio Interno",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PainelPage() {
  const configured = isAdminConfigured();
  const authenticated = configured ? await isRequestAuthenticated() : false;
  const slots = authenticated ? getResolvedMediaMap() : undefined;
  const storageDir = authenticated ? getMediaStorageDir() : undefined;

  return (
    <AdminStudio
      initialConfigured={configured}
      initialAuthenticated={authenticated}
      initialSlots={slots}
      storageDir={storageDir}
    />
  );
}
