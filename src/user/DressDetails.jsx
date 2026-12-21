import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Header from "../Components/Header";
import {
  getProductImageFallback,
  getProductImageUrl,
} from "../API/imageUrl";

export default function DressDetails() {
  const { state } = useLocation();
  const dress = state?.dress;

  const [activeImage, setActiveImage] = useState(0);
  const [touchStart, setTouchStart] = useState(null);

  if (!dress) {
    return (
      <div className="min-h-screen bg-[#faf7f2]">
        <Header />

        <main className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h1 className="font-serif text-3xl font-bold text-[#2d182e]">
            Product details unavailable
          </h1>

          <p className="mt-3 text-[#625b63]">
            Open a product from the collection to view its details.
          </p>

          <Link
            to="/collections"
            className="btn-primary mt-6 inline-block"
          >
            Back to collection
          </Link>
        </main>
      </div>
    );
  }

  const images = [
    ...(dress.image ? [dress.image] : []),
    ...(Array.isArray(dress.images) ? dress.images : []),
  ];

  const price = Number(dress.price);
  const discount = Number(dress.discountPrice);
  const onSale = discount > 0 && discount < price;

  function showImage(direction) {
    if (images.length < 2) return;

    setActiveImage((current) =>
      (current + direction + images.length) % images.length
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#625b63]">
      <Header />

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <Link
          to="/collections"
          className="mb-6 inline-block font-semibold text-[#442344] hover:underline"
        >
          ← Back to collection
        </Link>

        <section className="grid overflow-hidden rounded-3xl border border-[#e8ddeb] bg-white shadow-lg md:grid-cols-2">
          <div
            className="relative min-h-[420px] bg-[#e8ddeb]"
            onTouchStart={(event) =>
              setTouchStart(event.touches[0].clientX)
            }
            onTouchEnd={(event) => {
              if (touchStart === null) return;

              const distance =
                event.changedTouches[0].clientX - touchStart;

              if (Math.abs(distance) > 50) {
                showImage(distance < 0 ? 1 : -1);
              }

              setTouchStart(null);
            }}
          >
            {images.length > 0 ? (
              <img
                key={activeImage}
                src={getProductImageUrl(images[activeImage])}
                alt={dress.dressName || "Product image"}
                onError={(event) => {
                  const fallback =
                    getProductImageFallback(images[activeImage]);

                  if (fallback) {
                    const url = new URL(
                      fallback,
                      window.location.origin
                    ).href;

                    if (event.currentTarget.src !== url) {
                      event.currentTarget.src = fallback;
                    }
                  }
                }}
                className="h-full min-h-[420px] w-full object-cover"
              />
            ) : (
              <div className="flex min-h-[420px] items-center justify-center">
                No image available
              </div>
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => showImage(-1)}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white px-4 py-2 text-2xl text-[#442344] shadow"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={() => showImage(1)}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white px-4 py-2 text-2xl text-[#442344] shadow"
                >
                  ›
                </button>

                <span className="absolute bottom-4 right-4 rounded-full bg-white px-3 py-1 text-sm text-[#442344]">
                  {activeImage + 1} / {images.length}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10">
            {dress.category && (
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#806187]">
                {dress.category}
              </p>
            )}

            <h1 className="mt-3 font-serif text-4xl font-bold text-[#2d182e]">
              {dress.dressName}
            </h1>

            {dress.brand && (
              <p className="mt-2 text-[#806187]">{dress.brand}</p>
            )}

            <div className="mt-5 h-0.5 w-16 bg-[#c6a66b]" />

            <div className="mt-6 flex items-center gap-4">
              <p className="text-3xl font-bold text-[#442344]">
                ₹{(onSale ? discount : price).toLocaleString("en-IN")}
              </p>

              {onSale && (
                <>
                  <span className="text-lg text-gray-500 line-through">
                    ₹{price.toLocaleString("en-IN")}
                  </span>

                  <span className="rounded-full bg-[#f2eaf3] px-3 py-1 text-xs font-semibold text-[#442344]">
                    Sale
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 leading-8">{dress.description}</p>

            <div className="mt-6 space-y-3 rounded-2xl bg-[#faf7f2] p-5">
              {dress.size && (
                <p>
                  <strong className="text-[#442344]">Sizes</strong>
                  {" · "}
                  {Array.isArray(dress.size)
                    ? dress.size.join(", ")
                    : dress.size}
                </p>
              )}

              {dress.color && (
                <p>
                  <strong className="text-[#442344]">Color</strong>
                  {" · "}
                  {dress.color}
                </p>
              )}

              {dress.stock != null && (
                <p>
                  <strong className="text-[#442344]">Availability</strong>
                  {" · "}
                  <span className={Number(dress.stock) > 0
                    ? "font-semibold text-emerald-700"
                    : "font-semibold text-red-700"}>
                    {Number(dress.stock) > 0 ? "In stock" : "Out of stock"}
                  </span>
                </p>
              )}
            </div>

            <Link
              to="/collections"
              className="btn-primary mt-7 text-center"
            >
              Explore more styles
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}