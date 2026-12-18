import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import { getCollectionApi } from "../Service/ApiService";
import { getProductImageFallback, getProductImageUrl } from "../API/imageUrl";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Everyday Dresses",
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Occasion Wear",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Modern Classics",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Men's Wear",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Men's Casual",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Men's Occasion Wear",
    image:
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Home() {
  const [getCollection, setGetCollection] = useState([]);

  useEffect(() => {
    const getcollection = async () => {
      const token = sessionStorage.getItem("userToken");
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      try {
        const res = await getCollectionApi(reqHeader);
        console.log(res);
        setGetCollection((res.data.data || []).slice(-3).reverse());
      } catch (err) {
        console.log(err);
      }
    };

    getcollection();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-purple-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 md:grid-cols-2 md:px-10 md:py-20">
            <div className="max-w-xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-purple-700">
                A little lovely, every day
              </p>
              <h1 className="font-serif text-5xl font-bold leading-tight text-purple-950 sm:text-6xl">
                Dresses made for
                <span className="text-purple-600"> your moments.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
                Find the pieces that feel like you—from easy everyday favorites
                to dresses made for the days worth celebrating.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/collections"
                  className="rounded-full bg-purple-700 px-7 py-3 font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-800"
                >
                  Shop the collection
                </a>
                <a
                  href="/about"
                  className="rounded-full border border-purple-200 px-7 py-3 font-semibold text-purple-800 transition hover:bg-white"
                >
                  Our story
                </a>
              </div>
              <p className="mt-8 text-sm text-gray-500">
                Thoughtful styles · Comfortable fits · Made to be worn
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-purple-200/60 blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=90"
                alt="Model wearing a stylish dress"
                className="relative h-[440px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[560px]"
              />
              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 px-5 py-4 shadow-lg backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-widest text-purple-600">
                  The new edit
                </p>
                <p className="mt-1 font-serif text-xl font-bold text-purple-950">
                  Made for your kind of beautiful
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
                Find your feeling
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-purple-950 sm:text-4xl">
                Shop by style
              </h2>
            </div>
            <a
              href="/collections"
              className="hidden font-semibold text-purple-700 hover:text-purple-900 sm:block"
            >
              View all styles →
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <a
                key={category.name}
                href="/collections"
                className="group relative h-72 overflow-hidden rounded-3xl bg-purple-100 sm:h-80"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {category.name}
                  </h3>
                  <span className="mt-2 inline-block text-sm font-medium text-white/90">
                    Explore styles →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Featured dresses */}
        <section className="bg-[#fbf9ff]">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
                Handpicked for you
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-purple-950 sm:text-4xl">
                Favorites this week
              </h2>
              <p className="mt-3 text-gray-600">
                Easy-to-love dresses for wherever the day takes you.
              </p>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {getCollection.map((item) => (
                <article
                  key={item._id}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-purple-100 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-80 overflow-hidden bg-purple-100">
                    <img
                      src={getProductImageUrl(item.image)}
                      onError={(event) => {
                        const fallback = getProductImageFallback(item.image);
                        if (fallback && event.currentTarget.src !== new URL(fallback, window.location.origin).href) {
                          event.currentTarget.src = fallback;
                        }
                      }}
                      alt={item.dressName}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {item.category && (
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-purple-800">
                        {item.category}
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-semibold text-purple-950">
                          {item.dressName}
                        </h2>
                        {item.brand && (
                          <p className="mt-1 text-sm text-gray-500">
                            {item.brand}
                          </p>
                        )}
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-purple-800">
                          ₹{item.discountPrice || item.price}
                        </p>
                        {item.discountPrice && (
                          <p className="text-sm text-gray-400 line-through">
                            ₹{item.price}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-600">
                      {item.size && (
                        <span className="rounded-full bg-purple-50 px-3 py-1">
                          Size:{" "}
                          {Array.isArray(item.size)
                            ? item.size.join(", ")
                            : item.size}
                        </span>
                      )}
                      {item.color && (
                        <span className="rounded-full bg-purple-50 px-3 py-1">
                          {item.color}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/collection"
                className="inline-block rounded-full bg-purple-700 px-7 py-3 font-semibold text-white transition hover:bg-purple-800"
              >
                Browse all dresses
              </Link>
            </div>
          </div>
        </section>

        {/* Brand message */}
        <section className="mx-auto max-w-4xl px-6 py-16 text-center md:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
            Your wardrobe, your way
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-purple-950 sm:text-4xl">
            Feel good in what you wear.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Boutigue brings together feminine details, comfortable fabrics, and
            versatile designs to help you find a dress for every version of you.
          </p>
        </section>
      </main>
    </div>
  );
}