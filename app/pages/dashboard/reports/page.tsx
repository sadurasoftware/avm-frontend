'use client';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  LineController,
  BarController,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';
import revenueData from '@/app/lib/revenueData.json';
import { useMemo, useState } from 'react';
import dayjs from 'dayjs';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  LineController,
  BarController,
  Title,
  Tooltip,
  Legend
);
import { loginInfoStore } from '@/app/store/loginUserStore';

const filterOptions = [
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last Month', value: '1m' },
  { label: 'Last 3 Months', value: '3m' },
  { label: 'Last Year', value: '1y' },
];

export default function Reports() {
  const token = loginInfoStore((state) => state.token);
  console.log('loginInfo', token);
  const [filter, setFilter] = useState('7d');
  let revenue = 0;
  const filteredData = useMemo(() => {
    const today = dayjs();
    let fromDate = today;
    console.log('filter', filter);

    switch (filter) {
      case '7d':
        fromDate = today.subtract(7, 'day');
        break;
      case '1m':
        fromDate = today.subtract(1, 'month');
        break;
      case '3m':
        fromDate = today.subtract(3, 'month');
        break;
      case '1y':
        fromDate = today.subtract(1, 'year');
        break;
    }

    return revenueData.filter((d) => dayjs(d.date).isAfter(fromDate));
  }, [filter]);

  const data = {
    labels: filteredData.map((d) => d.label),
    datasets: [
      {
        type: 'bar' as const,
        label: 'Number of Orders',
        data: filteredData.map((d) => Number(d.orders)),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        yAxisID: 'y1',
      },
      {
        type: 'line' as const,
        label: 'Revenue (₹)',
        data: filteredData.map((d) => {
          revenue += Number(d.revenue);
          return Number(d.revenue);
        }),
        borderColor: 'rgba(255, 99, 132, 0.8)',
        backgroundColor: 'rgba(255, 159, 64, 0.3)',
        yAxisID: 'y2',
        tension: 0.4,
        pointBackgroundColor: 'rgba(255, 99, 132, 1)',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
      title: {
        display: true,
        text: 'Orders Overview',
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Date',
        },
      },
      y1: {
        type: 'linear' as const,
        position: 'left' as const,
        beginAtZero: true,
        title: {
          display: true,
          text: 'Orders',
        },
      },
      y2: {
        type: 'linear' as const,
        position: 'right' as const,
        beginAtZero: true,
        title: {
          display: true,
          text: 'Revenue (₹)',
        },
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  return (
    <>
      <div>
        <div className="p-6">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-500">
              Welcome to your admin panel. Here’s a quick overview of your
              store’s stats.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {/* <div className="bg-white p-4 rounded shadow text-center">
              <h2 className="text-4xl font-semibold text-indigo-600">5</h2>
              <p className="text-gray-600 mt-1 text-lg">Categories</p>
            </div>
            <div className="bg-white p-4 rounded shadow text-center">
              <h2 className="text-4xl font-semibold text-green-600">40</h2>
              <p className="text-gray-600 mt-1 text-lg">Products</p>
            </div> */}
            <div className="bg-white p-4 rounded shadow text-left h-[200px] flex flex-col justify-between">
              <h1 className="text-blue-800 text-lg font-semibold">
                Total Revenue
              </h1>
              <span className="text-3xl font-bold text-gray-800 mt-3">
                ₹{revenue}
              </span>
            </div>
            <div className="bg-white p-4 rounded shadow text-center">
              <h2 className="text-4xl font-semibold text-yellow-600">20</h2>
              <p className="text-gray-600 mt-1 text-lg">Orders</p>
            </div>
          </div>

          <div className="mb-4 flex justify-end">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border px-3 py-1 rounded"
            >
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1  gap-4">
            <div className="md:col-span-2 bg-white p-4 rounded shadow ">
              <Chart data={data} options={options} type="bar" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
