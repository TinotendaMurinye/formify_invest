import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line } from
'recharts';
import {
  Cpu,
  Wifi,
  Battery,
  AlertTriangle,
  CheckCircle2,
  ServerCrash,
  Database } from
'lucide-react';
import { smes } from '../data/mockData';
export function HardwareSentinel() {
  // Aggregate POS Data
  const totalUptime =
  smes.reduce((acc, sme) => acc + sme.posData.uptime, 0) / smes.length;
  const errorDistribution = [
  {
    name: 'SYNC Errors',
    value: smes.reduce((acc, sme) => acc + sme.posData.syncErrors, 0)
  },
  {
    name: 'DATABASE Errors',
    value: smes.reduce((acc, sme) => acc + sme.posData.dbErrors, 0)
  },
  {
    name: 'HARDWARE Errors',
    value: smes.reduce((acc, sme) => acc + sme.posData.hardwareErrors, 0)
  }];

  const COLORS = ['#f59e0b', '#ef4444', '#8b5cf6'];
  const deviceHealthData = smes.map((sme) => ({
    name: sme.name,
    battery: sme.posData.batteryHealth,
    signal: sme.posData.signalStrength,
    uptime: sme.posData.uptime
  }));
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Hardware Sentinel
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Fleet-wide view of POS network health and connectivity.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg border border-emerald-200">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-sm font-medium">
            System Online: {totalUptime.toFixed(1)}% Uptime
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Error Distribution Donut */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            Error Distribution
          </h3>
          <p className="text-xs text-slate-500 mb-4">Last 30 days fleet-wide</p>
          <div className="h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={errorDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none">
                  
                  {errorDistribution.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]} />

                  )}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-slate-900">
                {errorDistribution.reduce((a, b) => a + b.value, 0)}
              </span>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                Total
              </span>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {errorDistribution.map((err, idx) =>
            <div
              key={idx}
              className="flex items-center justify-between text-sm">
              
                <div className="flex items-center gap-2">
                  <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: COLORS[idx]
                  }}>
                </div>
                  <span className="text-slate-600">{err.name}</span>
                </div>
                <span className="font-medium text-slate-900">{err.value}</span>
              </div>
            )}
          </div>
        </div>

        {/* Device Health Bar Chart */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Device Health Metrics
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={deviceHealthData}
                margin={{
                  top: 0,
                  right: 0,
                  left: -20,
                  bottom: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0" />
                
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  dy={10} />
                
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <Tooltip
                  cursor={{
                    fill: '#f8fafc'
                  }}
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0'
                  }} />
                
                <Bar
                  dataKey="battery"
                  name="Battery %"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                  barSize={16} />
                
                <Bar
                  dataKey="signal"
                  name="Signal %"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                  barSize={16} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Fleet Status Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-slate-900">
            Terminal Status Logs
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="px-6 py-4">Terminal / SME</th>
                <th className="px-6 py-4 text-center">Uptime</th>
                <th className="px-6 py-4 text-center">Battery</th>
                <th className="px-6 py-4 text-center">Signal</th>
                <th className="px-6 py-4">Recent Errors</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {smes.map((sme) => {
                const isCritical =
                sme.posData.uptime < 90 || sme.posData.batteryHealth < 50;
                return (
                  <tr
                    key={sme.id}
                    className="hover:bg-gray-50 transition-colors">
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${isCritical ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                          
                          <Cpu className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">
                            POS-{sme.id.split('-')[2]}
                          </div>
                          <div className="text-xs text-slate-500">
                            {sme.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`font-medium ${sme.posData.uptime < 90 ? 'text-red-600' : 'text-slate-900'}`}>
                        
                        {sme.posData.uptime}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Battery
                          className={`w-4 h-4 ${sme.posData.batteryHealth < 50 ? 'text-red-500' : 'text-emerald-500'}`} />
                        
                        <span className="text-sm text-slate-600">
                          {sme.posData.batteryHealth}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Wifi
                          className={`w-4 h-4 ${sme.posData.signalStrength < 50 ? 'text-amber-500' : 'text-blue-500'}`} />
                        
                        <span className="text-sm text-slate-600">
                          {sme.posData.signalStrength}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {sme.posData.syncErrors > 0 &&
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-50 text-amber-700 text-xs font-medium border border-amber-200">
                            <ServerCrash className="w-3 h-3" />{' '}
                            {sme.posData.syncErrors}
                          </span>
                        }
                        {sme.posData.dbErrors > 0 &&
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                            <Database className="w-3 h-3" />{' '}
                            {sme.posData.dbErrors}
                          </span>
                        }
                        {sme.posData.syncErrors === 0 &&
                        sme.posData.dbErrors === 0 &&
                        <span className="text-xs text-slate-400">None</span>
                        }
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {isCritical ?
                      <span className="inline-flex items-center gap-1 text-red-600 text-sm font-medium">
                          <AlertTriangle className="w-4 h-4" /> Needs Service
                        </span> :

                      <span className="inline-flex items-center gap-1 text-emerald-600 text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4" /> Healthy
                        </span>
                      }
                    </td>
                  </tr>);

              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}