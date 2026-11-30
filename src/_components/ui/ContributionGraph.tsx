"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import type {
  ContributionCalendar,
  ContributionDay,
  ProjectsByDate,
} from "@/lib/github";

// Case vide neutre, puis rampe rosewood → prune → encre : chaque niveau reste distinct sur fond papier.
const LEVEL_CLASSES = [
  "bg-encre/[0.06]",
  "bg-rosewood/45",
  "bg-rosewood",
  "bg-prune",
  "bg-encre",
];

const DAY_LABELS = ["", "Lun", "", "Mer", "", "Ven", ""];

const monthFormatter = new Intl.DateTimeFormat("fr-FR", {
  month: "short",
  timeZone: "UTC",
});
const dayFormatter = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function countLabel(count: number) {
  return count === 0
    ? "Aucune contribution"
    : `${count} contribution${count > 1 ? "s" : ""}`;
}

function describe(day: ContributionDay) {
  return `${countLabel(day.count)} le ${dayFormatter.format(new Date(day.date))}`;
}

function monthLabels(weeks: ContributionDay[][]) {
  return weeks.map((week, i) => {
    const first = week[0];
    if (!first) return null;
    const month = new Date(first.date).getUTCMonth();
    const prev = weeks[i - 1]?.[0];
    if (prev && new Date(prev.date).getUTCMonth() === month) return null;
    // Pas de libellé sur la première colonne si le mois change aussitôt : il chevaucherait le suivant.
    const next = weeks[2]?.[0];
    if (i === 0 && next && new Date(next.date).getUTCMonth() !== month)
      return null;
    return monthFormatter.format(new Date(first.date)).replace(".", "");
  });
}

const KEY_STEPS: Record<string, number> = {
  ArrowUp: -1,
  ArrowDown: 1,
  ArrowLeft: -7,
  ArrowRight: 7,
};

interface Tooltip {
  day: ContributionDay;
  x: number;
  y: number;
}

interface ContributionGraphProps {
  calendar: ContributionCalendar;
  label?: string;
  projectsByDate?: ProjectsByDate;
}

export default function ContributionGraph({
  calendar,
  label = "Calendrier des contributions GitHub",
  projectsByDate,
}: ContributionGraphProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);
  const [selected, setSelected] = useState<ContributionDay | null>(null);
  const selectable = Boolean(projectsByDate);
  const days = calendar.weeks.flat();
  const [focusIndex, setFocusIndex] = useState(days.length - 1);
  const months = monthLabels(calendar.weeks);
  const firstWeekOffset = 7 - (calendar.weeks[0]?.length ?? 7);

  // Sur mobile, la grille défile : on l'ouvre sur les semaines les plus récentes.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  function show(day: ContributionDay, target: HTMLElement) {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const box = wrapper.getBoundingClientRect();
    const cell = target.getBoundingClientRect();
    setTooltip({
      day,
      x: Math.min(
        Math.max(cell.left - box.left + cell.width / 2, 120),
        box.width - 120,
      ),
      y: cell.top - box.top,
    });
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    let next: number | null = null;
    if (e.key in KEY_STEPS) next = focusIndex + KEY_STEPS[e.key];
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = days.length - 1;
    if (next === null) return;
    e.preventDefault();
    next = Math.min(Math.max(next, 0), days.length - 1);
    setFocusIndex(next);
    wrapperRef.current
      ?.querySelector<HTMLElement>(`[data-index="${next}"]`)
      ?.focus();
  }

  let index = 0;

  return (
    <div ref={wrapperRef} className="relative">
      <div
        ref={scrollRef}
        className="overflow-x-auto pt-1 pb-2 [scrollbar-width:thin]"
        onScroll={() => setTooltip(null)}
      >
        <div
          role="group"
          aria-label={`${label}. Utilisez les flèches pour naviguer entre les jours.`}
          className="grid min-w-[760px] grid-cols-[auto_1fr] gap-x-2 lg:min-w-0"
          onMouseLeave={() => setTooltip(null)}
          onKeyDown={handleKeyDown}
        >
          <div className="grid grid-rows-[1.25rem_repeat(7,minmax(0,1fr))] gap-0.75 w-7 text-xs leading-none text-encre/80">
            <span />
            {DAY_LABELS.map((dayLabel, i) => (
              <span key={i} className="relative min-h-0">
                <span className="absolute top-1/2 left-0 -translate-y-1/2">
                  {dayLabel}
                </span>
              </span>
            ))}
          </div>

          <div
            className="grid gap-0.75"
            style={{
              gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))`,
            }}
          >
            {calendar.weeks.map((week, w) => (
              <div
                key={week[0]?.date ?? w}
                className="grid grid-cols-[minmax(0,1fr)] grid-rows-[1.25rem_repeat(7,auto)] content-start gap-0.75"
              >
                <span className="overflow-visible whitespace-nowrap text-xs capitalize text-encre/80">
                  {months[w]}
                </span>
                {w === 0 &&
                  Array.from({ length: firstWeekOffset }, (_, i) => (
                    <span key={`pad-${i}`} className="aspect-square" />
                  ))}
                {week.map((day) => {
                  const i = index++;
                  const isActive = tooltip?.day.date === day.date;
                  const isSelected = selected?.date === day.date;
                  const canSelect = selectable && day.count > 0;
                  return (
                    <button
                      key={day.date}
                      type="button"
                      data-index={i}
                      tabIndex={i === focusIndex ? 0 : -1}
                      aria-label={describe(day)}
                      aria-pressed={canSelect ? isSelected : undefined}
                      onClick={() =>
                        canSelect &&
                        setSelected((current) =>
                          current?.date === day.date ? null : day,
                        )
                      }
                      onMouseEnter={(e) => show(day, e.currentTarget)}
                      onFocus={(e) => {
                        setFocusIndex(i);
                        show(day, e.currentTarget);
                      }}
                      onBlur={() => setTooltip(null)}
                      className={`aspect-square w-full rounded-[3px] outline-none transition-shadow duration-150 focus-visible:ring-2 focus-visible:ring-rosewood focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${canSelect ? "cursor-pointer" : "cursor-default"} ${LEVEL_CLASSES[day.level]} ${isSelected ? "ring-2 ring-rosewood ring-offset-2 ring-offset-paper" : isActive ? "ring-2 ring-encre ring-offset-1 ring-offset-paper" : ""}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {tooltip && (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-encre px-3 py-2 text-sm text-paper shadow-lg"
          style={{ left: tooltip.x, top: tooltip.y - 10 }}
        >
          <strong className="font-semibold">
            {countLabel(tooltip.day.count)}
          </strong>
          <span className="text-paper/85">
            {" "}
            le {dayFormatter.format(new Date(tooltip.day.date))}
          </span>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-4 text-sm text-encre/80 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 flex-1" aria-live="polite">
          {selected && (
            <DayDetails
              day={selected}
              projects={projectsByDate?.[selected.date] ?? []}
            />
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="mr-1">Moins</span>
          {LEVEL_CLASSES.map((cls) => (
            <span key={cls} className={`h-3.5 w-3.5 rounded-sm ${cls}`} />
          ))}
          <span className="ml-1">Plus</span>
        </div>
      </div>
    </div>
  );
}

interface DayDetailsProps {
  day: ContributionDay;
  projects: { name: string; url: string; count: number }[];
}

function DayDetails({ day, projects }: DayDetailsProps) {
  return (
    <p className="text-base">
      <strong className="inline-block text-encre first-letter:uppercase">
        {dayFormatter.format(new Date(day.date))}
      </strong>
      {"\u00a0: "}
      {countLabel(day.count).toLowerCase()}
      {projects.length > 0 && " sur "}
      {projects.map((project, i) => (
        <Fragment key={project.name}>
          {i > 0 && (i === projects.length - 1 ? " et " : ", ")}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-rosewood underline decoration-rosewood/40 underline-offset-4 transition-colors duration-300 hover:text-prune hover:decoration-prune"
          >
            {project.name}
          </a>
        </Fragment>
      ))}
    </p>
  );
}
