export default function MenuSkeleton({ count = 9 }) {
  return (
    <div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="Loading menu items"
    >

      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-[#EEE6DC] bg-white"
        >

          {/* Image Skeleton */}
          <div className="h-56 animate-pulse bg-[#F0EBE4]" />

          <div className="space-y-4 p-5">

            <div className="flex justify-between gap-4">

              <div className="h-5 w-36 animate-pulse rounded bg-[#F0EBE4]" />

              <div className="h-5 w-20 animate-pulse rounded bg-[#F0EBE4]" />

            </div>

            <div className="space-y-2">

              <div className="h-3 w-full animate-pulse rounded bg-[#F0EBE4]" />

              <div className="h-3 w-3/4 animate-pulse rounded bg-[#F0EBE4]" />

            </div>

            <div className="space-y-3 border-t border-[#F0EAE2] pt-4">

              <div className="h-3 w-32 animate-pulse rounded bg-[#F0EBE4]" />

              <div className="h-3 w-40 animate-pulse rounded bg-[#F0EBE4]" />

            </div>

            <div className="h-11 w-full animate-pulse rounded-lg bg-[#F0EBE4]" />

          </div>

        </div>
      ))}

    </div>
  );
}
