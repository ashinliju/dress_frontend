import { API_BASE_URL } from "./axiosInstance";

export const getProductImageUrl = (image) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  if (image.startsWith("/uploads/")) return `${API_BASE_URL}${image}`;

  return `${API_BASE_URL}/uploads/${encodeURIComponent(image)}`;
};

export const getProductImageFallback = (image) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return "";

  const filename = image.startsWith("/uploads/")
    ? image.slice("/uploads/".length)
    : image.split("/").pop();

  return `/uploads/${encodeURIComponent(filename)}`;
};
