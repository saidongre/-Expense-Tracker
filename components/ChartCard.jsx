'use client';

import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import './ChartCard.css';

Chart.register(...registerables);

export default function ChartCard({ transactions }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!chartRef.current || !transactions.length) return;

    const categoryData = {};
    transactions.forEach(t => {
      if (t.type === 'expense') {
        categoryData[t.category] = (categoryData[t.category] || 0) + t.amount;
      }
    });

    const labels = Object.keys(categoryData);
    const data = Object.values(categoryData);

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    chartInstance.current = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56',
            '#4BC0C0',
            '#9966FF',
            '#FF9F40'
          ],
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
          },
          title: {
            display: true,
            text: 'Expenses by Category'
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [transactions]);

  return (
    <div className="chart-card">
      <canvas ref={chartRef}></canvas>
    </div>
  );
}
