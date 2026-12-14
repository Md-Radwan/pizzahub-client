
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { pizzaCategories } from "@/data/home-data";

export default function CategoriesSection() {
  return (
    <section
      id="categories"
      className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">

          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D94332]">
            Explore Your Taste
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#282522] sm:text-4xl">
            Find Your Perfect Pizza
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#817A71] sm:text-base">
            From classic favorites to unique gourmet creations,
            discover something delicious for every craving.
          </p>

        </div>

        {/* Categories */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {pizzaCategories.map((category, index) => (
            <Link
              key={category.id}
              href={`/browse-menu?category=${category.id}`}
              className="group relative h-[230px] overflow-hidden rounded-2xl bg-[#29231F] sm:h-[260px]"
            >

              {/* Image */}
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">

                <div>

                  <span className="mb-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-[#F3A847]">
                    Category 0{index + 1}
                  </span>

                  <h3 className="text-xl font-bold text-white">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-xs text-white/65">
                    {category.description}
                  </p>

                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#D94332] transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#D94332] group-hover:text-white">

                  <ArrowUpRight size={19} />

                </span>

              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}
