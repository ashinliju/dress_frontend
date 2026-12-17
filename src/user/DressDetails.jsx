import React from 'react'
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import { getProductImageFallback, getProductImageUrl } from "../API/imageUrl";

export default function DressDetails() {
      const { state } = useLocation();
  const navigate = useNavigate();
  const dress = state?.dress;
  const [activeImage, setActiveImage] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
 if (!dress) {
    return (
      <div className="min-h-screen bg-purple-50">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h1 className="text-2xl font-bold text-purple-950">
            Dress details unavailable
          </h1>
          <button
            onClick={() => navigate("/collections")}
            className="mt-5 rounded-full bg-purple-700 px-6 py-3 font-semibold text-white"
          >
            Back to collections
          </button>
        </main>
      </div>
    );
  }

  const images = [
    ...(dress.image ? [dress.image] : []),
    ...(Array.isArray(dress.images) ? dress.images : []),
  ];

  const imageUrl = getProductImageUrl;

  const showImage = (direction) => {
    if (images.length < 2) return;
    setActiveImage((current) =>
      (current + direction + images.length) % images.length
    );
  };

  return (
    <div className="min-h-screen bg-purple-50">
      <Header />

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 font-medium text-purple-700 hover:text-purple-900"
        >
          ← Back to collection
        </button>

        <section className="grid overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-purple-100 md:grid-cols-2">
          <div
            className="relative min-h-[420px] bg-purple-100"
            onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStart === null) return;
              const distance = e.changedTouches[0].clientX - touchStart;
              if (Math.abs(distance) > 50) showImage(distance < 0 ? 1 : -1);
              setTouchStart(null);
            }}
          >
            {images.length > 0 && (
              <img
                src={imageUrl(images[activeImage])}
                onError={(event) => {
                  const fallback = getProductImageFallback(images[activeImage]);
                  if (fallback && event.currentTarget.src !== new URL(fallback, window.location.origin).href) {
                    event.currentTarget.src = fallback;
                  }
                }}
                alt={dress.dressName}
                className="h-full min-h-[420px] w-full object-cover"
              />
            )}

            {images.length > 1 && (
              <>
                <button
                  onClick={() => showImage(-1)}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-4 py-2 text-xl text-purple-900 shadow"
                >
                  ‹
                </button>
                <button
                  onClick={() => showImage(1)}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-4 py-2 text-xl text-purple-900 shadow"
                >
                  ›
                </button>
                <p className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-sm text-purple-900">
                  {activeImage + 1} / {images.length}
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-purple-600">
              {dress.category}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-purple-950 sm:text-4xl">
              {dress.dressName}
            </h1>
            {dress.brand && (
              <p className="mt-2 text-gray-500">{dress.brand}</p>
            )}

<div className="mt-5 flex items-center gap-3">
  <p className="text-2xl font-bold text-purple-800">
    ₹{Number(dress.price).toLocaleString("en-IN")}
  </p>

  {dress.discountPrice != null && Number(dress.discountPrice) > 0 && (
    <p className="text-lg text-gray-400 line-through">
      ₹{Number(dress.discountPrice).toLocaleString("en-IN")}
    </p>
  )}
</div>

            <p className="mt-6 leading-7 text-gray-600">{dress.description}</p>

            <div className="mt-6 space-y-2 text-gray-700">
              {dress.size && <p><strong>Size:</strong> {Array.isArray(dress.size) ? dress.size.join(", ") : dress.size}</p>}
              {dress.color && <p><strong>Color:</strong> {dress.color}</p>}
              {dress.stock !== undefined && <p><strong>Availability:</strong> {dress.stock > 0 ? "In stock" : "Out of stock"}</p>}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}