import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-[#FFF8EE] px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-12">

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[28px] bg-[#29231F] px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-2 lg:gap-8 lg:px-16 lg:py-20">

        {/* Background Decoration */}
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D94332]/20 blur-3xl" />

        {/* Content */}
        <div className="relative z-10">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#F3A847]/30 bg-[#F3A847]/10 px-4 py-2 text-xs font-semibold text-[#F3A847]">

            <Sparkles size={14} />

            Discover Your Favorite Pizza

          </div>

          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">

            Hot & Fresh Pizza,

            <span className="block text-[#F3A847]">
              Delivered to Your Door!
            </span>

          </h1>

          <p className="mt-6 max-w-lg text-sm leading-7 text-white/65 sm:text-base">

            Discover delicious pizzas from your favorite
            local restaurants. Explore amazing flavors,
            find your perfect pizza, and make every
            moment a little more special.

          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

            <Link
              href="/browse-menu"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D94332] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#D94332]/20 transition hover:-translate-y-0.5 hover:bg-[#B93225]"
            >
              Explore Pizza Menu

              <ArrowRight size={18} />
            </Link>

            <Link
              href="#categories"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Browse Categories

              <ArrowUpRight size={17} />
            </Link>

          </div>

          {/* Supporting Information */}
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">

            <div>
              <p className="text-2xl font-bold text-white">
                100%
              </p>

              <p className="mt-1 text-xs text-white/50">
                Fresh Ingredients
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">
                Local
              </p>

              <p className="mt-1 text-xs text-white/50">
                Restaurant Partners
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">
                Easy
              </p>

              <p className="mt-1 text-xs text-white/50">
                Online Ordering
              </p>
            </div>

          </div>

        </div>

        {/* Hero Image */}
        <div className="relative z-10 mx-auto w-full max-w-[580px]">

          <div className="absolute -inset-3 rounded-[30px] bg-[#F3A847]/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-[24px] border border-white/10 shadow-2xl">

            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=90"
              alt="Freshly baked premium pizza"
              className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[470px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Floating Card */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/30 bg-white/95 p-4 shadow-xl backdrop-blur-md">

              <div>

                <p className="text-sm font-bold text-[#282522]">
                  Your Pizza Adventure
                </p>

                <p className="mt-1 text-xs text-[#77716A]">
                  Discover something delicious today.
                </p>

              </div>

              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF0E9] text-xl">
                🍕
              </span>

            </div>

          </div>

          {/* Location Badge */}
          <div className="absolute -left-4 top-6 hidden items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-lg sm:flex">

            <MapPin
              size={17}
              className="text-[#D94332]"
            />

            <span className="text-xs font-semibold text-[#39332D]">
              Explore Local Restaurants
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}
