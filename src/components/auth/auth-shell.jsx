
import Link from "next/link";

import {
  ArrowLeft,
  Pizza,
} from "lucide-react";

export default function AuthShell({
  children,
  heroImage,
  heading,
  description,
  footerText = "Customers · Vendors · Admins",
}) {
  return (
    <main className="grid min-h-screen bg-[#FFF8EE] lg:grid-cols-2">

      {/* Left Branding Panel */}
      <aside className="relative flex min-h-[530px] flex-col justify-between overflow-hidden bg-[#29231F] px-6 py-6 text-white sm:px-10 lg:min-h-screen lg:px-12 lg:py-8 xl:px-16">

        {/* Header */}
        <header className="flex items-center justify-between">

          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D94332]">
              <Pizza size={22} className="text-white" />
            </span>

            <span className="text-lg font-bold tracking-tight">
              Pizza<span className="text-[#F3A847]">Hub</span>
            </span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-white/75 transition hover:text-white"
          >
            <ArrowLeft size={15} />
            Back to Home
          </Link>

        </header>

        {/* Hero Content */}
        <div className="mx-auto my-10 w-full max-w-[440px] lg:my-0">

          <div className="mb-5 h-[220px] overflow-hidden rounded-2xl border border-white/10 sm:h-[270px]">

            <img
              src={heroImage}
              alt="Freshly prepared delicious pizza"
              className="h-full w-full object-cover"
            />

          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {heading}
          </h1>

          <p className="mt-3 max-w-md text-sm leading-6 text-white/65 sm:text-base">
            {description}
          </p>

        </div>

        {/* Footer */}
        <footer className="flex items-center justify-between gap-3 border-t border-white/10 pt-5 text-[11px] text-white/55 sm:text-xs">

          <span>
            Fresh Pizza. Happy Moments.
          </span>

          <span>
            {footerText}
          </span>

        </footer>

      </aside>

      {/* Right Form Panel */}
      <section className="flex min-h-[650px] items-center justify-center bg-[#FFF8EE] px-5 py-12 sm:px-8 lg:min-h-screen lg:px-10">

        <div className="w-full max-w-[390px]">

          {children}

        </div>

      </section>

    </main>
  );
}
