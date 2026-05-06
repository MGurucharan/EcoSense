import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';

// Map coordinates for major Indian cities
const CITY_COORDS = {
  'Delhi': [28.7041, 77.1025],
  'Mumbai': [19.0760, 72.8777],
  'Bangalore': [12.9716, 77.5946],
  'Chennai': [13.0827, 80.2707],
  'Hyderabad': [17.3850, 78.4867],
  'Kolkata': [22.5726, 88.3639],
  'Ahmedabad': [23.0225, 72.5714],
  'Pune': [18.5204, 73.8567]
};

const getAqiColor = (aqi) => {
  if (aqi <= 50) return '#10B981'; // Good
  if (aqi <= 100) return '#F59E0B'; // Moderate
  if (aqi <= 200) return '#EF4444'; // Unhealthy
  return '#991B1B'; // Hazardous
};

export default function InteractiveMap() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/pollution/overview');
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6 h-full flex flex-col">
      <h2 className="text-2xl font-bold">Interactive Pollution Map</h2>
      <div className="flex-1 bg-card rounded-2xl border border-gray-800 overflow-hidden shadow-lg min-h-[500px]">
        <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%', zIndex: 0 }}>
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          {data.map((cityData) => {
            const coords = CITY_COORDS[cityData.city];
            if (!coords) return null;
            return (
              <CircleMarker
                key={cityData.city}
                center={coords}
                radius={cityData.aqi / 10 + 5}
                pathOptions={{
                  fillColor: getAqiColor(cityData.aqi),
                  fillOpacity: 0.7,
                  color: getAqiColor(cityData.aqi),
                  weight: 2
                }}
              >
                <Popup className="custom-popup">
                  <div className="p-2 min-w-[150px]">
                    <h3 className="font-bold text-lg mb-2 text-white">{cityData.city}</h3>
                    <div className="space-y-1 text-sm text-gray-300">
                      <p><strong>AQI:</strong> <span style={{ color: getAqiColor(cityData.aqi) }}>{cityData.aqi.toFixed(1)}</span></p>
                      <p><strong>PM2.5:</strong> {cityData.PM2_5.toFixed(1)}</p>
                      <p><strong>PM10:</strong> {cityData.PM10.toFixed(1)}</p>
                      <p><strong>Temperature:</strong> {cityData.temperature.toFixed(1)}°C</p>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
