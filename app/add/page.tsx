import { MediaForm } from "@/components/media-form";

export default function AddPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-serif">Add New Media</h1>
        <p className="text-muted-foreground">
          Add a movie, anime, drama, manga, or novel to your library
        </p>
      </div>
      <MediaForm />
    </div>
  );
}
