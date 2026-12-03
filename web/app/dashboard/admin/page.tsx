import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  ClipboardCheck,
  MessageSquareWarning,
  Ticket,
  Users,
} from "lucide-react";

const stats = [
  {
    label: "Total bookings",
    value: "2,847",
    hint: "+12.5% this month",
    icon: Ticket,
  },
  {
    label: "Train approvals",
    value: "4",
    hint: "Awaiting review",
    icon: ClipboardCheck,
  },
  {
    label: "Registered users",
    value: "18,462",
    hint: "+326 this week",
    icon: Users,
  },
  {
    label: "Open complaints",
    value: "12",
    hint: "3 marked urgent",
    icon: MessageSquareWarning,
  },
] as const;

const approvals = [
  { train: "Shovan Express", route: "Dhaka → Chattogram", submitted: "Today, 09:24" },
  { train: "Kapotaksha Express", route: "Dhaka → Khulna", submitted: "Today, 08:10" },
  { train: "Parjatak Express", route: "Dhaka → Cox's Bazar", submitted: "Yesterday, 17:45" },
  { train: "Tista Express", route: "Dhaka → Rangpur", submitted: "Yesterday, 15:02" },
] as const;

const quickActions = [
  {
    label: "Review train approvals",
    description: "4 pending requests",
    href: "/dashboard/admin/train-approvals",
    icon: ClipboardCheck,
  },
  {
    label: "Update schedule",
    description: "Manage departures",
    href: "/dashboard/admin/schedule",
    icon: CalendarDays,
  },
  {
    label: "View bookings",
    description: "37 new bookings",
    href: "/dashboard/admin/bookings",
    icon: Ticket,
  },
  {
    label: "Handle complaints",
    description: "12 open tickets",
    href: "/dashboard/admin/complaints",
    icon: MessageSquareWarning,
  },
] as const;

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here is what is happening across RailBondhu today.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#15653D]/10 text-[#15653D]">
                  <Icon className="size-4" aria-hidden />
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section
          aria-labelledby="approvals-heading"
          className="rounded-xl border border-border bg-card p-5 shadow-sm"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2
                id="approvals-heading"
                className="text-base font-semibold text-foreground"
              >
                Pending train approvals
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                4 requests are waiting for your review
              </p>
            </div>
            <Link
              href="/dashboard/admin/train-approvals"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#15653D] hover:underline"
            >
              View all
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          </div>

          <ul className="mt-4 divide-y divide-border">
            {approvals.map((approval) => (
              <li
                key={approval.train}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {approval.train}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {approval.route}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {approval.submitted}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="quick-actions-heading"
          className="rounded-xl border border-border bg-card p-5 shadow-sm"
        >
          <h2
            id="quick-actions-heading"
            className="text-base font-semibold text-foreground"
          >
            Quick actions
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Jump back into your most used tools
          </p>

          <ul className="mt-4 space-y-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <li key={action.label}>
                  <Link
                    href={action.href}
                    className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 transition-colors hover:bg-muted"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#15653D]/10 text-[#15653D]">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {action.label}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {action.description}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-muted-foreground"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
