import { useEffect } from 'react';
import { UploadCloud, X } from 'lucide-react';

const ImageUploader = ({ files = [], onChange, maxFiles = 5 }) => {
  const handleFileSelect = (e) => {
    const selected = Array.from(e.target.files || []);
    const combined = [...files, ...selected].slice(0, maxFiles);
    onChange(combined);
    e.target.value = '';
  };

  const removeFile = (indexToRemove) => {
    onChange(files.filter((_, idx) => idx !== indexToRemove));
  };

  useEffect(() => {
    return () => {
      files.forEach((file) => {
        if (file instanceof File && file.preview) {
          URL.revokeObjectURL(file.preview);
        }
      });
    };
  }, [files]);

  return (
    <div className="space-y-3">
      <label className="flex flex-col items-center justify-center border-2 border-dashed border-border/70 rounded-xl p-6 bg-bg-secondary/50 hover:border-emerald/60 transition-colors cursor-pointer">
        <UploadCloud className="w-7 h-7 text-emerald mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-text-primary">
          Click to select project images
        </span>
        <span className="text-xs text-text-secondary mt-1">
          PNG, JPG, WEBP up to 5 MB ({files.length}/{maxFiles} selected)
        </span>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </label>

      {files.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {files.map((file, index) => {
            const previewUrl =
              file instanceof File ? URL.createObjectURL(file) : file.url;

            return (
              <div
                key={index}
                className="relative group aspect-video rounded-lg overflow-hidden border border-border/60 bg-bg-secondary"
              >
                <img
                  src={previewUrl}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label="Remove image"
                  className="absolute top-1.5 right-1.5 p-1 rounded-md bg-black/75 text-text-primary hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;