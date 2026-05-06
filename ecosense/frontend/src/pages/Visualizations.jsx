import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Visualizations() {
  const [trendData, setTrendData] = useState([]);
  const [overviewData, setOverviewData] = useState([]);
  const [selectedCity, setSelectedCity] = useState('Delhi');

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/pollution/trends?city=${selectedCity}&days=30`);
        setTrendData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTrends();
  }, [selectedCity]);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/pollution/overview`);
        setOverviewData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchOverview();
  }, []);

  const lineData = {
    labels: trendData.map(d => new Date(d.timestamp).toLocaleDateString()),
    datasets: [
      {
        label: 'AQI Trend',
        data: trendData.map(d => d.aqi),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: '#9CA3AF' } }
    },
    scales: {
      y: { grid: { color: '#374151' }, ticks: { color: '#9CA3AF' } },
      x: { grid: { display: false }, ticks: { color: '#9CA3AF', maxTicksLimit: 10 } }
    }
  };

  const barData = {
    labels: overviewData.map(d => d.city),
    datasets: [
      {
        label: 'PM2.5 Levels',
        data: overviewData.map(d => d.PM2_5),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderRadius: 4
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: '#9CA3AF' } }
    },
    scales: {
      y: { grid: { color: '#374151' }, ticks: { color: '#9CA3AF' } },
      x: { grid: { display: false }, ticks: { color: '#9CA3AF' } }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Data Visualizations</h2>
        <select 
          value={selectedCity} 
          onChange={(e) => setSelectedCity(e.target.value)}
          className="bg-card border border-gray-700 text-white text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5"
        >
          {overviewData.map(c => <option key={c.city} value={c.city}>{c.city}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
        <div className="bg-card p-6 rounded-2xl border border-gray-800 shadow-lg">
          <h3 className="text-lg font-semibold mb-4 text-gray-300">30-Day AQI Trend - {selectedCity}</h3>
          <div className="h-[300px]">
            {trendData.length > 0 ? <Line data={lineData} options={lineOptions} /> : <div className="text-gray-500 text-center mt-20">Loading...</div>}
          </div>
        </div>

        <div className="bg-card p-6 rounded-2xl border border-gray-800 shadow-lg">
          <h3 className="text-lg font-semibold mb-4 text-gray-300">City-wise PM2.5 Comparison</h3>
          <div className="h-[300px]">
            {overviewData.length > 0 ? <Bar data={barData} options={barOptions} /> : <div className="text-gray-500 text-center mt-20">Loading...</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
