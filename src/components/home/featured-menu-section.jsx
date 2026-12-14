
import Link from "next/link";

import {
  ArrowRight,
  MapPin,
  Store,
  Crown,
} from "lucide-react";

import { featuredMenuItems } from "@/data/home-data";

export default function FeaturedMenuSection() {
  return (
    <section
      id="featured"
      className="bg-[#FFF8EE] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D94332]">
              Made with Love
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#282522] sm:text-4xl">
              Popular Pizzas You&apos;ll Love
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#817A71] sm:text-base">
              Explore delicious creations from our local
              restaurant partners and discover your next
              favorite pizza.
            </p>

          </div>

          <Link
            href="/browse-menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#D94332] transition hover:gap-3"
          >
            View All Menu

            <ArrowRight size={17} />
          </Link>

        </div>

        {/* Menu Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {featuredMenuItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[#EEE6DC] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#39271B]/5"
            >

              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-[#F4EEE6]">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#514A43] shadow-sm">
                  {item.category}
                </span>

                {item.premium && (
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#F3A847] px-3 py-1.5 text-[11px] font-bold text-[#382A17] shadow-sm">

                    <Crown size={13} />

                    Premium

                  </span>
                )}

              </div>

              {/* Content */}
              <div className="p-5">

                <div className="flex items-start justify-between gap-3">

                  <h3 className="text-lg font-bold text-[#282522] transition group-hover:text-[#D94332]">
                    {item.name}
                  </h3>

                  <p className="shrink-0 text-lg font-extrabold text-[#D94332]">
                    ৳{item.price}
                  </p>

                </div>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#817A71]">
                  {item.description}
                </p>

                {/* Restaurant */}
                <div className="mt-5 space-y-2 border-t border-[#F0EAE2] pt-4">

                  <div className="flex items-center gap-2 text-xs text-[#625D56]">

                    <Store
                      size={14}
                      className="text-[#D94332]"
                    />

                    <span>
                      {item.vendor}
                    </span>

                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#817A71]">

                    <MapPin size={14} />

                    <span>
                      {item.location}
                    </span>

                  </div>

                </div>

                {/* Details Button */}
                <Link
                  href={`/items/${item.id}`}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#D94332] py-3 text-sm font-bold text-[#D94332] transition hover:bg-[#D94332] hover:text-white"
                >
                  View Details

                  <ArrowRight size={16} />

                </Link>

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}
