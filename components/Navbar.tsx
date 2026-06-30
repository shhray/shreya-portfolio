import { Coffee } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#6f4e37]/20 bg-[#f7ead7]/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2">
          <div className="rounded-md bg-[#6f4e37] p-2 text-[#fff8ec]">
            <Coffee size={18} />
          </div>
          <span className="pixel-font text-sm text-[#3f3028]">
            shreya.dev
          </span>
        </a>

        <div className="hidden items-center gap-6 text-sm font-medium text-[#6f4e37] md:flex">
          <a href="#about" className="hover:text-[#3f3028]">
            About
          </a>
          <a href="#projects" className="hover:text-[#3f3028]">
            Projects
          </a>
          <a href="#experience" className="hover:text-[#3f3028]">
            Experience
          </a>
          <a href="#courses" className="hover:text-[#3f3028]">
            Courses
          </a>
          <a href="#contact" className="hover:text-[#3f3028]">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}