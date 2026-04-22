import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell } from
'recharts';
import { TrendingUp, Package, Percent, DollarSign } from 'lucide-react';
import { smes, formatCurrency } from '../data/mockData';
export function HighYieldMonitor() {
  // Flatten and prepare data for the scatter plot (Margin vs Turnover)
  const scatterData = smes.flatMap((sme) =>
  sme.profitHeroes.map((hero) => ({
    smeName: sme.name,
    productName: hero.name,
    margin: hero.margin,
    turnover: hero.turnover,
    revenue: hero.revenue,
    // Calculate a "Hero Score" based on margin and turnover
    score: hero.margin * hero.turnover / 100
  }))
  );
  // Top 5 products by revenue
  const topProducts = [...scatterData].
  sort((a, b) => b.revenue - a.revenue).
  slice(0, 5);
  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          High-Yield Inventory Monitor
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Identify 'Profit Heroes' across the ecosystem by analyzing margins vs.
          turnover.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scatter Plot: Margin vs Turnover */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Profit Hero Matrix
              </h3>
              <p className="text-sm text-slate-500">
                Margin (%) vs. Monthly Turnover (Units)
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div> High
                Yield
              </span>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart
                margin={{
                  top: 20,
                  right: 20,
                  bottom: 20,
                  left: 20
                }}>
                
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  type="number"
                  dataKey="turnover"
                  name="Turnover"
                  unit=" units"
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Monthly Turnover Volume',
                    position: 'bottom',
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <YAxis
                  type="number"
                  dataKey="margin"
                  name="Margin"
                  unit="%"
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Profit Margin (%)',
                    angle: -90,
                    position: 'left',
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <ZAxis
                  type="number"
                  dataKey="revenue"
                  range={[100, 1000]}
                  name="Revenue" />
                
                <Tooltip
                  cursor={{
                    strokeDasharray: '3 3'
                  }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-lg">
                          <p className="font-bold text-slate-900 mb-1">
                            {data.productName}
                          </p>
                          <p className="text-xs text-slate-500 mb-3">
                            {data.smeName}
                          </p>
                          <div className="space-y-1 text-sm">
                            <p className="flex justify-between gap-4">
                              <span className="text-slate-500">Margin:</span>{' '}
                              <span className="font-medium text-emerald-600">
                                {data.margin}%
                              </span>
                            </p>
                            <p className="flex justify-between gap-4">
                              <span className="text-slate-500">Turnover:</span>{' '}
                              <span className="font-medium text-slate-900">
                                {data.turnover} units
                              </span>
                            </p>
                            <p className="flex justify-between gap-4">
                              <span className="text-slate-500">Revenue:</span>{' '}
                              <span className="font-medium text-slate-900">
                                {formatCurrency(data.revenue)}
                              </span>
                            </p>
                          </div>
                        </div>);

                    }
                    return null;
                  }} />
                
                <Scatter data={scatterData} fill="#10b981">
                  {scatterData.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.score > 50 ? '#10b981' : '#94a3b8'}
                    fillOpacity={0.7} />

                  )}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products List */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-slate-900">
              Top Revenue Generators
            </h3>
            <p className="text-sm text-slate-500">Highest grossing products</p>
          </div>
          <div className="flex-1 overflow-auto p-4 space-y-4">
            {topProducts.map((product, idx) =>
            <div
              key={idx}
              className="flex items-center p-3 rounded-lg border border-gray-100 bg-gray-50 hover:bg-emerald-50 hover:border-emerald-100 transition-colors">
              
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center mr-4 shadow-sm">
                  <Package className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">
                    {product.productName}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {product.smeName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">
                    {formatCurrency(product.revenue)}
                  </p>
                  <p className="text-xs text-emerald-600 font-medium">
                    {product.margin}% margin
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Breakdown Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-slate-900">
            Profit Heroes by Client
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Hero Product</th>
                <th className="px-6 py-4 text-right">Margin</th>
                <th className="px-6 py-4 text-right">Monthly Turnover</th>
                <th className="px-6 py-4 text-right">Revenue Contribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {smes.map((sme) =>
              // Show only the top hero for each SME in this summary table
              <tr key={sme.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{sme.name}</div>
                    <div className="text-xs text-slate-500">{sme.sector}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-sm font-medium border border-emerald-100">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {sme.profitHeroes[0].name}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 text-sm font-medium text-slate-900">
                      {sme.profitHeroes[0].margin}%
                      <Percent className="w-3 h-3 text-slate-400" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-slate-600">
                    {sme.profitHeroes[0].turnover} units
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-bold text-slate-900">
                    {formatCurrency(sme.profitHeroes[0].revenue)}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}