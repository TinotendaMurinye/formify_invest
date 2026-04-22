import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell } from
'recharts';
import {
  User,
  MapPin,
  Calendar,
  Briefcase,
  CreditCard,
  Wallet,
  AlertCircle,
  ChevronLeft,
  Terminal,
  Activity,
  CheckCircle2 } from
'lucide-react';
import { smes, formatCurrency, monthlyTrendData } from '../data/mockData';
export function Client360() {
  const { id } = useParams<{
    id: string;
  }>();
  // Find the specific SME or default to the first one if not found (for demo purposes)
  const client = smes.find((s) => s.id === id) || smes[2]; // Default to Moyo Hardware
  // Mock historical data specific to this client
  const clientHistory = monthlyTrendData.map((data) => ({
    month: data.month,
    smileCash: Math.floor(
      data.digital * (
      client.digitalVolume / 20000) * (
      0.8 + Math.random() * 0.4)
    ),
    zwv: Math.floor(
      data.cash * (client.cashVolume / 15000) * (0.8 + Math.random() * 0.4)
    )
  }));
  const paymentSplit = [
  {
    name: 'SMILE_CASH_USD',
    value: client.digitalVolume
  },
  {
    name: 'ZWV (Cash)',
    value: client.cashVolume
  }];

  const COLORS = ['#10b981', '#94a3b8'];
  return (
    <div className="space-y-6">
      {/* Header & Navigation */}
      <div className="flex items-center gap-4">
        <Link
          to="/registry"
          className="p-2 bg-white border border-gray-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-gray-50 transition-colors">
          
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Client 360: {client.name}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            ID: {client.id} • Joined{' '}
            {new Date(client.joinDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-emerald-600 to-emerald-400"></div>
          <div className="px-6 pb-6 relative">
            <div className="w-20 h-20 bg-white rounded-xl border-4 border-white shadow-md flex items-center justify-center absolute -top-10 text-3xl font-bold text-emerald-700 bg-emerald-50">
              {client.name.substring(0, 2).toUpperCase()}
            </div>
            <div className="mt-12">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {client.name}
                  </h2>
                  <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                    <Briefcase className="w-4 h-4" /> {client.sector}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium border ${client.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : client.status === 'Warning' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                  
                  {client.status}
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-700">{client.location}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-700">
                    Active since {client.joinDate}
                  </span>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-xs text-slate-500 mb-1">
                    Bit-Wise Credit Score
                  </p>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-slate-900">
                      {client.creditScore}
                    </span>
                    <span className="text-sm text-slate-500 mb-1">/ 100</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${client.creditScore >= 70 ? 'bg-emerald-500' : client.creditScore >= 60 ? 'bg-blue-500' : 'bg-amber-500'}`}
                      style={{
                        width: `${client.creditScore}%`
                      }}>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sales History Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Sales History
              </h3>
              <p className="text-sm text-slate-500">
                SMILE_CASH_USD vs ZWV (Last 6 Months)
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Current Monthly</p>
              <p className="text-xl font-bold text-slate-900">
                {formatCurrency(client.monthlyRevenue)}
              </p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={clientHistory}
                margin={{
                  top: 5,
                  right: 5,
                  left: -20,
                  bottom: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0" />
                
                <XAxis
                  dataKey="month"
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
                  }}
                  tickFormatter={(val) => `$${val / 1000}k`} />
                
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0'
                  }}
                  formatter={(value: number) => formatCurrency(value)} />
                
                <Line
                  type="monotone"
                  dataKey="smileCash"
                  name="SMILE_CASH_USD"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    strokeWidth: 2
                  }}
                  activeDot={{
                    r: 6
                  }} />
                
                <Line
                  type="monotone"
                  dataKey="zwv"
                  name="ZWV (Cash)"
                  stroke="#94a3b8"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    strokeWidth: 2
                  }} />
                
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Investment Plan Recommendation */}
        <div className="bg-emerald-900 rounded-xl border border-emerald-800 shadow-sm p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>

          <div className="flex items-center gap-2 mb-4 relative z-10">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-semibold">Recommended Plan</h3>
          </div>

          <div className="relative z-10">
            {client.creditScore >= 75 ?
            <>
                <p className="text-3xl font-bold mb-2">Growth Tier</p>
                <p className="text-emerald-200 text-sm mb-6">
                  Based on high inventory turnover and consistent digital
                  adoption.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />{' '}
                    Pre-approved $5,000 credit line
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />{' '}
                    Reduced transaction fees (1.2%)
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />{' '}
                    Priority hardware support
                  </li>
                </ul>
                <button className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg font-medium transition-colors">
                  Activate Plan
                </button>
              </> :

            <>
                <p className="text-3xl font-bold mb-2">Builder Tier</p>
                <p className="text-emerald-200 text-sm mb-6">
                  Focus on stabilizing digital transactions and reducing cash
                  reliance.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />{' '}
                    Eligible for $1,000 micro-loan
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />{' '}
                    Standard transaction fees (2.5%)
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Basic
                    hardware support
                  </li>
                </ul>
                <button className="w-full py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors border border-white/20">
                  Review Plan Options
                </button>
              </>
            }
          </div>
        </div>

        {/* Transaction Split */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Payment Method Split
          </h3>
          <div className="h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentSplit}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none">
                  
                  {paymentSplit.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]} />

                  )}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-slate-900">
                {Math.round(
                  client.digitalVolume / (
                  client.digitalVolume + client.cashVolume) *
                  100
                )}
                %
              </span>
              <span className="text-xs text-slate-500">Digital</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between text-sm">
            <div>
              <p className="text-slate-500 flex items-center gap-1">
                <CreditCard className="w-3 h-3" /> SMILE_CASH
              </p>
              <p className="font-bold text-emerald-600">
                {formatCurrency(client.digitalVolume)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-slate-500 flex items-center gap-1 justify-end">
                <Wallet className="w-3 h-3" /> ZWV Cash
              </p>
              <p className="font-bold text-slate-600">
                {formatCurrency(client.cashVolume)}
              </p>
            </div>
          </div>
        </div>

        {/* Hardware Error Logs */}
        <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-800 flex items-center gap-2 bg-slate-950">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-mono font-semibold text-slate-200">
              Hardware Logs (POS-{client.id.split('-')[2]})
            </h3>
          </div>
          <div className="p-4 flex-1 overflow-auto bg-slate-900 font-mono text-xs text-slate-300 space-y-2">
            <div className="text-emerald-400">
              [{new Date().toISOString().split('T')[0]} 08:12:45] SYSTEM BOOT OK
            </div>
            <div className="text-emerald-400">
              [{new Date().toISOString().split('T')[0]} 08:13:02] NETWORK
              CONNECTED (SIGNAL: {client.posData.signalStrength}%)
            </div>

            {client.posData.syncErrors > 0 &&
            <div className="text-amber-400">
                [{new Date().toISOString().split('T')[0]} 10:45:12] WARN:
                SYNC_TIMEOUT - Retrying connection to main server...
              </div>
            }

            {client.posData.dbErrors > 0 &&
            <div className="text-red-400">
                [{new Date().toISOString().split('T')[0]} 14:22:05] ERROR:
                SQLITE_CORRUPT
                <br />
                &nbsp;&nbsp;at Database.query (/opt/pos/db.js:45)
                <br />
                &nbsp;&nbsp;at Transaction.save (/opt/pos/tx.js:112)
              </div>
            }

            <div className="text-slate-400">
              [{new Date().toISOString().split('T')[0]} 15:30:00] HEARTBEAT -
              BATTERY: {client.posData.batteryHealth}%
            </div>

            {client.posData.uptime < 90 &&
            <div className="text-red-400">
                [{new Date().toISOString().split('T')[0]} 16:05:11] CRITICAL:
                UNEXPECTED_SHUTDOWN detected
              </div>
            }

            <div className="text-emerald-400 animate-pulse mt-4">_</div>
          </div>
        </div>
      </div>
    </div>);

}