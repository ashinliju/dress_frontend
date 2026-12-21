import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import { getCollectionApi } from "../Service/ApiService";
import { Link } from "react-router-dom";
import {
  getProductImageFallback,
  getProductImageUrl,
} from "../API/imageUrl";

export default function Dress() {
  const [collection, setCollection] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCollection() {
      try {
        const token = sessionStorage.getItem("userToken");
        const headers = token
          ? { Authorization: `Bearer ${token}` }
          : {};

        const res = await getCollectionApi(headers);

        if (active) {
          setCollection(
            Array.isArray(res.data.data) ? res.data.data : []
          );
        }
      } catch {
        if (active) setError("Unable to load the collection.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCollection();
    return () => { active = false; };
  }, []);

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <Header />

      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <header className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#806187]">
            The Boutique Edit
          </p>

          <h1 className="mt-4 font-serif text-4xl font-bold text-[#2d182e] sm:text-6xl">
            Our Collection
          </h1>

          <div className="mx-auto mt-5 h-0.5 w-16 bg-[#c6a66b]" />

          <p className="mx-auto mt-5 max-w-xl text-[#625b63]">
            Discover curated styles for everyday elegance
            and unforgettable occasions.
          </p>
        </header>

        {loading ? (
          <p className="py-16 text-center">Loading collection…</p>
        ) : error ? (
          <p role="alert" className="py-16 text-center text-red-700">
            {error}
          </p>
        ) : collection.length === 0 ? (
          <p className="py-16 text-center">
            No collections to display yet.
          </p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {collection.map((item) => {
              const discount = Number(item.discountPrice);
              const price = Number(item.price);
              const onSale = discount > 0 && discount < price;

              return (
                <article key={item._id} className="product-card group">
                  <div className="relative h-80 overflow-hidden bg-[#e8ddeb]">
                    <img
                      src={getProductImageUrl(item.image)}
                      alt={item.dressName || "Collection item"}
                      loading="lazy"
                      onError={(event) => {
                        const img = event.currentTarget;
                        const fallback = getProductImageFallback(item.image);
                        if (fallback && img.src !== new URL(fallback, window.location.origin).href) {
                          img.src = fallback;
                        }
                      }}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {item.category && (
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#442344]">
                        {item.category}
                      </span>
                    )}

                    {onSale && (
                      <span className="absolute right-4 top-4 rounded-full bg-[#442344] px-3 py-1.5 text-xs font-semibold text-white">
                        Sale
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    {item.brand && (
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#806187]">
                        {item.brand}
                      </p>
                    )}

                    <h2 className="mt-2 font-serif text-xl font-bold text-[#2d182e]">
                      {item.dressName}
                    </h2>

                    <div className="mt-3 flex items-center gap-3">
                      <span className="text-lg font-bold text-[#442344]">
                        ₹{(onSale ? discount : price).toLocaleString("en-IN")}
                      </span>

                      {onSale && (
                        <span className="text-sm text-gray-500 line-through">
                          ₹{price.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#625b63]">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#442344]">
                      {item.size && (
                        <span className="rounded-full bg-[#f2eaf3] px-3 py-1">
                          Size: {Array.isArray(item.size)
                            ? item.size.join(", ")
                            : item.size}
                        </span>
                      )}

                      {item.color && (
                        <span className="rounded-full bg-[#f2eaf3] px-3 py-1">
                          {item.color}
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/collection/${item._id}`}
                      state={{ dress: item }}
                      className="btn-primary mt-5 block text-center"
                    >
                      View details →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}