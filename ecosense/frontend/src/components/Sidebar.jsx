import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart2, Map as MapIcon, TrendingUp, AlertTriangle, FileText } from 'lucide-react';

const navItems = [
  { path: '/overview', name: 'Overview', icon: LayoutDashboard },
  { path: '/visualizations', name: 'Visualizations', icon: BarChart2 },
  { path: '/map', name: 'Interactive Map', icon: MapIcon },
  { path: '/predictions', name: 'ML Predictions', icon: TrendingUp },
  { path: '/alerts', name: 'Alerts', icon: AlertTriangle },
  { path: '/reports', name: 'Reports', icon: FileText },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-card border-r border-gray-800 flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-xl font-bold tracking-wider text-emerald-400 flex items-center gap-2">
          <MapIcon className="w-6 h-6" /> EcoSense
        </h2>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-800 text-xs text-center text-gray-500">
        &copy; 2026 EcoSense System
      </div>
    </aside>
  );
}
