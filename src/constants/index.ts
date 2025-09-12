// src/constants/navItems.ts

export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: { label: string; href: string }[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
];
