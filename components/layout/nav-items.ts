// Sarlavhadagi asosiy menyu (prototip tartibida)
export const navItems = [
  { key: "courses", href: "/courses" },
  { key: "services", href: "/services" },
  { key: "projects", href: "/projects" },
  { key: "certificates", href: "/certificates" },
  { key: "media", href: "/media" },
  { key: "news", href: "/news" },
  { key: "contact", href: "/contact" },
] as const;

// Futerda qo'shimcha ko'rinadigan sahifalar
export const footerNavItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  ...navItems,
] as const;
