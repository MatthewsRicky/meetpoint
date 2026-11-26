import Link from "next/link";
import Image from "next/image";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#f5f3ef] text-charcoal">
      <header className="border-b border-charcoal/10 bg-charcoal text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div>
            <Link href="/" className="text-xl font-black tracking-tight">
               <Image 
                      src={"/images/logo.jpg"}
                      alt="logo"
                      width={100}
                      height={100}
                      className="rounded-full my-3"
                      />
            </Link>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/50">
              Restaurant management
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="border border-orange/40 bg-orange/10 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-orange">
              Demo mode
            </span>
            <Link
              href="/"
              className="text-sm font-semibold text-white/70 transition hover:text-white"
            >
              View website →
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[240px_1fr]">
        <aside className="border-b border-charcoal/10 bg-white p-5 lg:min-h-[calc(100vh-77px)] lg:border-b-0 lg:border-r">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal/40">
            Workspace
          </p>

          <nav className="flex gap-2 overflow-x-auto lg:flex-col">
            <Link
              href="/admin"
              className="shrink-0 px-3 py-3 text-sm font-semibold transition hover:bg-orange/10 hover:text-orange"
            >
              Overview
            </Link>
            <Link
              href="/admin/menu"
              className="shrink-0 px-3 py-3 text-sm font-semibold transition hover:bg-orange/10 hover:text-orange"
            >
              Menu management
            </Link>
          </nav>

          <div className="mt-10 hidden border-t border-charcoal/10 pt-6 lg:block">
            <p className="px-3 text-xs leading-6 text-charcoal/45">
              Changes in this demo are saved in this browser only.
            </p>
          </div>
        </aside>

        <main className="min-w-0 p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
