import React, { useEffect, useState } from "react";
import {
  faAngleDown,
  faArrowRight,
  faBars,
  faPen,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import dropdownMenu from "../src/assets/assets";

const Navbar = () => {
  const [isScroll, setIsScroll] = useState(false);
  const [isActive, setIsActive] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`
        fixed top-0 left-0 z-100 w-full
        bg-[#111111] text-white uppercase
        border-b transition-all duration-500
        px-6 lg:px-30
        ${isScroll ? "py-3 border-gray-100/50" : "py-6 lg:py-9 border-transparent"}
      `}
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div>
          <h3 className="text-xl lg:text-2xl font-bold">
            Lazarev.Agency
          </h3>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-5 text-lg font-bold">

          {/* Dropdowns */}
          {dropdownMenu.map((menu, index) => (
            <div
              key={menu.title}
              className="relative"
              onMouseEnter={() => setIsActive(index)}
              onMouseLeave={() => setIsActive(null)}
            >
              <button
                className="
                  flex items-center gap-2
                  px-6 py-5
                  rounded-full
                  hover:bg-gray-400/40
                  transition-colors
                "
              >
                {menu.title}

                <FontAwesomeIcon
                  icon={faAngleDown}
                  className={`
                    transition-transform duration-300
                    ${isActive === index ? "rotate-180" : ""}
                  `}
                />
              </button>

              {/* Dropdown */}
              <div
                className={`
                  absolute top-full left-0
                  min-w-max
                  bg-white text-gray-800
                  py-8 px-8
                  rounded-2xl
                  shadow-xl
                  transition-all duration-300
                  ${
                    isActive === index
                      ? "visible opacity-100 translate-y-0"
                      : "invisible opacity-0 -translate-y-2 pointer-events-none"
                  }
                `}
              >
                {menu.links.map((link) => (
                  <a
                    key={link.title}
                    href={link.url}
                    className="
                      block py-2
                      text-lg
                      capitalize
                      hover:text-primary
                      transition-colors
                    "
                  >
                    {link.title}
                  </a>
                ))}
              </div>
            </div>
          ))}

          {/* Normal Links */}
          <div className="flex items-center gap-8">
            <a
              href="/outcomes"
              className="hover:text-primary transition-colors"
            >
              Outcomes
            </a>

            <a
              href="/news"
              className="hover:text-primary transition-colors"
            >
              News
            </a>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="
              group relative
              ml-5
              flex items-center gap-5
              overflow-hidden
              rounded-full
              bg-primary
              px-8 py-3
            "
          >
            <span className="relative z-10 mr-2">
              Let's Talk
            </span>

            <FontAwesomeIcon
              icon={faPen}
              className="
                relative z-10
                transition-transform duration-300
                group-hover:rotate-[-50deg]
                group-hover:translate-x-1
              "
            />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileOpen((prev) => !prev)}
          className="lg:hidden text-2xl"
        >
          <FontAwesomeIcon
            icon={isMobileOpen ? faXmark : faBars}
          />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`
          lg:hidden
          overflow-hidden
          transition-all duration-500
          ${
            isMobileOpen
              ? "max-h-screen opacity-100 mt-6"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div className="border-t border-gray-700 pt-6 pb-6">

          {/* Mobile Dropdowns */}
          {dropdownMenu.map((menu, index) => (
            <div key={menu.title} className="border-b border-gray-700">

              <button
                onClick={() =>
                  setIsActive(
                    isActive === index ? null : index
                  )
                }
                className="
                  flex w-full
                  items-center justify-between
                  py-5
                  text-left
                  text-lg
                  font-bold
                "
              >
                {menu.title}

                <FontAwesomeIcon
                  icon={faAngleDown}
                  className={`
                    transition-transform duration-300
                    ${
                      isActive === index
                        ? "rotate-180"
                        : ""
                    }
                  `}
                />
              </button>

              {/* Mobile Dropdown Content */}
              <div
                className={`
                  overflow-hidden
                  transition-all duration-300
                  ${
                    isActive === index
                      ? "max-h-150 pb-5"
                      : "max-h-0"
                  }
                `}
              >
                {menu.links.map((link) => (
                  <a
                    key={link.title}
                    href={link.url}
                    className="
                      block
                      py-2
                      text-sm
                      text-gray-400
                      hover:text-white
                    "
                  >
                    {link.title}
                  </a>
                ))}
              </div>
            </div>
          ))}

          {/* Mobile Normal Links */}
          <a
            href="/outcomes"
            className="block py-5 text-lg font-bold"
          >
            Outcomes
          </a>

          <a
            href="/news"
            className="block py-5 text-lg font-bold"
          >
            News
          </a>

          {/* Mobile CTA */}
          <a
            href="#contact"
            className="
              mt-5
              flex items-center justify-between
              rounded-full
              bg-primary
              px-6 py-4
              font-bold
            "
          >
            Let's Talk

            <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;