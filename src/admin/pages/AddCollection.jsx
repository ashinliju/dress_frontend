import React, { useState } from "react";
import Nav from "../components/Nav";
import { addcollectionApi } from "../../Service/ApiService";

export default function AddCollection() {
  const [collection, setCollection] = useState({
    dressName: "",
    category: "",
    description: "",
    price: "",
    discountPrice: "",
    size: "",
    color: "",
    brand: "",
    stock: "",
    image: null,
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value, files } = event.target;

    setCollection((previous) => ({
      ...previous,
      [name]: name === "image" ? files[0] : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const formData = new FormData();

    Object.entries(collection).forEach(([key, value]) => {
      if (value !== null) formData.append(key, value);
    });

    try {
      setLoading(true);

      const token = sessionStorage.getItem("userToken");
      const headers = token
        ? { Authorization: `Bearer ${token}` }
        : {};

      const response = await addcollectionApi(formData, headers);
      setMessage(response.data.message || "Collection added successfully!");

      setCollection({
        dressName: "",
        category: "",
        description: "",
        price: "",
        discountPrice: "",
        size: "",
        color: "",
        brand: "",
        stock: "",
        image: null,
      });

      event.target.reset();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not add the collection."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-purple-200 bg-white px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

  return (
    <div className="min-h-screen bg-purple-50">
      <Nav />

      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
            Boutique inventory
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-purple-950 sm:text-4xl">
            Add a collection item
          </h1>
          <p className="mt-2 text-gray-600">
            Add the product details and a photo to your store.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-purple-100 sm:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-gray-700">
              Dress name
              <input
                className={inputClass}
                name="dressName"
                value={collection.dressName}
                onChange={handleChange}
                placeholder="e.g. Lavender Midi Dress"
                required
              />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Category
              <input
                className={inputClass}
                name="category"
                value={collection.category}
                onChange={handleChange}
                placeholder="e.g. Women's wear"
                required
              />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Brand
              <input
                className={inputClass}
                name="brand"
                value={collection.brand}
                onChange={handleChange}
                placeholder="Brand name"
              />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Color
              <input
                className={inputClass}
                name="color"
                value={collection.color}
                onChange={handleChange}
                placeholder="e.g. Lavender"
              />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Price
              <input
                className={inputClass}
                name="price"
                type="number"
                min="0"
                value={collection.price}
                onChange={handleChange}
                placeholder="0"
                required
              />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Discount price
              <input
                className={inputClass}
                name="discountPrice"
                type="number"
                min="0"
                value={collection.discountPrice}
                onChange={handleChange}
                placeholder="Optional"
              />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Sizes
              <input
                className={inputClass}
                name="size"
                value={collection.size}
                onChange={handleChange}
                placeholder="e.g. S, M, L"
              />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Stock quantity
              <input
                className={inputClass}
                name="stock"
                type="number"
                min="0"
                value={collection.stock}
                onChange={handleChange}
                placeholder="0"
                required
              />
            </label>
          </div>

          <label className="block text-sm font-semibold text-gray-700">
            Description
            <textarea
              className={`${inputClass} min-h-32 resize-y`}
              name="description"
              value={collection.description}
              onChange={handleChange}
              placeholder="Describe the item..."
              rows="4"
              required
            />
          </label>

          <label className="block text-sm font-semibold text-gray-700">
            Product image
            <input
              className="mt-2 block w-full cursor-pointer rounded-xl border border-dashed border-purple-300 bg-purple-50 p-4 text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-purple-700 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-purple-800"
              name="image"
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleChange}
              required
            />
          </label>

          {message && (
            <p className="rounded-xl bg-purple-50 p-3 text-sm text-purple-800">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {loading ? "Adding collection…" : "Add collection"}
          </button>
        </form>
      </main>
    </div>
  );
}