"use client"

import Link from "next/link"
import { categories } from "@/lib/data"

export function CategoryBar() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-5 lg:px-6">
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/stores?category=${category.slug}`}
              className="flex flex-shrink-0 items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
            >
              <span className="text-base" role="img" aria-label={category.name}>{category.icon}</span>
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
