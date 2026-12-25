"use client";

import { useEffect, useState } from "react";
import Condensed from "@/components/shared/Condensed";

const DAYS = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];
const SLOT_HOURS = [9, 10, 11, 12, 13, 14, 15, 16];

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) => a.getTime() === b.getTime();

function formatTime(hour: number, h24: boolean) {
  if (h24) return `${String(hour).padStart(2, "0")}:00`;
  const suffix = hour >= 12 ? "pm" : "am";
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}:00 ${suffix}`;
}

function Arrow({ dir, dim }: { dir: "left" | "right"; dim?: boolean }) {
  return (
    <svg
      width="18"
      height="12"
      viewBox="0 0 18 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`${dim ? "opacity-20" : "opacity-60"} ${dir === "left" ? "-scale-x-100" : ""}`}
      aria-hidden
    >
      <path d="M0 6h16M11 1l5 5-5 5" />
    </svg>
  );
}

export default function Booking() {
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState({ y: 0, m: 0 });
  const [selected, setSelected] = useState<Date | null>(null);
  const [slot, setSlot] = useState<number | null>(2);
  const [h24, setH24] = useState(false);

  // "Today" depends on the visitor's clock, so it is read after mount to avoid
  // a server/client hydration mismatch.
  useEffect(() => {
    const t = startOfDay(new Date());
    /* eslint-disable react-hooks/set-state-in-effect */
    setToday(t);
    setView({ y: t.getFullYear(), m: t.getMonth() });
    setSelected(t);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const monthStart = new Date(view.y, view.m, 1);
  const offset = (monthStart.getDay() + 6) % 7;
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const rows = Math.ceil((offset + daysInMonth) / 7);
  const cells = today
    ? Array.from({ length: rows * 7 }, (_, i) => new Date(view.y, view.m, 1 - offset + i))
    : [];
  const atCurrentMonth = today
    ? view.y === today.getFullYear() && view.m === today.getMonth()
    : true;

  const shift = (d: number) => {
    const next = new Date(view.y, view.m + d, 1);
    setView({ y: next.getFullYear(), m: next.getMonth() });
  };

  return (
    <section id="book" className="w-full">
      <div className="mx-auto flex w-full max-w-site flex-col items-center gap-25 px-6 py-25 lg:px-gutter">
        <div className="flex w-full flex-col items-center gap-5">
          <p className="text-[18px] font-normal leading-5.25 text-foreground">
            <span className="text-accent">{"//"}</span> Let’s talk
          </p>
          <h2 className="flex w-full justify-center text-center text-section font-extrabold uppercase leading-none tracking-heading text-foreground">
            <Condensed scale={0.62} center>
              Turn Ideas Into Action
            </Condensed>
          </h2>
        </div>

        <div className="flex w-full flex-col justify-between gap-10 rounded-xl border border-white/15 bg-surface p-5 text-white xl:min-h-144.25 xl:flex-row xl:items-center xl:gap-4">
          {/* Left: meeting info */}
          <div className="flex w-full flex-col justify-between gap-12 xl:h-134.25 xl:w-50 xl:shrink-0">
            <div className="flex flex-col gap-4.25">
              <div className="flex flex-col gap-3.25">
                <span className="h-8 w-8 rounded-full bg-smoke" />
                <p className="text-xl leading-6">Bareera Ali</p>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-[28px] font-bold leading-8.25">Chat with Us</h3>
                <p className="text-lg font-medium leading-7">
                  Schedule a free into a call with us!
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-5.25">
              <div className="flex items-center gap-3 text-xl font-bold leading-7">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <circle cx="9" cy="9" r="8.25" />
                  <path d="M9 4.5V9l3 1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                30m
              </div>
              <div className="flex items-center gap-2.75 text-xl font-bold leading-7">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <circle cx="9" cy="9" r="8.25" />
                  <ellipse cx="9" cy="9" rx="3.4" ry="8.25" />
                  <path d="M1 6.5h16M1 11.5h16" />
                </svg>
                Europe/Germany
              </div>
            </div>
          </div>

          <div className="hidden h-131.25 w-px shrink-0 bg-white/15 xl:block" />

          {/* Middle: calendar */}
          <div className="flex w-full min-w-0 flex-col gap-10 xl:flex-1">
            <div className="flex items-center justify-between">
              <p className="text-[22px] font-bold leading-6.5">
                {monthStart.toLocaleDateString("en-US", { month: "long" })}{" "}
                <span className="text-white/60">{view.y || ""}</span>
              </p>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  aria-label="Previous month"
                  disabled={atCurrentMonth}
                  onClick={() => shift(-1)}
                  className="disabled:cursor-not-allowed"
                >
                  <Arrow dir="left" dim={atCurrentMonth} />
                </button>
                <button type="button" aria-label="Next month" onClick={() => shift(1)}>
                  <Arrow dir="right" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-5.25">
              <div className="grid grid-cols-7 gap-1 px-0">
                {DAYS.map((d) => (
                  <span
                    key={d}
                    className="text-center text-xs font-bold uppercase leading-4.75 sm:text-base"
                  >
                    {d}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 xl:min-h-107.75">
                {cells.map((date) => {
                  const inMonth = date.getMonth() === view.m;
                  const past = today ? date < today : false;
                  const isToday = today ? sameDay(date, today) : false;
                  const isSelected = selected ? sameDay(date, selected) : false;
                  const base =
                    "relative flex aspect-[82/83] w-full flex-col items-center justify-center rounded-xl text-base font-bold leading-4.75 transition-colors";
                  const tone = isSelected
                    ? "bg-white text-black"
                    : past
                      ? "text-white"
                      : `bg-white/15 hover:bg-white/25 ${inMonth ? "text-white" : "text-white/25"}`;
                  return (
                    <button
                      key={date.getTime()}
                      type="button"
                      disabled={past}
                      onClick={() => {
                        setSelected(date);
                        if (!inMonth) setView({ y: date.getFullYear(), m: date.getMonth() });
                      }}
                      className={`${base} ${tone} ${past ? "cursor-default" : ""}`}
                    >
                      {date.getDate()}
                      {isToday && !isSelected && (
                        <span className="absolute bottom-4 h-1.5 w-1.5 rounded-full bg-white" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="hidden h-131.25 w-px shrink-0 bg-white/15 xl:block" />

          {/* Right: time slots */}
          <div className="flex w-full flex-col justify-between gap-3 xl:h-134.25 xl:w-62.5 xl:shrink-0">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[22px] font-bold leading-6.5">
                {selected ? `${selected.toLocaleDateString("en-US", { weekday: "short" })} ` : ""}
                <span className="text-white/60">{selected ? selected.getDate() : ""}</span>
              </p>
              <div className="flex items-center gap-1 rounded-[10px] bg-white/20 p-1">
                {[false, true].map((is24) => (
                  <button
                    key={String(is24)}
                    type="button"
                    onClick={() => setH24(is24)}
                    className={`rounded-lg px-2 py-1.5 text-lg font-bold leading-5.25 ${
                      h24 === is24 ? "bg-black text-white" : "text-white/60"
                    }`}
                  >
                    {is24 ? "24h" : "12h"}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {SLOT_HOURS.map((hour, i) => (
                <button
                  key={hour}
                  type="button"
                  onClick={() => setSlot(i)}
                  className={`flex h-11.25 w-full items-center justify-center rounded-xl text-lg font-bold leading-5.25 transition-colors ${
                    slot === i
                      ? "bg-white text-black"
                      : "border border-white/15 bg-black text-white hover:border-white/40"
                  }`}
                >
                  {formatTime(hour, h24)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
