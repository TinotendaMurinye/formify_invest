import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend } from
'recharts';
import {
  TrendingUp,
  DollarSign,
  Activity,
  Smartphone,
  ArrowUpRight,
  ArrowDownRight } from
'lucide-react';
import {
  ecosystemData,
  monthlyTrendData,
  smes,
  formatCurrency } from
'../data/mockData';
export function ExecutiveSummary() {
  const digitalVsCashData = [
  {
    name: 'Digital Volume',
    value: ecosystemData.totalDigital
  },
  {
    name: 'Cash Volume',
    value: ecosystemData.totalCash
  }];

  const COLORS = ['#10b981', '#94a3b8'];
  const smeRevenueData = smes.
  map((sme) => ({
    name: sme.name,
    revenue: sme.monthlyRevenue
  })).
  sort((a, b) => b.revenue - a.revenue);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Portfolio Executive Summary
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Command center for ecosystem liquidity and performance.
          </p>
        </div>
        <div className="text-sm text-slate-500 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
          Last updated: Today, 09:41 AM
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              +12.5%
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500">
            Total Ecosystem Liquidity
          </p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">
            {formatCurrency(ecosystemData.totalLiquidity)}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-blue-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              +2.1 pts
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500">
            Aggregate Credit Score
          </p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">
            {ecosystemData.aggregateScore.toFixed(1)}{' '}
            <span className="text-sm font-normal text-slate-400">/ 100</span>
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              +18.2%
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500">
            Total Digital Volume
          </p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">
            {formatCurrency(ecosystemData.totalDigital)}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-slate-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-red-600 bg-red-50 px-2 py-1 rounded-md">
              <ArrowDownRight className="w-4 h-4 mr-1" />
              -4.3%
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500">
            Total Cash Volume
          </p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">
            {formatCurrency(ecosystemData.totalCash)}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Monthly Ecosystem Revenue Trend
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyTrendData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 0
                }}>
                
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                  tickFormatter={(value) => `$${value / 1000}k`} />
                
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => [
                  formatCurrency(value),
                  'Revenue']
                  } />
                
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)" />
                
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Digital vs Cash Split
          </h3>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={digitalVsCashData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none">
                  
                  {digitalVsCashData.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]} />

                  )}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-[-36px]">
              <span className="text-2xl font-bold text-slate-900">
                {Math.round(
                  ecosystemData.totalDigital / ecosystemData.totalLiquidity *
                  100
                )}
                %
              </span>
              <span className="text-xs text-slate-500">Digital</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Revenue by SME
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={smeRevenueData}
                layout="vertical"
                margin={{
                  top: 0,
                  right: 0,
                  left: 40,
                  bottom: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#e2e8f0" />
                
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  tickFormatter={(value) => `$${value / 1000}k`} />
                
                <YAxis
                  dataKey="name"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#475569',
                    fontSize: 12
                  }}
                  width={100} />
                
                <Tooltip
                  cursor={{
                    fill: '#f8fafc'
                  }}
                  contentStyle={{
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0'
                  }}
                  formatter={(value: number) => [
                  formatCurrency(value),
                  'Revenue']
                  } />
                
                <Bar
                  dataKey="revenue"
                  fill="#10b981"
                  radius={[0, 4, 4, 0]}
                  barSize={24} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mini Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-slate-900">
              Top Performing SMEs
            </h3>
            <p className="text-sm text-slate-500">
              Ranked by current monthly revenue
            </p>
          </div>
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                  <th className="px-6 py-3">SME Name</th>
                  <th className="px-6 py-3">Sector</th>
                  <th className="px-6 py-3 text-right">Revenue</th>
                  <th className="px-6 py-3 text-center">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {smes.
                sort((a, b) => b.monthlyRevenue - a.monthlyRevenue).
                slice(0, 4).
                map((sme) =>
                <tr
                  key={sme.id}
                  className="hover:bg-gray-50 transition-colors">
                  
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">
                          {sme.name}
                        </div>
                        <div className="text-xs text-slate-500">{sme.id}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {sme.sector}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">
                        {formatCurrency(sme.monthlyRevenue)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span
                      className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-xs font-medium ${sme.creditScore >= 80 ? 'bg-emerald-100 text-emerald-800' : sme.creditScore >= 65 ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'}`}>
                      
                          {sme.creditScore}
                        </span>
                      </td>
                    </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>);

}