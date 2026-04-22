"use client";

import { useState } from "react";

export default function ProjectGallery({ images }: { images: string[] }) {
  const [modal, setModal] = useState<string | null>(null);

  return (
    <div>
      {/* الصور */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => setModal(img)}
            className="h-40 w-full cursor-pointer rounded-xl object-cover transition hover:scale-105"
          />
        ))}
      </div>

      {/* MODAL */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          {/* click outside */}
          <div className="absolute inset-0" onClick={() => setModal(null)} />

          {/* image */}
          <div className="relative z-10 max-w-5xl px-4">
            <img
              src={modal}
              alt="preview"
              className="max-h-[85vh] w-auto rounded-2xl border border-white/20 shadow-2xl"
            />

            {/* close */}
            <button
              onClick={() => setModal(null)}
              className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition hover:scale-105"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
