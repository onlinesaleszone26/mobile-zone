"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Package, MousePointerClick, Tags, Target } from 'lucide-react';

const clickData = [
  { name: 'Mon', clicks: 400 },
  { name: 'Tue', clicks: 300 },
  { name: 'Wed', clicks: 550 },
  { name: 'Thu', clicks: 200 },
  { name: 'Fri', clicks: 700 },
  { name: 'Sat', clicks: 650 },
  { name: 'Sun', clicks: 900 },
];

const StatCard = ({ title, value, icon: Icon, trend }: { title: string, value: string, icon: any, trend: string }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold mt-2">{value}</p>
      </div>
      <div className="p-3 bg-accent/10 rounded-full text-accent">
        <Icon className="w-6 h-6" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className="text-emerald-500 font-medium">{trend}</span>
      <span className="text-gray-400 ml-2">vs last week</span>
    </div>
  </div>
);

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Monitor your affiliate platform performance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Products" value="1,248" icon={Package} trend="+12.5%" />
        <StatCard title="Total Clicks" value="45.2K" icon={MousePointerClick} trend="+8.2%" />
        <StatCard title="Active Campaigns" value="34" icon={Target} trend="+2.4%" />
        <StatCard title="Categories" value="12" icon={Tags} trend="0%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Click Trends (This Week)</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={clickData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.2} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Line type="monotone" dataKey="clicks" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Top Performing Products</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-slate-900/50">
                <tr>
                  <th className="px-4 py-3 rounded-l-lg">Product</th>
                  <th className="px-4 py-3">Network</th>
                  <th className="px-4 py-3 rounded-r-lg text-right">Clicks</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b dark:border-gray-700 last:border-0">
                  <td className="px-4 py-4 font-medium">Samsung Galaxy S24 Ultra</td>
                  <td className="px-4 py-4"><span className="px-2 py-1 bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 rounded-full text-xs">Amazon</span></td>
                  <td className="px-4 py-4 text-right font-bold">1,432</td>
                </tr>
                <tr className="border-b dark:border-gray-700 last:border-0">
                  <td className="px-4 py-4 font-medium">iPhone 15 Pro Max</td>
                  <td className="px-4 py-4"><span className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs">eBay</span></td>
                  <td className="px-4 py-4 text-right font-bold">985</td>
                </tr>
                <tr className="last:border-0">
                  <td className="px-4 py-4 font-medium">MacBook Pro M3</td>
                  <td className="px-4 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs">CJ Affiliate</span></td>
                  <td className="px-4 py-4 text-right font-bold">843</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
