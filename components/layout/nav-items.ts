// Sarlavhadagi asosiy menyu
export const navItems = [
  { key: "services", href: "/services" },
  { key: "courses", href: "/courses" },
  { key: "projects", href: "/projects" },
  { key: "certificates", href: "/certificates" },
  { key: "media", href: "/media" },
  { key: "news", href: "/news" },
  { key: "contact", href: "/contact" },
] as const;

// Futer va mobil menyuda qo'shimcha ko'rinadigan sahifalar
export const footerNavItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  ...navItems,
] as const;
