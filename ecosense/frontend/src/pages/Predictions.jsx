import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { BrainCircuit } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function Predictions() {
  const [cities] = useState(["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Kolkata", "Ahmedabad", "Pune"]);
  const [selectedCity, setSelectedCity] = useState('Delhi');
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchForecast = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:5000/api/predictions/${selectedCity}`);
        setForecast(res.data.predictions);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchForecast();
  }, [selectedCity]);

  const chartData = {
    labels: forecast.map(d => d.date),
    datasets: [
      {
        label: 'Predicted AQI',
        data: forecast.map(d => d.predicted_aqi),
        borderColor: 'rgb(245, 158, 11)',
        backgroundColor: 'rgba(245, 158, 11, 0.2)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const chartOptions = {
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
      <div className="flex justify-between items-center bg-card p-4 rounded-xl border border-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
        <div className="flex items-center gap-3">
          <BrainCircuit className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-xl font-bold">Spark MLlib Forecast</h2>
            <p className="text-sm text-gray-400">7-day AQI prediction using Linear Regression</p>
          </div>
        </div>
        <select 
          value={selectedCity} 
          onChange={(e) => setSelectedCity(e.target.value)}
          className="bg-background border border-gray-700 text-white text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5"
        >
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="bg-card p-6 rounded-2xl border border-gray-800 shadow-lg h-[500px]">
        {loading ? (
          <div className="flex items-center justify-center h-full text-gray-400">Loading ML predictions...</div>
        ) : (
          <Line data={chartData} options={chartOptions} />
        )}
      </div>
    </div>
  );
}
