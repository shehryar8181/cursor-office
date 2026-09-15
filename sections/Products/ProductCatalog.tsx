"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLenis } from "lenis/react";
import Container from "@/components/Container";
import { productCategories, products } from "@/data/products";
import type { ProductCategory } from "@/types/product";

function isCategory(value: string | null): value is ProductCategory {
  return (
    value === "mice" ||
    value === "keyboards" ||
    value === "printers" ||
    value === "usbs"
  );
}

export default function ProductCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lenis = useLenis();
  const [query, setQuery] = useState("");

  const activeCategory = searchParams.get("category");
  const category = isCategory(activeCategory) ? activeCategory : "all";

  const setCategory = (id: (typeof productCategories)[number]["id"]) => {
    if (id === category) return;

    const params = new URLSearchParams(searchParams.toString());
    if (id === "all") {
      params.delete("category");
    } else {
      params.set("category", id);
    }
    const next = params.toString();
    const href = next ? `${pathname}?${next}` : pathname;
    const scrollY = lenis?.scroll ?? window.scrollY;

    router.replace(href, { scroll: false });
    requestAnimationFrame(() => {
      window.scrollTo(0, scrollY);
      lenis?.scrollTo(scrollY, { immediate: true });
    });
  };

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        category === "all" || product.category === category;
      const matchesQuery =
        !needle ||
        product.name.toLowerCase().includes(needle) ||
        product.tagline.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <section className=" py-16 md:py-24">
      <Container>
        <p className="text-[14px] sm:text-[16px] font-medium text-(--gray)">
          ALL PRODUCTS
        </p>
        <h2 className="mt-3 text-[29px] sm:text-[50px] font-bold tracking-tight text-black leading-[100%]">
          The Cursor lineup.
        </h2>

        <div className="mt-10 grid gap-10 grid-cols-1 lg:grid-cols-[220px_1fr] lg:gap-14">
          <aside>
            <nav className="flex sm:gap-2 gap-0 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {productCategories.map((item) => {
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCategory(item.id)}
                    className={`whitespace-nowrap rounded-[10px] px-4 sm:px-5 py-2.5 text-left text-[14px] sm:text-[16px] transition-colors ${active
                        ? "bg-[#2B2B2E] font-medium text-white"
                        : "text-(--gray) hover:text-black"
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <div>
            <label className="sr-only" htmlFor="product-search">
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the lineup"
              className="w-full rounded-[7px] border border-[#2B2B2E] px-5 py-4 text-[14px] font-sans font-bold text-zinc-700 placeholder:text-(--gray) focus:outline-none"
            />

            {visible.length === 0 ? (
              <p className="mt-12 text-[16px] text-(--gray)">
                No products match that search.
              </p>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/product/${product.slug}`}
                    className="group"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-[20px] bg-black">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-4 text-[16px] font-medium text-black">
                      {product.name}
                    </p>
                    <p className="mt-1 text-[14px] text-(--gray)">
                      {product.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
