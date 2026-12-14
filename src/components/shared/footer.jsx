import { ArrowUpRight, Mail, MapPin, Phone, Pizza, } from "lucide-react";
import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";



export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#29231F] text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D94332]">
                <Pizza size={24} className="text-white" />
              </span>

              <span className="text-xl font-bold">
                Pizza<span className="text-[#F3A847]">Hub</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              Discover amazing pizzas from your favorite neighborhood
              restaurants. Fresh flavors, great restaurants, and happier moments
              all in one place.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  icon: FaFacebook,
                  href: "https://facebook.com",
                  label: "Facebook",
                },
                {
                  icon: FaInstagram,
                  href: "https://instagram.com",
                  label: "Instagram",
                },
                {
                  icon: FaTwitter,
                  href: "https://x.com",
                  label: "X",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#F3A847] hover:bg-[#F3A847] hover:text-[#29231F]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-base font-bold">Quick Links</h3>

            <ul className="space-y-4 text-sm text-white/60">
              <li>
                <Link href="/" className="transition hover:text-[#F3A847]">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/browse-menu"
                  className="transition hover:text-[#F3A847]"
                >
                  Browse Menu
                </Link>
              </li>

              <li>
                <Link
                  href="/sign-in"
                  className="transition hover:text-[#F3A847]"
                >
                  Sign In
                </Link>
              </li>

              <li>
                <Link
                  href="/sign-up"
                  className="transition hover:text-[#F3A847]"
                >
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* For Restaurants */}
          <div>
            <h3 className="mb-6 text-base font-bold">For Restaurants</h3>

            <ul className="space-y-4 text-sm text-white/60">
              <li>
                <Link
                  href="/sign-up"
                  className="flex items-center gap-1 transition hover:text-[#F3A847]"
                >
                  Become a Partner
                  <ArrowUpRight size={14} />
                </Link>
              </li>

              <li>
                <Link
                  href="/sign-in"
                  className="transition hover:text-[#F3A847]"
                >
                  Vendor Sign In
                </Link>
              </li>

              <li>
                <span className="text-white/40">Premium Plans</span>
              </li>

              <li>
                <span className="text-white/40">Restaurant Management</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-base font-bold">Get in Touch</h3>

            <ul className="space-y-5 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-[#F3A847]" />

                <span>Dhaka, Bangladesh</span>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={19} className="shrink-0 text-[#F3A847]" />

                <a
                  href="mailto:hello@pizzahub.com"
                  className="transition hover:text-[#F3A847]"
                >
                  hello@pizzahub.com
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={19} className="shrink-0 text-[#F3A847]" />

                <a
                  href="tel:+8801000000000"
                  className="transition hover:text-[#F3A847]"
                >
                  +880 1000-000000
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center text-xs text-white/45 sm:px-6 md:flex-row lg:px-8">
          <p>© {currentYear} PizzaHub. All rights reserved.</p>

          <p>Fresh Pizza. Happy Moments.</p>
        </div>
      </div>
    </footer>
  );
}
