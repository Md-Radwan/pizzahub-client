
import Link from "next/link";

import {
  SearchX,
  ArrowRight,
  RefreshCcw,
} from "lucide-react";

export default function MenuEmptyState({ onReset }) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5DACD] bg-white px-6 py-12 text-center">

      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF0E9] text-[#D94332]">

        <SearchX size={35} />

      </div>

      <h3 className="mt-6 text-2xl font-bold text-[#282522]">
        No Pizzas Found
      </h3>

      <p className="mt-3 max-w-md text-sm leading-7 text-[#817A71]">
        We couldn&apos;t find any pizzas matching your search.
        Try changing your filters or explore all available
        menu items.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D94332] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B93225]"
        >
          <RefreshCcw size={16} />
          Clear Filters
        </button>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[#E5DACD] px-5 py-3 text-sm font-semibold text-[#514A43] transition hover:bg-[#FFF8EE]"
        >
          Back to Home
          <ArrowRight size={16} />
        </Link>

      </div>

    </div>
  );
}
