import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import { getCollectionApi } from "../Service/ApiService";
import {
  getProductImageFallback,
  getProductImageUrl,
} from "../API/imageUrl";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Everyday Dresses",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Occasion Wear",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Modern Classics",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Men's Wear",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Men's Casual",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Men's Occasion Wear",
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Home() {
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
        const items = Array.isArray(res.data.data)
          ? res.data.data
          : [];

        if (active) {
          setCollection(items.slice(-4).reverse());
        }
      } catch {
        if (active) setError("Unable to load featured styles.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCollection();
    return () => { active = false; };
  }, []);

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#625b63]">
      <Header />

      <main>
        {/* Hero */}
        <section className="overflow-hidden bg-[#f2eaf3]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:px-10 md:py-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#806187]">
                The Boutique Collection
              </p>

              <h1 className="mt-5 font-serif text-5xl font-bold leading-tight text-[#2d182e] sm:text-7xl">
                Elegance for
                <span className="block text-[#806187]">
                  every occasion.
                </span>
              </h1>

              <div className="mt-6 h-1 w-16 rounded-full bg-[#c6a66b]" />

              <p className="mt-6 max-w-lg text-lg leading-8">
                Discover thoughtfully curated fashion for everyday
                moments, special celebrations, and timeless style.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/collections"
                  className="rounded-xl bg-[#442344] px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-[#60365e]"
                >
                  Shop collection →
                </Link>

                <Link
                  to="/about"
                  className="rounded-xl border border-[#967aa1] px-7 py-3.5 font-semibold text-[#442344] transition hover:bg-white"
                >
                  Our story
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=90"
                alt="Fashion editorial featuring an elegant outfit"
                className="h-[420px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[560px]"
              />

              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 px-5 py-4 shadow-lg backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#806187]">
                  New season
                </p>
                <p className="mt-1 font-serif text-xl font-bold text-[#2d182e]">
                  The style edit
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#806187]">
              Explore
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold text-[#2d182e]">
              Shop by style
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.name}
                to="/collections"
                className="group relative h-80 overflow-hidden rounded-3xl bg-[#e8ddeb]"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#2d182e]/80 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {category.name}
                  </h3>
                  <span className="mt-2 inline-block text-sm">
                    Explore styles →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured collection */}
        <section className="bg-[#f2eaf3]">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#806187]">
                Curated for you
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold text-[#2d182e]">
                Featured Collection
              </h2>
              <div className="mx-auto mt-4 h-0.5 w-14 bg-[#c6a66b]" />
            </div>

            {loading ? (
              <p className="text-center">Loading styles…</p>
            ) : error ? (
              <p role="alert" className="text-center text-red-700">
                {error}
              </p>
            ) : collection.length === 0 ? (
              <p className="text-center">No styles available yet.</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {collection.map((item) => {
                  const price = Number(item.price);
                  const discount = Number(item.discountPrice);
                  const onSale = discount > 0 && discount < price;

                  return (
                    <article
                      key={item._id}
                      className="product-card group"
                    >
                      <div className="relative h-80 overflow-hidden bg-[#e8ddeb]">
                        <img
                          src={getProductImageUrl(item.image)}
                          alt={item.dressName || "Boutique style"}
                          loading="lazy"
                          onError={(event) => {
                            const fallback =
                              getProductImageFallback(item.image);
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
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />

                        {item.category && (
                          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#442344]">
                            {item.category}
                          </span>
                        )}
                      </div>

                      <div className="p-5">
                        {item.brand && (
                          <p className="text-xs font-semibold uppercase tracking-widest text-[#806187]">
                            {item.brand}
                          </p>
                        )}

                        <h3 className="mt-2 font-serif text-xl font-bold text-[#2d182e]">
                          {item.dressName}
                        </h3>

                        <div className="mt-3 flex items-center gap-3">
                          <span className="font-bold text-[#442344]">
                            ₹{(onSale ? discount : price).toLocaleString("en-IN")}
                          </span>
                          {onSale && (
                            <span className="text-sm text-gray-500 line-through">
                              ₹{price.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/collection/${item._id}`}
                          state={{ dress: item }}
                          className="btn-primary mt-5 block text-center"
                        >
                          View details
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            <div className="mt-10 text-center">
              <Link
                to="/collections"
                className="inline-block rounded-xl border border-[#442344] px-7 py-3 font-semibold text-[#442344] transition hover:bg-[#442344] hover:text-white"
              >
                Browse all collections →
              </Link>
            </div>
          </div>
        </section>

        {/* Brand section */}
        <section className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#806187]">
            Boutique philosophy
          </p>
          <h2 className="mt-4 font-serif text-4xl font-bold text-[#2d182e]">
            Style with intention.
          </h2>
          <div className="mx-auto mt-5 h-0.5 w-16 bg-[#c6a66b]" />
          <p className="mt-5 text-lg leading-8">
            Our boutique brings together timeless designs,
            comfortable fabrics, and beautiful details for
            every wardrobe.
          </p>
        </section>
      </main>

      <footer className="bg-[#442344] px-6 py-8 text-center text-[#faf7f2]">
        <p className="font-serif text-2xl font-bold text-[#faf7f2]">
          Boutique
        </p>
        <p className="mt-2 text-sm text-[#e8ddeb]">
          Elegance for every occasion
        </p>
        <p className="mt-4 text-xs text-[#e8ddeb]">
          © {new Date().getFullYear()} Boutique. All rights reserved.
        </p>
      </footer>
    </div>
  );
}