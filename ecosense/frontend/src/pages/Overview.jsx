import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Wind, Activity, Droplet } from 'lucide-react';

const AQI_COLORS = {
  Good: 'bg-emerald-500',
  Moderate: 'bg-yellow-500',
  Unhealthy: 'bg-orange-500',
  Hazardous: 'bg-red-500'
};

const getAqiStatus = (aqi) => {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 200) return 'Unhealthy';
  return 'Hazardous';
};

export default function Overview() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/pollution/overview');
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="text-center p-10 text-gray-400">Loading live data...</div>;

  return (
    <div className="space-y-6">
      {/* Live Ticker */}
      <div className="bg-primary/10 border border-primary/20 p-3 rounded-lg overflow-hidden flex items-center gap-4">
        <div className="font-bold text-primary whitespace-nowrap"><Activity className="inline w-4 h-4 mr-1"/> LIVE:</div>
        <div className="marquee overflow-hidden whitespace-nowrap text-sm">
          <div className="animate-[marquee_20s_linear_infinite] inline-block">
            {data.map(d => `${d.city} AQI: ${d.aqi.toFixed(1)}`).join('  |  ')}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((cityData) => {
          const status = getAqiStatus(cityData.aqi);
          return (
            <div key={cityData.city} className="bg-card p-6 rounded-2xl border border-gray-800 shadow-lg relative overflow-hidden group hover:border-gray-600 transition-colors">
              <div className={`absolute top-0 left-0 w-full h-1 ${AQI_COLORS[status]}`}></div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{cityData.city}</h3>
                <span className={`text-xs px-2 py-1 rounded-full font-semibold ${AQI_COLORS[status]} text-white/90`}>
                  {status}
                </span>
              </div>
              
              <div className="flex items-end gap-2 mb-4">
                <span className="text-4xl font-bold">{cityData.aqi.toFixed(0)}</span>
                <span className="text-gray-400 text-sm mb-1">AQI</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <Wind className="w-4 h-4 text-blue-400" />
                  PM2.5: {cityData.PM2_5.toFixed(1)}
                </div>
                <div className="flex items-center gap-1">
                  <Droplet className="w-4 h-4 text-blue-400" />
                  Hum: {cityData.humidity.toFixed(0)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
