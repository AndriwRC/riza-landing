import { LuX, LuMenu } from "react-icons/lu";
import { useState, useEffect } from "react";

const ANIMATION_DURATION = 300;

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const toggleMenu = () => {
    if (isClosing) return;
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    if (!isMenuOpen || isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      setIsMenuOpen(false);
      setIsClosing(false);
      setIsVisible(false);
    }, ANIMATION_DURATION);
  };

  // Trigger enter animation after mount
  useEffect(() => {
    if (isMenuOpen && !isClosing) {
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsVisible(true));
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [isMenuOpen, isClosing]);

  const showOverlay = isMenuOpen || isClosing;
  const overlayVisible = isVisible && !isClosing;
  const panelVisible = isVisible && !isClosing;

  return (
    <nav>
      {/* Desktop Navigation */}
      <div className="hidden items-center gap-4 font-medium md:flex lg:gap-8">
        <a
          className="hover:text-success-600 text-stone-800 transition-colors"
          href="#como-funciona"
        >
          Cómo funciona
        </a>
        <a
          className="hover:text-success-600 text-stone-800 transition-colors"
          href="#precios"
        >
          Precios
        </a>
        <a
          className="hover:text-success-600 text-stone-800 transition-colors"
          href="#entrenadores"
        >
          Profes
        </a>
        <button className="bg-danger-600 shadow-danger-600/20 rounded-full px-6 py-2.5 font-semibold text-stone-50 shadow-lg transition-all duration-300 hover:cursor-pointer hover:brightness-105">
          Descubre la mejor actividad
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className="flex items-center justify-center rounded-lg p-2 text-stone-800 transition-colors hover:bg-stone-100 md:hidden"
        aria-label="Toggle menu"
      >
        <LuMenu className="h-6 w-6" />
      </button>

      {/* Mobile Navigation */}
      {showOverlay && (
        <div
          className={`fixed inset-0 z-50 h-screen bg-stone-900/50 backdrop-blur-sm transition-opacity duration-300 ease-out md:hidden ${overlayVisible ? "opacity-100" : "pointer-events-none opacity-0"}`}
          onClick={closeMenu}
          aria-hidden={!showOverlay}
        >
          <div
            className={`absolute top-0 right-0 h-full w-64 bg-white shadow-xl transition-transform duration-300 ease-out ${panelVisible ? "translate-x-0" : "translate-x-full"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 p-4">
              <span className="font-semibold text-stone-800">Menú</span>
              <button
                onClick={closeMenu}
                className="rounded-lg p-2 text-stone-800 transition-colors hover:bg-stone-100"
                aria-label="Close menu"
              >
                <LuX className="h-6 w-6" />
              </button>
            </div>
            <div className="flex flex-col gap-1 p-4">
              <a
                className="hover:bg-success-50 hover:text-success-600 rounded-lg px-4 py-3 text-stone-800 transition-colors"
                href="#como-funciona"
                onClick={closeMenu}
              >
                Cómo funciona
              </a>
              <a
                className="hover:bg-success-50 hover:text-success-600 rounded-lg px-4 py-3 text-stone-800 transition-colors"
                href="#precios"
                onClick={closeMenu}
              >
                Precios
              </a>
              <a
                className="hover:bg-success-50 hover:text-success-600 rounded-lg px-4 py-3 text-stone-800 transition-colors"
                href="#entrenadores"
                onClick={closeMenu}
              >
                Profes
              </a>
              <button className="bg-danger-600 shadow-danger-600/20 mt-4 rounded-full px-6 py-3 font-semibold text-stone-50 shadow-lg transition-all hover:brightness-105">
                Descubre la mejor actividad
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
