import { notFound } from "next/navigation";
import { getMediaById } from "@/app/actions/media";
import { MediaForm } from "@/components/media-form";

interface EditPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPage({ params }: EditPageProps) {
  const { id } = await params;
  const media = await getMediaById(id);

  if (!media) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-serif">Edit Media</h1>
        <p className="text-muted-foreground">
          Update details for &quot;{media.title}&quot;
        </p>
      </div>
      <MediaForm media={media} />
    </div>
  );
}
