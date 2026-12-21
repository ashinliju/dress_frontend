import React, { useState } from "react";
import Nav from "../components/Nav";
import { addcollectionApi } from "../../Service/ApiService";

const initialCollection = {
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
};

const inputClass =
  "mt-2 w-full rounded-xl border border-[#e8ddeb] bg-white px-4 py-3 text-[#2d182e] outline-none transition placeholder:text-gray-400 focus:border-[#967aa1] focus:ring-2 focus:ring-[#e8ddeb]";

export default function AddCollection() {
  const [collection, setCollection] = useState(initialCollection);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value, files } = event.target;

    setCollection((previous) => ({
      ...previous,
      [name]: name === "image" ? files?.[0] || null : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    setMessage("");

    if (
      collection.discountPrice !== "" &&
      Number(collection.discountPrice) >= Number(collection.price)
    ) {
      setMessageType("error");
      setMessage("Discount price must be lower than the regular price.");
      return;
    }

    const formData = new FormData();

    Object.entries(collection).forEach(([key, value]) => {
      if (value !== null && value !== "") {
        formData.append(key, value);
      }
    });

    try {
      setLoading(true);

      const token = sessionStorage.getItem("userToken");
      const headers = token
        ? { Authorization: `Bearer ${token}` }
        : {};

      const response = await addcollectionApi(formData, headers);

      setMessageType("success");
      setMessage(response.data.message || "Collection added successfully!");
      setCollection(initialCollection);
      form.reset();
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.message || "Could not add the collection."
      );
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    {
      name: "dressName",
      label: "Product name",
      placeholder: "Lavender Midi Dress",
      required: true,
    },
    {
      name: "category",
      label: "Category",
      placeholder: "Occasion Wear",
      required: true,
    },
    {
      name: "brand",
      label: "Brand",
      placeholder: "Boutique",
    },
    {
      name: "color",
      label: "Color",
      placeholder: "Lavender",
    },
    {
      name: "price",
      label: "Regular price (₹)",
      type: "number",
      placeholder: "0",
      required: true,
    },
    {
      name: "discountPrice",
      label: "Discount price (₹)",
      type: "number",
      placeholder: "Optional",
    },
    {
      name: "size",
      label: "Sizes",
      placeholder: "S, M, L",
    },
    {
      name: "stock",
      label: "Stock quantity",
      type: "number",
      placeholder: "0",
      required: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#625b63]">
      <Nav />

      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#806187]">
            Boutique inventory
          </p>

          <h1 className="mt-3 font-serif text-4xl font-bold text-[#2d182e]">
            Add a collection item
          </h1>

          <div className="mt-4 h-0.5 w-16 bg-[#c6a66b]" />

          <p className="mt-4">
            Enter product information and upload a product image.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-[#e8ddeb] bg-white p-6 shadow-lg sm:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <label
                key={field.name}
                className="text-sm font-semibold text-[#442344]"
              >
                {field.label}
                {field.required && (
                  <span className="ml-1 text-[#806187]">*</span>
                )}

                <input
                  className={inputClass}
                  name={field.name}
                  type={field.type || "text"}
                  min={field.type === "number" ? "0" : undefined}
                  step={field.name === "stock" ? "1" :
                    field.type === "number" ? "0.01" : undefined}
                  value={collection[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required={field.required}
                />
              </label>
            ))}
          </div>

          <label className="block text-sm font-semibold text-[#442344]">
            Description *
            <textarea
              className={`${inputClass} min-h-32 resize-y`}
              name="description"
              value={collection.description}
              onChange={handleChange}
              placeholder="Describe the fabric, fit, and style..."
              rows={4}
              required
            />
          </label>

          <label className="block text-sm font-semibold text-[#442344]">
            Product image *
            <input
              className="mt-2 block w-full cursor-pointer rounded-xl border border-dashed border-[#967aa1] bg-[#f2eaf3] p-4 text-sm text-[#625b63] file:mr-4 file:rounded-lg file:border-0 file:bg-[#442344] file:px-4 file:py-2 file:font-semibold file:text-white"
              name="image"
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleChange}
              required
            />
          </label>

          {message && (
            <p
              role={messageType === "error" ? "alert" : "status"}
              className={`rounded-xl p-4 text-sm ${
                messageType === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {loading ? "Adding collection…" : "Add collection"}
          </button>
        </form>
      </main>
    </div>
  );
}