import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full px-6">
      {/* Navbarin ylärivi */}
      <div className="mx-auto flex h-20 w-full max-w-360 items-center justify-between">
        <a href="/" className="text-xl font-semibold">
          Yasmin
        </a>

        {/* Desktop-navigaatio */}
        <div className="hidden gap-8 text-base font-medium md:flex">
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href="#about">About</a>
          <a href="/cv.pdf">CV</a>
        </div>

        {/* Mobiilivalikon painike */}
        <button
          type="button"
          className="md:hidden"
          aria-label={isOpen ? "Sulje valikko" : "Avaa valikko"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Avautuva mobiilivalikko */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="mx-auto w-full max-w-360 py-4 md:hidden"
        >
          <div className="flex flex-col gap-4 text-base font-medium">
            <a href="#projects" onClick={() => setIsOpen(false)}>
              Projects
            </a>
            <a href="#contact" onClick={() => setIsOpen(false)}>
              Contact
            </a>
            <a href="#about" onClick={() => setIsOpen(false)}>
              About
            </a>
            <a href="/cv.pdf" onClick={() => setIsOpen(false)}>
              CV
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
