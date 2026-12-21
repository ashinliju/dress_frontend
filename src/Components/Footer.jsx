import { Footer as FlowbiteFooter } from "flowbite-react";

export default function Footer() {
  return (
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
  );
}