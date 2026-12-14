
"use client";

import { useEffect, useState } from "react";

import {
  Search,
  MapPin,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
  RefreshCcw,
} from "lucide-react";

import { pizzaCategories } from "@/data/home-data";

import MenuCard from "./menu-card";
import MenuSkeleton from "./menu-skeleton";
import MenuEmptyState from "./menu-empty-state";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL;

const initialPagination = {
  currentPage: 1,
  limit: 9,
  totalItems: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

export default function BrowseMenuClient() {
  const [items, setItems] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("newest");

  const [debouncedSearch, setDebouncedSearch] =
    useState("");

  const [debouncedLocation, setDebouncedLocation] =
    useState("");

  const [page, setPage] = useState(1);

  const [pagination, setPagination] =
    useState(initialPagination);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [queryReady, setQueryReady] = useState(false);

  // Read initial category from URL
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const params = new URLSearchParams(
        window.location.search
      );

      const initialCategory = params.get("category");

      const isValidCategory = pizzaCategories.some(
        (item) => item.id === initialCategory
      );

      if (isValidCategory) {
        setCategory(initialCategory);
      }

      setQueryReady(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  // Debounce search input
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  // Debounce location input
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedLocation(location.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [location]);

  // Fetch menu items
  useEffect(() => {
    if (!queryReady) return;

    const controller = new AbortController();

    const fetchMenuItems = async () => {
      setLoading(true);
      setError("");

      try {
        if (!API_BASE_URL) {
          throw new Error(
            "API base URL is not configured."
          );
        }

        const params = new URLSearchParams({
          page: String(page),
          limit: "9",
          sort,
        });

        if (debouncedSearch) {
          params.set("search", debouncedSearch);
        }

        if (category) {
          params.set("category", category);
        }

        if (debouncedLocation) {
          params.set("location", debouncedLocation);
        }

        const response = await fetch(
          `${API_BASE_URL}/api/v1/menu-items?${params.toString()}`,
          {
            method: "GET",
            signal: controller.signal,
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load menu items."
          );
        }

        setItems(
          Array.isArray(result.data) ? result.data : []
        );

        setPagination(
          result.pagination || initialPagination
        );

      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        console.error("Menu API error:", error);

        setItems([]);
        setPagination(initialPagination);

        setError(
          error.message || "Something went wrong."
        );

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMenuItems();

    return () => {
      controller.abort();
    };

  }, [
    queryReady,
    debouncedSearch,
    category,
    debouncedLocation,
    sort,
    page,
    retryCount,
  ]);

  // Change search
  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  // Change location
  const handleLocationChange = (event) => {
    setLocation(event.target.value);
    setPage(1);
  };

  // Change category
  const handleCategoryChange = (value) => {
    setCategory(value);
    setPage(1);
  };

  // Change sorting
  const handleSortChange = (event) => {
    setSort(event.target.value);
    setPage(1);
  };

  // Reset filters
  const handleReset = () => {
    setSearch("");
    setCategory("");
    setLocation("");
    setSort("newest");
    setPage(1);
  };

  const hasActiveFilters =
    Boolean(search || category || location) ||
    sort !== "newest";

  const startItem =
    pagination.totalItems === 0
      ? 0
      : (page - 1) * pagination.limit + 1;

  const endItem = Math.min(
    page * pagination.limit,
    pagination.totalItems
  );

  return (
    <div className="min-h-screen bg-[#FFF8EE]">

      {/* Page Hero */}
      <section className="border-b border-[#EEE6DC] bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D94332]">
              Explore Our Collection
            </span>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#282522] sm:text-4xl lg:text-5xl">
              Explore Our Pizza Menu
            </h1>

            <p className="mt-4 text-sm leading-7 text-[#817A71] sm:text-base">
              Discover delicious pizzas from your favorite
              local restaurants. Find your perfect flavor
              and explore something new today.
            </p>

          </div>

        </div>

      </section>

      {/* Main Content */}
      <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">

        <div className="mx-auto max-w-7xl">

          {/* Search & Filters */}
          <div className="rounded-2xl border border-[#EEE6DC] bg-white p-5 shadow-sm sm:p-6">

            <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr_auto]">

              {/* Search */}
              <div>

                <label
                  htmlFor="menu-search"
                  className="mb-2 block text-xs font-semibold text-[#514A43]"
                >
                  Search Menu
                </label>

                <div className="relative">

                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999188]"
                  />

                  <input
                    id="menu-search"
                    type="search"
                    value={search}
                    onChange={handleSearchChange}
                    placeholder="Search pizza by name..."
                    className="h-12 w-full rounded-lg border border-[#E6DED4] bg-white pl-11 pr-10 text-sm outline-none transition placeholder:text-[#A7A098] focus:border-[#D94332] focus:ring-2 focus:ring-[#D94332]/10"
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setPage(1);
                      }}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999188] hover:text-[#D94332]"
                    >
                      <X size={17} />
                    </button>
                  )}

                </div>

              </div>

              {/* Location */}
              <div>

                <label
                  htmlFor="menu-location"
                  className="mb-2 block text-xs font-semibold text-[#514A43]"
                >
                  Location
                </label>

                <div className="relative">

                  <MapPin
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#999188]"
                  />

                  <input
                    id="menu-location"
                    type="text"
                    value={location}
                    onChange={handleLocationChange}
                    placeholder="Enter city or area"
                    className="h-12 w-full rounded-lg border border-[#E6DED4] bg-white pl-10 pr-3 text-sm outline-none transition placeholder:text-[#A7A098] focus:border-[#D94332] focus:ring-2 focus:ring-[#D94332]/10"
                  />

                </div>

              </div>

              {/* Category */}
              <div>

                <label
                  htmlFor="menu-category"
                  className="mb-2 block text-xs font-semibold text-[#514A43]"
                >
                  Category
                </label>

                <select
                  id="menu-category"
                  value={category}
                  onChange={(event) =>
                    handleCategoryChange(event.target.value)
                  }
                  className="h-12 w-full rounded-lg border border-[#E6DED4] bg-white px-3 text-sm text-[#514A43] outline-none transition focus:border-[#D94332] focus:ring-2 focus:ring-[#D94332]/10"
                >

                  <option value="">
                    All Categories
                  </option>

                  {pizzaCategories.map((item) => (
                    <option
                      key={item.id}
                      value={item.id}
                    >
                      {item.name}
                    </option>
                  ))}

                </select>

              </div>

              {/* Clear Filters */}
              <div className="flex items-end">

                <button
                  type="button"
                  onClick={handleReset}
                  disabled={!hasActiveFilters}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#E6DED4] px-5 text-sm font-semibold text-[#625D56] transition hover:border-[#D94332] hover:text-[#D94332] disabled:cursor-not-allowed disabled:opacity-40 lg:w-auto"
                >

                  <RefreshCcw size={16} />

                  Clear

                </button>

              </div>

            </div>

            {/* Popular Categories */}
            <div className="mt-6 border-t border-[#F0EAE2] pt-5">

              <div className="mb-3 flex items-center gap-2">

                <SlidersHorizontal
                  size={15}
                  className="text-[#D94332]"
                />

                <span className="text-xs font-bold text-[#514A43]">
                  Popular Categories
                </span>

              </div>

              <div className="flex flex-wrap gap-2">

                <button
                  type="button"
                  onClick={() => handleCategoryChange("")}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    !category
                      ? "bg-[#D94332] text-white"
                      : "bg-[#F7F2EB] text-[#625D56] hover:bg-[#FCE5DF] hover:text-[#B93225]"
                  }`}
                >
                  All Pizzas
                </button>

                {pizzaCategories.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      handleCategoryChange(item.id)
                    }
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      category === item.id
                        ? "bg-[#D94332] text-white"
                        : "bg-[#F7F2EB] text-[#625D56] hover:bg-[#FCE5DF] hover:text-[#B93225]"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}

              </div>

            </div>

          </div>

          {/* Result Heading */}
          <div className="mb-7 mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>

              <h2 className="text-xl font-bold text-[#282522] sm:text-2xl">
                {category
                  ? pizzaCategories.find(
                      (item) => item.id === category
                    )?.name || "Pizza Menu"
                  : "All Delicious Pizzas"}
              </h2>

              <p className="mt-1 text-sm text-[#817A71]">
                {!loading && !error
                  ? `${pagination.totalItems} menu items available`
                  : "Discover your favorite pizzas"}
              </p>

            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">

              <label
                htmlFor="sort-menu"
                className="shrink-0 text-xs font-semibold text-[#625D56]"
              >
                Sort By:
              </label>

              <select
                id="sort-menu"
                value={sort}
                onChange={handleSortChange}
                className="h-11 min-w-[180px] rounded-lg border border-[#E6DED4] bg-white px-3 text-xs font-medium text-[#514A43] outline-none focus:border-[#D94332]"
              >

                <option value="newest">
                  Newest First
                </option>

                <option value="price-asc">
                  Price: Low to High
                </option>

                <option value="price-desc">
                  Price: High to Low
                </option>

                <option value="oldest">
                  Oldest First
                </option>

              </select>

            </div>

          </div>

          {/* Error State */}
          {error && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center"
            >

              <h3 className="text-lg font-bold text-red-700">
                Unable to Load Menu
              </h3>

              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>

              <button
                type="button"
                onClick={() =>
                  setRetryCount((value) => value + 1)
                }
                className="mt-5 rounded-lg bg-[#D94332] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B93225]"
              >
                Try Again
              </button>

            </div>
          )}

          {/* Loading State */}
          {!error && loading && (
            <MenuSkeleton count={9} />
          )}

          {/* Menu Items */}
          {!error && !loading && items.length > 0 && (
            <>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {items.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                  />
                ))}

              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#EEE6DC] pt-7 sm:flex-row">

                  <p className="text-xs text-[#817A71]">
                    Showing{" "}
                    <strong className="text-[#282522]">
                      {startItem}-{endItem}
                    </strong>{" "}
                    of{" "}
                    <strong className="text-[#282522]">
                      {pagination.totalItems}
                    </strong>{" "}
                    items
                  </p>

                  <div className="flex items-center gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        setPage((previous) => previous - 1)
                      }
                      disabled={!pagination.hasPreviousPage}
                      className="flex h-10 items-center gap-2 rounded-lg border border-[#E6DED4] px-4 text-xs font-semibold text-[#514A43] transition hover:border-[#D94332] hover:text-[#D94332] disabled:cursor-not-allowed disabled:opacity-40"
                    >

                      <ChevronLeft size={16} />

                      Previous

                    </button>

                    <span className="flex h-10 min-w-10 items-center justify-center rounded-lg bg-[#D94332] px-3 text-sm font-bold text-white">
                      {pagination.currentPage}
                    </span>

                    <span className="text-xs text-[#817A71]">
                      of {pagination.totalPages}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setPage((previous) => previous + 1)
                      }
                      disabled={!pagination.hasNextPage}
                      className="flex h-10 items-center gap-2 rounded-lg border border-[#E6DED4] px-4 text-xs font-semibold text-[#514A43] transition hover:border-[#D94332] hover:text-[#D94332] disabled:cursor-not-allowed disabled:opacity-40"
                    >

                      Next

                      <ChevronRight size={16} />

                    </button>

                  </div>

                </div>
              )}

              {/* Single Page Count */}
              {pagination.totalPages <= 1 && (
                <p className="mt-8 text-center text-xs text-[#817A71]">
                  Showing {pagination.totalItems} menu items
                </p>
              )}

            </>
          )}

          {/* Empty State */}
          {!error && !loading && items.length === 0 && (
            <MenuEmptyState
              onReset={handleReset}
            />
          )}

        </div>

      </section>

    </div>
  );
}
