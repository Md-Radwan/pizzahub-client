import Link from "next/link";

import {
  ArrowUpRight,
  MapPin,
  Store,
  Crown,
} from "lucide-react";

export default function MenuCard({ item }) {
  const image =
    item.image ||
    item.images?.[0] ||
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85";

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#EEE6DC] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#39271B]/5">

      {/* Product Image */}
      <div className="relative h-56 overflow-hidden bg-[#F4EEE6]">

        <img
          src={image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Category */}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#514A43] shadow-sm">
          {item.category}
        </span>

        {/* Premium Badge */}
        {item.vendor?.isPremium && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#F3A847] px-3 py-1.5 text-[11px] font-bold text-[#382A17] shadow-sm">

            <Crown size={13} />

            Premium

          </span>
        )}

      </div>

      {/* Card Content */}
      <div className="p-5">

        <div className="flex items-start justify-between gap-3">

          <h3 className="text-lg font-bold text-[#282522] transition group-hover:text-[#D94332]">
            {item.name}
          </h3>

          <p className="shrink-0 text-lg font-extrabold text-[#D94332]">
            ৳{Number(item.price).toLocaleString("en-BD")}
          </p>

        </div>

        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-[#817A71]">
          {item.description}
        </p>

        {/* Vendor Information */}
        <div className="mt-5 space-y-2 border-t border-[#F0EAE2] pt-4">

          <div className="flex items-center gap-2 text-xs text-[#625D56]">

            <Store
              size={15}
              className="shrink-0 text-[#D94332]"
            />

            <span className="truncate">
              {item.vendor?.name || "Restaurant"}
            </span>

          </div>

          <div className="flex items-center gap-2 text-xs text-[#817A71]">

            <MapPin
              size={15}
              className="shrink-0"
            />

            <span className="truncate">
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

          <ArrowUpRight size={17} />

        </Link>

      </div>

    </article>
  );
}
