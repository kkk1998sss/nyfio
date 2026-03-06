import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,_#0f0f0f_0%,_#1a1a1a_50%,_#0d0d0d_100%)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,_rgba(120,80,40,0.15),transparent)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg_width=\'60\'_height=\'60\'_viewBox=\'0_0_60_60\'_xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg_fill=\'none\'_fill-rule=\'evenodd\'%3E%3Cg_fill=\'%23ffffff\'_fill-opacity=\'0.03\'%3E%3Cpath_d=\'M36_34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6_34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6_4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />
      <div className="container relative mx-auto px-4 py-20 sm:py-28 md:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-amber-400/90">
            Welcome to NYFIO
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Discover what
            <span className="block bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              moves you
            </span>
          </h1>
          <p className="mt-6 text-lg text-zinc-400 sm:text-xl">
            Curated products for everyone. No login required to browse — shop when you’re ready.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full bg-amber-500 px-8 py-4 text-sm font-semibold text-black shadow-lg shadow-amber-500/25 transition hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
            >
              Shop all products
            </Link>
            <Link
              href="/products#new"
              className="inline-flex items-center justify-center rounded-full border border-zinc-600 px-8 py-4 text-sm font-semibold text-white transition hover:border-zinc-500 hover:bg-white/5"
            >
              New arrivals
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
