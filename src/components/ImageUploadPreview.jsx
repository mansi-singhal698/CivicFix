import React, { useRef } from 'react';
import { Upload, X, Camera } from 'lucide-react';
export const ImageUploadPreview = ({ images, onChangeImages, maxImages = 4, }) => {
    const fileInputRef = useRef(null);
    const handleFileSelect = (e) => {
        if (!e.target.files)
            return;
        const files = Array.from(e.target.files);
        processFiles(files);
    };
    const processFiles = (files) => {
        const validFiles = files.filter((f) => f.type.startsWith('image/'));
        const remainingSlots = maxImages - images.length;
        const filesToConvert = validFiles.slice(0, remainingSlots);
        filesToConvert.forEach((file) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    onChangeImages([...images, reader.result]);
                }
            };
            reader.readAsDataURL(file);
        });
    };
    const handleDrop = (e) => {
        e.preventDefault();
        if (e.dataTransfer.files) {
            processFiles(Array.from(e.dataTransfer.files));
        }
    };
    const handleRemoveImage = (indexToRemove) => {
        onChangeImages(images.filter((_, idx) => idx !== indexToRemove));
    };
    return (<div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <Camera className="w-4 h-4 text-blue-600"/>
          Complaint Evidence Photos ({images.length}/{maxImages})
        </label>
        {images.length > 0 && (<button type="button" onClick={() => onChangeImages([])} className="text-xs text-rose-600 hover:underline">
            Clear all
          </button>)}
      </div>

      {images.length < maxImages && (<div onDragOver={(e) => e.preventDefault()} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 bg-slate-50 dark:bg-slate-800/40 rounded-xl p-6 text-center cursor-pointer transition-colors">
          <input type="file" ref={fileInputRef} onChange={handleFileSelect} accept="image/*" multiple className="hidden"/>
          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-2">
            <Upload className="w-5 h-5"/>
          </div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Click to upload photo or drag & drop evidence
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            PNG, JPG, JPEG or WebP (Up to 10MB per photo)
          </p>
        </div>)}

      {images.length > 0 && (<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((img, idx) => (<div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 aspect-video shadow-xs">
              <img src={img} alt={`Complaint Evidence ${idx + 1}`} className="w-full h-full object-cover"/>
              <button type="button" onClick={() => handleRemoveImage(idx)} className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center opacity-90 group-hover:opacity-100 hover:bg-rose-700 shadow-md transition-all" title="Remove photo">
                <X className="w-3.5 h-3.5"/>
              </button>
              <div className="absolute bottom-1 left-1.5 bg-black/60 backdrop-blur-xs text-white text-[10px] px-1.5 py-0.5 rounded">
                Photo #{idx + 1}
              </div>
            </div>))}
        </div>)}
    </div>);
};
