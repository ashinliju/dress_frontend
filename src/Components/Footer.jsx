import { Footer as FlowbiteFooter } from "flowbite-react";

export default function Footer() {
  return (
    <FlowbiteFooter container className="border-t border-purple-100 bg-white">
      <div className="flex w-full flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <a href="/" className="text-xl font-bold text-purple-900">
          Boutigue<span className="text-purple-600">.</span>
        </a>

        <nav className="flex flex-wrap justify-center gap-5 text-sm">
          <a href="/" className="text-gray-600 hover:text-purple-700">Home</a>
          <a href="/about" className="text-gray-600 hover:text-purple-700">About</a>
          <a href="/collections" className="text-gray-600 hover:text-purple-700">Collections</a>
          <a href="/contact" className="text-gray-600 hover:text-purple-700">Contact</a>
        </nav>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Boutigue. All rights reserved.
        </p>
      </div>
    </FlowbiteFooter>
  );
}