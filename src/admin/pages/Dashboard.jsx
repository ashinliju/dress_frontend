import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import { getCollectionApi } from "../../Service/ApiService";
import {
  getProductImageUrl,
  getProductImageFallback,
} from "../../API/imageUrl";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      try {
        const token = sessionStorage.getItem("userToken");

        const headers = token
          ? { Authorization: `Bearer ${token}` }
          : {};

        const response = await getCollectionApi(headers);

        if (active) {
          const data = response.data.data;

          if (!Array.isArray(data)) {
            throw new Error("Unexpected collection response");
          }

          setProducts(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              "Unable to load dashboard data."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchProducts();

    return () => {
      active = false;
    };
  }, []);

  const totalProducts = products.length;

  const inStock = products.filter(
    (product) => Number(product.stock) > 0
  ).length;

  const outOfStock = products.filter(
    (product) =>
      product.stock != null &&
      product.stock !== "" &&
      Number(product.stock) === 0
  ).length;

  const totalStock = products.reduce(
    (total, product) => total + (Number(product.stock) || 0),
    0
  );

  const categories = [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  const categoryStats = categories.map((category) => ({
    name: category,
    count: products.filter(
      (product) => product.category === category
    ).length,
  }));

  const stats = [
    {
      label: "Total Products",
      value: totalProducts,
      icon: "◇",
    },
    {
      label: "In Stock",
      value: inStock,
      icon: "✓",
    },
    {
      label: "Out of Stock",
      value: outOfStock,
      icon: "×",
    },
    {
      label: "Total Stock Units",
      value: totalStock,
      icon: "▤",
    },
  ];

  const recentProducts = [...products].reverse().slice(0, 5);

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#625b63]">
      <Nav />

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        {/* Dashboard heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#806187]">
              Boutique Administration
            </p>

            <h1 className="mt-3 font-serif text-4xl font-bold text-[#2d182e]">
              Dashboard
            </h1>

            <p className="mt-2">
              Monitor your boutique inventory in real time.
            </p>

            <div className="mt-4 h-0.5 w-16 bg-[#c6a66b]" />
          </div>

          <Link
            to="/admindadd"
            className="rounded-xl bg-[#442344] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#60365e]"
          >
            + Add Product
          </Link>
        </div>

        {loading ? (
          <p role="status" className="py-16 text-center">
            Loading dashboard...
          </p>
        ) : error ? (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-4 text-red-700"
          >
            {error}
          </p>
        ) : (
          <>
            {/* Real inventory statistics */}
            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <article
                  key={stat.label}
                  className="rounded-2xl border border-[#e8ddeb] bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold">
                      {stat.label}
                    </p>

                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f2eaf3] text-2xl font-bold text-[#442344]">
                      {stat.icon}
                    </span>
                  </div>

                  <p className="mt-4 font-serif text-4xl font-bold text-[#2d182e]">
                    {stat.value.toLocaleString("en-IN")}
                  </p>

                  <div className="mt-5 h-0.5 w-12 bg-[#c6a66b]" />
                </article>
              ))}
            </section>

            {/* Category overview */}
            <section className="mt-8 grid gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-[#e8ddeb] bg-white p-6 shadow-sm lg:col-span-2">
                <h2 className="font-serif text-2xl font-bold text-[#2d182e]">
                  Inventory by Category
                </h2>

                <p className="mt-1 text-sm">
                  Product distribution across your collection
                </p>

                <div className="mt-6 space-y-5">
                  {categoryStats.length === 0 ? (
                    <p>No category data available.</p>
                  ) : (
                    categoryStats.map((category) => {
                      const percentage =
                        (category.count / totalProducts) * 100;

                      return (
                        <div key={category.name}>
                          <div className="mb-2 flex justify-between gap-3 text-sm">
                            <span className="font-semibold text-[#442344]">
                              {category.name}
                            </span>

                            <span>
                              {category.count} products
                            </span>
                          </div>

                          <div className="h-3 overflow-hidden rounded-full bg-[#f2eaf3]">
                            <div
                              className="h-full rounded-full bg-[#967aa1]"
                              style={{
                                width: `${percentage}%`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Quick actions */}
              <div className="rounded-2xl border border-[#e8ddeb] bg-white p-6 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-[#2d182e]">
                  Quick Actions
                </h2>

                <div className="mt-5 space-y-3">
                  <Link
                    to="/admindadd"
                    className="block rounded-xl bg-[#f2eaf3] p-4 font-semibold text-[#442344] transition hover:bg-[#e8ddeb]"
                  >
                    + Add Product
                  </Link>

                  <Link
                    to="/collection"
                    className="block rounded-xl bg-[#f2eaf3] p-4 font-semibold text-[#442344] transition hover:bg-[#e8ddeb]"
                  >
                    View Collection →
                  </Link>
                </div>
              </div>
            </section>

            {/* Product table */}
            <section className="mt-8 overflow-hidden rounded-2xl border border-[#e8ddeb] bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#2d182e]">
                    Product Inventory
                  </h2>

                  <p className="mt-1 text-sm">
                    Showing up to five products from the API response
                  </p>
                </div>

                <Link
                  to="/collection"
                  className="font-semibold text-[#442344] hover:underline"
                >
                  View all →
                </Link>
              </div>

              {recentProducts.length === 0 ? (
                <p className="p-6 text-center">
                  No products available.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left text-sm">
                    <thead className="bg-[#f2eaf3] text-[#442344]">
                      <tr>
                        <th className="px-6 py-4">Product</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Price</th>
                        <th className="px-6 py-4">Stock</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Action</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-[#e8ddeb]">
                      {recentProducts.map((product) => {
                        const price = Number(product.price);
                        const discount = Number(product.discountPrice);

                        const salePrice =
                          discount > 0 && discount < price
                            ? discount
                            : price;

                        const hasStock =
                          product.stock != null &&
                          product.stock !== "" &&
                          Number.isFinite(Number(product.stock));

                        const available =
                          hasStock && Number(product.stock) > 0;

                        return (
                          <tr
                            key={product._id}
                            className="transition hover:bg-[#faf7f2]"
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                {product.image && (
                                  <img
                                    src={getProductImageUrl(product.image)}
                                    alt={product.dressName || "Product"}
                                    onError={(event) => {
                                      const fallback =
                                        getProductImageFallback(product.image);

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
                                    className="h-14 w-12 rounded-lg object-cover"
                                  />
                                )}

                                <span className="font-semibold text-[#2d182e]">
                                  {product.dressName}
                                </span>
                              </div>
                            </td>

                            <td className="px-6 py-4">
                              {product.category || "—"}
                            </td>

                            <td className="px-6 py-4 font-semibold text-[#442344]">
                              ₹{salePrice.toLocaleString("en-IN")}
                            </td>

                            <td className="px-6 py-4">
                              {hasStock ? product.stock : "—"}
                            </td>

                            <td className="px-6 py-4">
                              <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                  !hasStock
                                    ? "bg-gray-100 text-gray-600"
                                    : available
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-red-50 text-red-700"
                                }`}
                              >
                                {!hasStock
                                  ? "Unknown"
                                  : available
                                  ? "In Stock"
                                  : "Out of Stock"}
                              </span>
                            </td>

                            <td className="px-6 py-4">
                              <Link
                                to={`/collection/${product._id}`}
                                state={{ dress: product }}
                                className="font-semibold text-[#442344] hover:underline"
                              >
                                View
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}