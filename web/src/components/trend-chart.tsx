'use client';
import { Line } from 'react-chartjs-2';
import {
  Chart,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip
} from 'chart.js';

Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip);

export function TrendChart({ data }: { data: number[] }) {
  return (
    <Line
      data={{
        labels: ['1', '2', '3', '4', '5', '6', '7'],
        datasets: [
          {
            label: 'Trend',
            data,
            borderColor: '#4F46E5',
            backgroundColor: 'rgba(79,70,229,0.2)'
          }
        ]
      }}
      options={{ responsive: true, maintainAspectRatio: false }}
      className="h-40"
    />
  );
}
