import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AlertTriangle, Clock } from 'lucide-react';

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/alerts');
        setAlerts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 10000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'maroon': return 'border-red-800 bg-red-900/20 text-red-400';
      case 'red': return 'border-red-500 bg-red-500/20 text-red-300';
      case 'orange': return 'border-orange-500 bg-orange-500/20 text-orange-300';
      case 'yellow': return 'border-yellow-500 bg-yellow-500/20 text-yellow-300';
      default: return 'border-gray-500 bg-gray-500/20 text-gray-300';
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-red-500/20 rounded-lg">
          <AlertTriangle className="w-6 h-6 text-red-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Real-time Alerts</h2>
          <p className="text-gray-400 text-sm">System-generated anomaly and threshold breach alerts</p>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="text-center text-gray-500 py-10">No active alerts. Air quality is within acceptable limits.</div>
        ) : (
          alerts.map((alert, idx) => (
            <div key={idx} className={`p-4 rounded-xl border flex gap-4 items-start ${getSeverityStyle(alert.severity)}`}>
              <AlertTriangle className="w-6 h-6 shrink-0 mt-1" />
              <div className="flex-1">
                <div className="flex justify-between">
                  <h3 className="font-bold text-lg">{alert.city} - {alert.type}</h3>
                  <span className="text-xs flex items-center gap-1 opacity-75">
                    <Clock className="w-3 h-3" /> {new Date(alert.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <p className="mt-1 opacity-90">{alert.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
