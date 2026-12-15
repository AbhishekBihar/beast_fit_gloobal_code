"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, navbarActions } from "../../constants/navItems";
import PrimaryBtn from "../common/buttons/PrimaryBtn";
import Topbar from "../topbar/topbar";

function Chevron() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  return <NavbarContent key={pathname} pathname={pathname} />;
}

function NavbarContent({ pathname }: { pathname: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Top info bar */}
      <div className="hidden h-10.5 w-full bg-[#6F3915] text-white lg:block">
        <Topbar />
      </div>

      {/* Main navbar */}
      <nav className="w-full border-b border-[#D7C2B1] bg-[linear-gradient(180deg,#FCEBDC_0%,#F8E8D8_100%)]">
        <div className="relative mx-auto flex h-18.75 max-w-360 items-center justify-between px-4 sm:px-5 lg:px-10">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo-Photoroom.svg"
              alt="Beast Fit Global"
              width={290}
              height={290}
              className="h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop navigation links */}
          <div className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              const showDropdown =
                item.hasDropdown && !!item.children?.length;

              return (
                <div key={item.href} className="group">
                  <Link
                    href={item.href}
                    className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                      isActive
                        ? "bg-[linear-gradient(180deg,#8C491C_0%,#6D3208_100%)] text-white shadow-md"
                        : "text-[#281809] hover:text-[#82471E]"
                    }`}
                  >
                    {item.label}

                    {showDropdown && (
                      <span className="transition-transform duration-200 group-hover:rotate-180">
                        <Chevron />
                      </span>
                    )}

                    {!isActive && (
                      <span className="absolute bottom-1 left-4 right-4 h-0.5 origin-left scale-x-0 rounded-full bg-[#82471E] transition-transform duration-300 ease-in-out group-hover:scale-x-100" />
                    )}
                  </Link>

                  {/* Dropdown panel */}
                  {showDropdown && (
                    <div className="invisible absolute left-0 right-0 top-full z-50 translate-y-1 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="mx-5 rounded-2xl border border-[#D7C2B1] bg-[#FCEBDC] p-6 shadow-xl lg:mx-10">
                        <ul className="grid grid-cols-3 gap-x-6 gap-y-1">
                          {item.children!.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={`block rounded-lg px-3 py-2 text-[13px] transition-colors hover:bg-[#F3D9C2] hover:text-[#82471E] ${
                                  pathname === child.href
                                    ? "bg-[#F3D9C2] font-semibold text-[#82471E]"
                                    : "text-[#281809]"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop WhatsApp Community button */}
          <div className="flex items-center">
            <a
              className="hidden lg:block"
              href={navbarActions.explore.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <PrimaryBtn size="md">
                {navbarActions.explore.label}
              </PrimaryBtn>
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="ml-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D7C2B1] text-[#4A2E1B] transition hover:bg-[#F3D9C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#82471E] lg:hidden"
              aria-label={
                mobileOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className="sr-only">
                {mobileOpen ? "Close menu" : "Open menu"}
              </span>

              <span className="flex w-5 flex-col gap-1.25" aria-hidden="true">
                <span
                  className={`h-0.5 w-full rounded bg-current transition-transform ${
                    mobileOpen ? "translate-y-1.75 rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-0.5 w-full rounded bg-current transition-opacity ${
                    mobileOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`h-0.5 w-full rounded bg-current transition-transform ${
                    mobileOpen
                      ? "-translate-y-1.75 -rotate-45"
                      : ""
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Mobile navigation menu */}
          {mobileOpen && (
            <div
              id="mobile-navigation"
              className="absolute left-0 right-0 top-full z-50 max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-b border-[#D7C2B1] bg-[#FCEBDC] px-4 pb-5 pt-3 shadow-xl lg:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="mx-auto max-w-2xl"
              >
                <ul className="divide-y divide-[#E7D4C4]">
                  {navItems.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);

                    const showDropdown =
                      item.hasDropdown && !!item.children?.length;

                    return (
                      <li key={item.href} className="py-1">
                        <div className="flex items-center">
                          <Link
                            href={item.href}
                            className={`flex-1 rounded-lg px-3 py-3 text-[15px] font-medium ${
                              isActive
                                ? "text-[#82471E]"
                                : "text-[#281809]"
                            }`}
                          >
                            {item.label}
                          </Link>

                          {showDropdown && (
                            <details className="group">
                              <summary
                                aria-label={`Show ${item.label} links`}
                                className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full text-[#4A2E1B] hover:bg-[#F3D9C2] [&::-webkit-details-marker]:hidden"
                              >
                                <span className="transition-transform group-open:rotate-180">
                                  <Chevron />
                                </span>
                              </summary>

                              <ul className="grid grid-cols-1 gap-1 pb-2 pl-3 sm:grid-cols-2">
                                {item.children!.map((child) => (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      className={`block rounded-lg px-3 py-2.5 text-sm hover:bg-[#F3D9C2] ${
                                        pathname === child.href
                                          ? "font-semibold text-[#82471E]"
                                          : "text-[#4A2E1B]"
                                      }`}
                                    >
                                      {child.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </details>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Mobile WhatsApp Community button */}
                <a
                  href={navbarActions.explore.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block"
                >
                  <PrimaryBtn size="md" fullWidth>
                    {navbarActions.explore.label}
                  </PrimaryBtn>
                </a>
              </nav>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
