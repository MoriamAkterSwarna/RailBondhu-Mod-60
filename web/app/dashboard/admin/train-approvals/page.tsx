"use client";

import { useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Search,
  Undo2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "pending" | "passed" | "rejected";

type Train = {
  id: string;
  name: string;
  number: string;
  added: string;
  operator: string;
  operatorDetail: string;
  route: string;
  seat: string;
  classes: string;
  status: Status;
};

const trains: Train[] = [
  {
    id: "parabat",
    name: "Parabat Express",
    number: "8710",
    added: "16 Nov 2026",
    operator: "Nurul Islam",
    operatorDetail: "Kolmogorov premises",
    route: "Dhaka → Sylhet",
    seat: "06:20 → 17:00",
    classes: "Shovan Chair 5250 + AC Seat 1575 + 30",
    status: "pending",
  },
  {
    id: "ekata",
    name: "Ekata Express",
    number: "8720",
    added: "15 Nov 2026",
    operator: "Kazi Lodhi",
    operatorDetail: "Kamalapur railway station",
    route: "Dhaka → Dinajpur",
    seat: "10:00 → 18:30",
    classes: "Shovan Chair 4500 + AC Seat 1275 + 40",
    status: "pending",
  },
  {
    id: "fifth-class",
    name: "5th Class Express",
    number: "8750",
    added: "10 Nov 2026",
    operator: "Nurul Islam",
    operatorDetail: "Kolmogorov premises",
    route: "Dhaka → Pabna",
    seat: "14:45 → 20:25",
    classes: "Shovan Chair 5250 + AC Seat 1575 + 30",
    status: "pending",
  },
  {
    id: "kapotaksha",
    name: "Kapotaksha Express",
    number: "8735",
    added: "08 Nov 2026",
    operator: "Md. Jahangir Alam",
    operatorDetail: "Kamalapur railway station",
    route: "Dhaka → Khulna",
    seat: "07:10 → 14:05",
    classes: "Shovan Chair 3600 + AC Seat 980 + 24",
    status: "passed",
  },
  {
    id: "tista",
    name: "Tista Express",
    number: "8741",
    added: "05 Nov 2026",
    operator: "Abdul Karim",
    operatorDetail: "Kolmogorov premises",
    route: "Dhaka → Rangpur",
    seat: "22:30 → 06:45",
    classes: "Shovan Chair 4100 + AC Seat 1120 + 32",
    status: "rejected",
  },
];

const tabs = [
  { value: "pending", label: "Pending", count: 12 },
  { value: "passed", label: "Passed", count: 8 },
  { value: "rejected", label: "Rejected", count: 1 },
  { value: "all", label: "All", count: 21 },
] as const;

type TabValue = (typeof tabs)[number]["value"];

const statusLabel: Record<Status, string> = {
  pending: "Pending review",
  passed: "Passed",
  rejected: "Rejected",
};

export default function TrainApprovalsPage() {
  const [tab, setTab] = useState<TabValue>("pending");
  const [query, setQuery] = useState("");
  const [overrides, setOverrides] = useState<Record<string, Status>>({});
  const [undoAction, setUndoAction] = useState<{
    id: string;
    previous: Status;
  } | null>(null);
  const [toast, setToast] = useState<{
    title: string;
    detail: string;
  } | null>({
    title: "5th Class Express unpublished",
    detail: "x new updates in passenger search",
  });

  const statusOf = (train: Train) => overrides[train.id] ?? train.status;

  const visibleTrains = trains.filter((train) => {
    const matchesTab = tab === "all" || statusOf(train) === tab;
    const matchesQuery = `${train.name} ${train.number}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchesTab && matchesQuery;
  });

  function handleApprove(train: Train) {
    setUndoAction({ id: train.id, previous: statusOf(train) });
    setOverrides((current) => ({ ...current, [train.id]: "passed" }));
    setToast({
      title: `${train.name} approved`,
      detail: "Passengers can now find this train in search",
    });
  }

  function handleUndo() {
    if (!undoAction) {
      setToast(null);
      return;
    }
    setOverrides((current) => ({
      ...current,
      [undoAction.id]: undoAction.previous,
    }));
    setUndoAction(null);
    setToast(null);
  }

  return (
    <div className="relative min-h-[70vh]">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Train approvals
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Published trains can be found here. Add new submissions or unpublish a
          live train.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Approval status"
          className="flex flex-wrap items-center gap-1"
        >
          {tabs.map((item) => (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={tab === item.value}
              onClick={() => setTab(item.value)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                tab === item.value
                  ? "bg-[#15653D]/10 text-[#15653D]"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {item.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                  tab === item.value
                    ? "bg-[#15653D] text-white"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {item.count}
              </span>
            </button>
          ))}
        </div>

        <label className="relative block w-full sm:w-64">
          <span className="sr-only">Search trains</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Train name or number"
            className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-[#15653D] focus:ring-2 focus:ring-[#15653D]/20"
          />
        </label>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                <th scope="col" className="w-[22%] px-5 py-3 font-medium">
                  Train
                </th>
                <th scope="col" className="w-[18%] px-4 py-3 font-medium">
                  Operator
                </th>
                <th scope="col" className="w-[20%] px-4 py-3 font-medium">
                  Route &amp; time
                </th>
                <th scope="col" className="w-[20%] px-4 py-3 font-medium">
                  Class
                </th>
                <th scope="col" className="w-[20%] px-5 py-3 font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visibleTrains.map((train) => (
                <tr key={train.id} className="align-top text-xs">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-foreground">{train.name}</p>
                    <p className="mt-0.5 text-muted-foreground">
                      #{train.number}, added {train.added}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-foreground">{train.operator}</p>
                    <p className="mt-0.5 text-muted-foreground">
                      {train.operatorDetail}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-foreground">{train.route}</p>
                    <p className="mt-0.5 text-muted-foreground">{train.seat}</p>
                  </td>
                  <td className="px-4 py-4 leading-relaxed text-muted-foreground">
                    {train.classes}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-medium",
                          statusOf(train) === "pending"
                            ? "bg-amber-50 text-amber-700"
                            : statusOf(train) === "passed"
                              ? "bg-[#15653D]/10 text-[#15653D]"
                              : "bg-destructive/10 text-destructive",
                        )}
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            statusOf(train) === "pending"
                              ? "bg-amber-500"
                              : statusOf(train) === "passed"
                                ? "bg-[#15653D]"
                                : "bg-destructive",
                          )}
                          aria-hidden
                        />
                        {statusLabel[statusOf(train)]}
                      </span>
                      <button
                        type="button"
                        className="rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                      >
                        Report
                      </button>
                      {statusOf(train) === "pending" && (
                        <button
                          type="button"
                          onClick={() => handleApprove(train)}
                          className="rounded-md bg-[#15653D] px-2 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#15653D]/90"
                        >
                          Approve
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {visibleTrains.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-sm text-muted-foreground"
                  >
                    No trains match the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
          <p className="text-xs text-muted-foreground">
            Showing {visibleTrains.length} of {visibleTrains.length}{" "}
            {tab === "all" ? "" : `${tab} `}
            trains
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground disabled:opacity-50"
            >
              <ChevronLeft className="size-3.5" aria-hidden />
              Previous
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground disabled:opacity-50"
            >
              Next
              <ChevronRight className="size-3.5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 w-[min(22rem,calc(100vw-3rem))] rounded-xl border border-[#15653D]/20 bg-[#E9F6EE] p-3 shadow-[0_18px_50px_-16px_rgba(0,0,0,0.25)]">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#15653D] text-white">
              <Check className="size-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#0E4A2B]">
                {toast.title}
              </p>
              <p className="mt-0.5 text-xs text-[#0E4A2B]/70">{toast.detail}</p>
              <button
                type="button"
                onClick={handleUndo}
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#15653D] hover:underline"
              >
                <Undo2 className="size-3.5" aria-hidden />
                Undo
              </button>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToast(null)}
              className="rounded-md p-1 text-[#0E4A2B]/60 transition-colors hover:bg-[#15653D]/10 hover:text-[#0E4A2B]"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <div className="mt-2 border-t border-[#15653D]/15 pt-2 text-center text-[10px] font-medium tracking-wide text-[#0E4A2B]/50">
            Quick Elim
          </div>
        </div>
      )}
    </div>
  );
}
