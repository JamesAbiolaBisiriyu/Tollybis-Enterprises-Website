import Link from "next/link";
import { site, footerColumns } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/60 bg-white" id="footer">
      <div className="px-4 py-12 md:px-6 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-4">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-xl font-bold text-navy-900">{site.name}</span>
              </div>
              <p className="text-sm text-navy-600 leading-relaxed">
                Fresh frozen fish and other frozen foods delivered to your doorstep in Lagos.
              </p>
            </div>
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-bold text-navy-900 tracking-wide uppercase mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-navy-600 hover:text-navy-900 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t border-white/80">
            <p className="text-center text-xs text-navy-500">
              © 2026 {site.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}