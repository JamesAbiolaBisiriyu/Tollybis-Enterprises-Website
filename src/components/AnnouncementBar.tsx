export function AnnouncementBar() {
  return (
    <div className="bg-navy-900 text-white px-4 py-2 md:px-6">
      <p className="text-sm text-center font-medium text-ice-blue-light">
        Frozen foods &bull; Same-day delivery &bull; Order on WhatsApp
      </p>
    </div>
  );
}

export function Breadcrumb({ area, current }: { area?: string; current?: string }) {
  const areaText =
    current ??
    (area && !area.startsWith("[TODO") ? `Frozen Fish in ${area}` : "Frozen Fish");
  return (
    <nav className="px-4 py-2 md:px-6" aria-label="Breadcrumb">
      <ol className="flex items-center gap-1 text-xs text-navy-600 md:text-sm">
        <li>
          <a href="/" className="hover:text-navy-900 transition-colors">
            Home
          </a>
        </li>
        <li className="text-navy-400">›</li>
        <li>
          <a href="/shop" className="hover:text-navy-900 transition-colors">
            Shop
          </a>
        </li>
        <li className="text-navy-400">›</li>
        <li className="text-navy-900 font-medium">{areaText}</li>
      </ol>
    </nav>
  );
}
