import type { ReactNode } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";

export type DashboardPage = "overview" | "tasks" | "upcoming";

interface NavigationLinkProps {
  label: string;
  href: string;
  active?: boolean;
  children: ReactNode;
}

function NavigationLink({
  label,
  href,
  active = false,
  children,
}: NavigationLinkProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
        active
          ? "bg-violet-50 text-violet-700"
          : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
      }`}
    >
      {children}
      {label}
    </Link>
  );
}

export function DashboardSidebar({
  activePage,
}: {
  activePage: DashboardPage;
}) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-200/80 bg-white px-5 py-6 lg:flex">
        <Link href="/" className="mb-10 flex items-center gap-3 px-1">
          <BrandMark />
          <span className="text-[15px] font-semibold tracking-tight text-slate-900">
            taskwise
          </span>
        </Link>

        <nav aria-label="Main navigation" className="space-y-1">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Workspace
          </p>
          <NavigationLink label="Overview" href="/" active={activePage === "overview"}>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-[18px]">
              <rect x="3" y="3" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
              <rect x="11.5" y="3" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
              <rect x="3" y="11.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
              <rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </NavigationLink>
          <NavigationLink label="My tasks" href="/tasks" active={activePage === "tasks"}>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-[18px]">
              <path
                d="M6.5 5h10M6.5 10h10M6.5 15h10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="3.5" cy="5" r=".75" fill="currentColor" />
              <circle cx="3.5" cy="10" r=".75" fill="currentColor" />
              <circle cx="3.5" cy="15" r=".75" fill="currentColor" />
            </svg>
          </NavigationLink>
          <NavigationLink label="Upcoming" href="/upcoming" active={activePage === "upcoming"}>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-[18px]">
              <rect
                x="3"
                y="4.5"
                width="14"
                height="12.5"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M6.5 3v3M13.5 3v3M3.5 8h13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </NavigationLink>
        </nav>

        <div className="mt-auto rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
          <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-5">
              <path
                d="m10 2 1.7 5.3L17 9l-5.3 1.7L10 16l-1.7-5.3L3 9l5.3-1.7L10 2Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="m16 13 .8 2.2L19 16l-2.2.8L16 19l-.8-2.2L13 16l2.2-.8L16 13Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <p className="text-sm font-semibold text-slate-800">Big task ahead?</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            AI task planning is coming soon.
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
          <span className="flex size-9 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-600">
            SR
          </span>
          <div>
            <p className="text-sm font-medium text-slate-800">Your workspace</p>
            <p className="text-xs text-slate-400">Authenticated account</p>
          </div>
        </div>
      </aside>
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-slate-200 bg-white px-2 py-2 lg:hidden"
      >
        {([
          ["Overview", "/", "overview"],
          ["My tasks", "/tasks", "tasks"],
          ["Upcoming", "/upcoming", "upcoming"],
        ] as const).map(([label, href, page]) => (
          <Link
            key={page}
            href={href}
            aria-current={activePage === page ? "page" : undefined}
            className={`rounded-lg px-3 py-2 text-xs font-medium ${
              activePage === page
                ? "bg-violet-50 text-violet-700"
                : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
