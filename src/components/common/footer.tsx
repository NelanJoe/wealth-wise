import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { footerLinks } from "@/libs/navigation";

export default function Footer() {
  return (
    <footer className="py-20 bg-blue-500">
      <div className="max-w-5xl mx-auto px-4 text-white">
        <div className="flex items-center justify-between">
          <div className="space-y-3">
            <h2 className="font-semibold text-2xl">Wealth Wise</h2>
            <p>Hitung, Terhubung, Berkembang!</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="hover:underline transition-all duration-100 ease-in-out"
              >
                <div className="flex items-center gap-1">
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-3 h-3 transition-all duration-150 ease-in-out" />
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="border-b my-8"></div>
        <div className="text-sm">
          © {new Date().getFullYear()} Wealth Wise. Hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
