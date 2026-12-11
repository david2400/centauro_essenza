/** @format */

"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { ISalesReport } from "../models/dashboard.interface";

interface ITrendChartProps {
  data: ISalesReport[];
}

const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const formatValue = (value: number) => money.format(value);

/** Tope "redondo" del eje: 1, 2, 2,5 o 5 × 10ⁿ por encima del máximo, para que las líneas guía caigan en cifras limpias. */
function niceMax(value: number) {
  if (value <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 5, 10].find((factor) => factor * power >= value) ?? 10;
  return step * power;
}

const VIEW_W = 640;
const VIEW_H = 200;
const GUIDES = [0, 0.25, 0.5, 0.75, 1];

/**
 * Ingresos por periodo como línea con un relleno muy suave (una sola serie → un solo tono, sin leyenda).
 * SVG sin librerías. Al pasar el cursor se marca el punto y su valor; la tabla oculta ofrece la misma
 * información a lectores de pantalla.
 */
export const TrendChart = ({ data }: ITrendChartProps) => {
  const t = useTranslations("Dashboard");
  const locale = useLocale();
  const [active, setActive] = useState<number | null>(null);

  const { top, points, line, area } = useMemo(() => {
    const values = data.map((point) => point.total_revenue ?? 0);
    const max = niceMax(Math.max(...values, 0));
    const step = data.length > 1 ? VIEW_W / (data.length - 1) : 0;
    const coords = values.map((value, index) => ({
      x: data.length > 1 ? index * step : VIEW_W / 2,
      y: VIEW_H - (value / max) * VIEW_H,
    }));
    const path = coords.map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
    const last = coords[coords.length - 1];
    const first = coords[0];
    return {
      top: max,
      points: coords,
      line: path,
      area: first && last ? `${path} L${last.x.toFixed(1)},${VIEW_H} L${first.x.toFixed(1)},${VIEW_H} Z` : "",
    };
  }, [data]);

  const compact = new Intl.NumberFormat(locale === "en" ? "en-US" : "es-CO", {
    style: "currency",
    currency: "COP",
    notation: "compact",
    maximumFractionDigits: 1,
  });
  const dateLabel = (value?: string) => {
    if (!value) return "";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime())
      ? value
      : date.toLocaleDateString(locale === "en" ? "en-US" : "es-CO", { day: "numeric", month: "short" });
  };
  const ticks = data.length > 2 ? [0, Math.floor((data.length - 1) / 2), data.length - 1] : data.map((_, index) => index);
  const current = active === null ? null : data[active];
  const currentPoint = active === null ? null : points[active];

  return (
    <figure className='space-y-2'>
      <div className='flex gap-3' aria-hidden='true'>
        {/* Eje de valores (en HTML para que el texto no se deforme con el SVG). */}
        <div className='relative h-52 w-14 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground'>
          {GUIDES.map((guide) => (
            <span key={guide} className='absolute right-0 -translate-y-1/2' style={{ top: `${(1 - guide) * 100}%` }}>
              {compact.format(top * guide)}
            </span>
          ))}
        </div>
        <div className='relative h-52 flex-1' onMouseLeave={() => setActive(null)}>
          <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio='none' className='absolute inset-0 h-full w-full overflow-visible'>
            <defs>
              <linearGradient id='trend-fill' x1='0' x2='0' y1='0' y2='1'>
                <stop offset='0%' stopColor='hsl(var(--primary))' stopOpacity='0.14' />
                <stop offset='100%' stopColor='hsl(var(--primary))' stopOpacity='0' />
              </linearGradient>
            </defs>
            {GUIDES.map((guide) => (
              <line
                key={guide}
                x1='0'
                x2={VIEW_W}
                y1={VIEW_H - guide * VIEW_H}
                y2={VIEW_H - guide * VIEW_H}
                stroke='hsl(var(--border))'
                strokeDasharray={guide === 0 ? undefined : "3 4"}
                vectorEffect='non-scaling-stroke'
              />
            ))}
            {area ? <path d={area} fill='url(#trend-fill)' /> : null}
            {line ? (
              <path
                d={line}
                fill='none'
                stroke='hsl(var(--primary))'
                strokeWidth='2'
                strokeLinejoin='round'
                strokeLinecap='round'
                vectorEffect='non-scaling-stroke'
              />
            ) : null}
            {currentPoint ? (
              <line
                x1={currentPoint.x}
                x2={currentPoint.x}
                y1='0'
                y2={VIEW_H}
                stroke='hsl(var(--foreground) / 0.2)'
                vectorEffect='non-scaling-stroke'
              />
            ) : null}
          </svg>
          {/* Zonas para el cursor, una por punto. */}
          <div className='absolute inset-0 flex'>
            {data.map((point, index) => (
              <span
                key={`${point.date}-${index}`}
                className='h-full flex-1'
                onMouseEnter={() => setActive(index)}
              />
            ))}
          </div>
          {currentPoint && current ? (
            <>
              <span
                className='pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-primary shadow'
                style={{ left: `${(currentPoint.x / VIEW_W) * 100}%`, top: `${(currentPoint.y / VIEW_H) * 100}%` }}
              />
              <span
                className='pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+12px)] whitespace-nowrap rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-md'
                style={{
                  left: `${Math.min(Math.max((currentPoint.x / VIEW_W) * 100, 8), 92)}%`,
                  top: `${(currentPoint.y / VIEW_H) * 100}%`,
                }}>
                <span className='block font-semibold tabular-nums'>{formatValue(current.total_revenue ?? 0)}</span>
                <span className='block text-muted-foreground'>{dateLabel(current.date)}</span>
              </span>
            </>
          ) : null}
        </div>
      </div>
      <div className='relative ml-[4.25rem] h-4 text-[11px] text-muted-foreground' aria-hidden='true'>
        {ticks.map((index) => (
          <span
            key={index}
            className='absolute -translate-x-1/2 whitespace-nowrap first:translate-x-0 last:-translate-x-full'
            style={{ left: `${data.length > 1 ? (index / (data.length - 1)) * 100 : 50}%` }}>
            {dateLabel(data[index]?.date)}
          </span>
        ))}
      </div>
      <table className='sr-only'>
        <caption>{t("trendsTitle")}</caption>
        <thead>
          <tr>
            <th scope='col'>{t("period")}</th>
            <th scope='col'>{t("revenue")}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((point, index) => (
            <tr key={`${point.date}-row-${index}`}>
              <td>{point.date}</td>
              <td>{formatValue(point.total_revenue ?? 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
};
