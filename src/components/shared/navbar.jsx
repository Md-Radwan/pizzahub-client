"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Pizza,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  UserRound,
  LogOut,
  Settings,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const dashboardPaths = {
  vendor: "/dashboard/vendor/overview",
  customer: "/dashboard/customer/overview",
  admin: "/dashboard/admin/overview",
};

const profilePaths = {
  vendor: "/dashboard/vendor/profile",
  customer: "/dashboard/customer/profile",
  admin: "/dashboard/admin/profile",
};

// const dashboardPaths = {
//   vendor: "/dashboard/vendor/overview",
//   customer: "/dashboard/customer/overview",
//   admin: "/dashboard/admin/overview",
// };

// const profilePaths = {
//   vendor: "/dashboard/vendor/profile",
//   customer: "/dashboard/customer/profile",
//   admin: "/dashboard/admin/profile",
// };

// const profilePath = user
//   ? profilePaths[user.role] || "/dashboard"
//   : "/dashboard";

export default function Navbar() {
  const router = useRouter();

  const { data: session, isPending } =
    authClient.useSession();

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [profileMenuOpen, setProfileMenuOpen] =
    useState(false);

  const [logoutLoading, setLogoutLoading] =
    useState(false);

  const [logoutError, setLogoutError] = useState("");

  const user = session?.user;

  const dashboardPath = user
  ? dashboardPaths[user.role] || "/dashboard"
  : "/dashboard";

const profilePath = user
  ? profilePaths[user.role] || "/dashboard"
  : "/dashboard";

//   const dashboardPath = user
//     ? dashboardPaths[user.role] || "/dashboard"
//     : "/dashboard";

  const initials =
    user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  const handleLogout = async () => {
    setLogoutLoading(true);
    setLogoutError("");

    try {
      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message);
      }

      setProfileMenuOpen(false);
      setMobileMenuOpen(false);

      router.push("/");
      router.refresh();
    } catch (error) {
      setLogoutError(
        error.message || "Unable to sign out."
      );
    } finally {
      setLogoutLoading(false);
    }
  };

  const navLinks = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Browse Menu",
      href: "/browse-menu",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#F0E8DE] bg-[#FFFDF9]/95 backdrop-blur-md">

      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D94332] shadow-sm">
            <Pizza
              size={24}
              className="text-white"
            />
          </span>

          <span className="text-xl font-bold tracking-tight text-[#282522]">
            Pizza<span className="text-[#D94332]">Hub</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-9 md:flex">

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#625D56] transition hover:text-[#D94332]"
            >
              {link.name}
            </Link>
          ))}

        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">

          {isPending ? (
            <div className="h-10 w-32 animate-pulse rounded-lg bg-[#F1ECE5]" />
          ) : user ? (

            <div className="relative">

              <button
                type="button"
                onClick={() =>
                  setProfileMenuOpen((previous) => !previous)
                }
                aria-expanded={profileMenuOpen}
                className="flex items-center gap-2.5 rounded-full border border-[#EAE2D8] bg-white py-1.5 pl-1.5 pr-3 transition hover:border-[#D94332]/40"
              >

                {/* Avatar */}
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "User"}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE5DF] text-sm font-bold text-[#B92F20]">
                    {initials}
                  </span>
                )}

                <span className="max-w-[110px] truncate text-sm font-semibold text-[#37322D]">
                  {user.name}
                </span>

                <ChevronDown
                  size={15}
                  className="text-[#817A71]"
                />

              </button>

              {/* Profile Dropdown */}
              {profileMenuOpen && (
                <div className="absolute right-0 top-14 z-50 w-60 overflow-hidden rounded-xl border border-[#EEE6DC] bg-white p-2 shadow-xl">

                  <div className="border-b border-[#F0EAE2] px-3 py-3">

                    <p className="truncate text-sm font-semibold text-[#282522]">
                      {user.name}
                    </p>

                    <p className="truncate text-xs text-[#888078]">
                      {user.email}
                    </p>

                    <span className="mt-2 inline-block rounded-full bg-[#FFF1EB] px-2.5 py-1 text-[10px] font-semibold capitalize text-[#B92F20]">
                      {user.role}
                    </span>

                  </div>

                  <Link
                    href={dashboardPath}
                    onClick={() => setProfileMenuOpen(false)}
                    className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#514A43] transition hover:bg-[#FFF5EE] hover:text-[#B92F20]"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <Link
                    href={profilePath}
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#514A43] transition hover:bg-[#FFF5EE] hover:text-[#B92F20]"
                  >
                    <Settings size={17} />
                    Profile Settings
                  </Link>

                  {logoutError && (
                    <p
                      role="alert"
                      className="px-3 py-2 text-xs text-red-600"
                    >
                      {logoutError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={logoutLoading}
                    className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={17} />
                    {logoutLoading ? "Signing out..." : "Sign Out"}
                  </button>

                </div>
              )}

            </div>

          ) : (
            <>
              <Link
                href="/sign-in"
                className="rounded-lg px-5 py-2.5 text-sm font-semibold text-[#49423B] transition hover:bg-[#F7F0E7]"
              >
                Sign In
              </Link>

              <Link
                href="/sign-up"
                className="rounded-lg bg-[#D94332] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B93225]"
              >
                Sign Up
              </Link>
            </>
          )}

        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() =>
            setMobileMenuOpen((previous) => !previous)
          }
          aria-label={
            mobileMenuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={mobileMenuOpen}
          className="rounded-lg p-2 text-[#282522] hover:bg-[#F7F0E7] md:hidden"
        >
          {mobileMenuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#F0E8DE] bg-white px-5 py-5 shadow-lg md:hidden">

          <nav className="flex flex-col gap-2">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#514A43] hover:bg-[#FFF5EE] hover:text-[#D94332]"
              >
                {link.name}
              </Link>
            ))}

            {!isPending && (
              user ? (
                <>
                  <div className="my-2 flex items-center gap-3 border-t border-[#F0EAE2] pt-4">

                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name || "User"}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE5DF] font-bold text-[#B92F20]">
                        {initials}
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>

                  </div>

                  <Link
                    href={dashboardPath}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium hover:bg-[#FFF5EE]"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <Link
                    href={profilePath}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium hover:bg-[#FFF5EE]"
                  >
                    <Settings size={17} />
                    Profile Settings
                  </Link>

                  {logoutError && (
                    <p className="px-3 text-xs text-red-600">
                      {logoutError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={logoutLoading}
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={17} />
                    {logoutLoading ? "Signing out..." : "Sign Out"}
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3 border-t border-[#F0EAE2] pt-4">

                  <Link
                    href="/sign-in"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg border border-[#DDD5CA] py-3 text-center text-sm font-semibold"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/sign-up"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg bg-[#D94332] py-3 text-center text-sm font-semibold text-white"
                  >
                    Sign Up
                  </Link>

                </div>
              )
            )}

          </nav>

        </div>
      )}

    </header>
  );
}
