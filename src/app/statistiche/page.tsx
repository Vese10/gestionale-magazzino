"use client";

import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { useMemo } from "react";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function StatistichePage() {
  const labels = useMemo(
    () => ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
    []
  );

  const venditeSettimana = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: "Pezzi venduti",
          data: [22, 30, 18, 26, 41, 55, 33],
          borderWidth: 2,
          tension: 0.3,
        },
      ],
    }),
    [labels]
  );

  const ricaviSettimana = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: "Ricavi (€)",
          data: [180, 240, 150, 210, 460, 520, 300],
        },
      ],
    }),
    [labels]
  );

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" as const } },
    scales: { y: { beginAtZero: true } },
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Statistiche di vendita</h1>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-4 h-72">
          <div className="font-medium mb-2">Pezzi venduti (sett.)</div>
          <div className="h-full">
            <Line data={venditeSettimana} options={commonOptions} />
          </div>
        </div>

        <div className="rounded-lg border p-4 h-72">
          <div className="font-medium mb-2">Ricavi (sett.)</div>
          <div className="h-full">
            <Bar data={ricaviSettimana} options={commonOptions} />
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500">
        (MVP) Grafici mock. In seguito: filtri, range date, KPI e confronto
        Woocommerce.
      </p>
    </div>
  );
}
