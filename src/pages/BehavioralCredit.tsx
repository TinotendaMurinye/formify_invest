import React, { Component } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip, Cell  } from
'recharts';
import {
  Activity,
  ShieldCheck,
  History,
  TrendingUp,
  AlertCircle } from
'lucide-react';
import { smes } from '../data/mockData';
export function BehavioralCredit() {
  // Mock data for the radar chart showing how the score is calculated
  const scoreComponents = [
  {
    subject: 'Inventory Turnover',
    A: 85,
    fullMark: 100
  },
  {
    subject: 'Expense Consistency',
    A: 78,
    fullMark: 100
  },
  {
    subject: 'Digital Adoption',
    A: 65,
    fullMark: 100
  },
  {
    subject: 'POS Uptime',
    A: 92,
    fullMark: 100
  },
  {
    subject: 'Bank Balance',
    A: 45,
    fullMark: 100
  } // Intentionally lower to show behavioral focus
  ];
  const scoreDistribution = [
  {
    range: '90-100',
    count: smes.filter((s) => s.creditScore >= 90).length
  },
  {
    range: '80-89',
    count: smes.filter((s) => s.creditScore >= 80 && s.creditScore < 90).
    length
  },
  {
    range: '70-79',
    count: smes.filter((s) => s.creditScore >= 70 && s.creditScore < 80).
    length
  },
  {
    range: '60-69',
    count: smes.filter((s) => s.creditScore >= 60 && s.creditScore < 70).
    length
  },
  {
    range: '< 60',
    count: smes.filter((s) => s.creditScore < 60).length
  }];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Behavioral Credit Scoring
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          The 'Bit-Wise Score' methodology: prioritizing operational behavior
          over static bank balances.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score Breakdown Radar */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            Score Composition
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            Average weightings across the ecosystem
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart
                cx="50%"
                cy="50%"
                outerRadius="70%"
                data={scoreComponents}>
                
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{
                    fill: '#64748b',
                    fontSize: 10
                  }} />
                
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={false}
                  axisLine={false} />
                
                <Radar
                  name="Average Score"
                  dataKey="A"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.5} />
                
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-emerald-50 rounded-lg border border-emerald-100">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5" />
              <p className="text-sm text-emerald-800">
                <strong>Insight:</strong> Traditional banks focus on 'Bank
                Balance'. The Bit-Wise score weights 'Inventory Turnover' and
                'Expense Consistency' higher, unlocking credit for active but
                cash-poor SMEs.
              </p>
            </div>
          </div>
        </div>

        {/* Score Distribution */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Ecosystem Score Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={scoreDistribution}
                margin={{
                  top: 20,
                  right: 30,
                  left: 0,
                  bottom: 0
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0" />
                
                <XAxis
                  dataKey="range"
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
                  allowDecimals={false} />
                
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
                  dataKey="count"
                  name="Number of SMEs"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                  barSize={40}>
                  
                  {scoreDistribution.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={
                    entry.range === '90-100' || entry.range === '80-89' ?
                    '#10b981' :
                    entry.range === '70-79' ?
                    '#3b82f6' :
                    entry.range === '60-69' ?
                    '#f59e0b' :
                    '#ef4444'
                    } />

                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed SME Scoring Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-slate-900">
            Client Scoring Breakdown
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4 text-center">Final Score</th>
                <th className="px-6 py-4 text-center">Inv. Turnover</th>
                <th className="px-6 py-4 text-center">Exp. Consistency</th>
                <th className="px-6 py-4 text-center">Digital Adoption</th>
                <th className="px-6 py-4">Primary Factor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {smes.
              sort((a, b) => b.creditScore - a.creditScore).
              map((sme) =>
              <tr
                key={sme.id}
                className="hover:bg-gray-50 transition-colors">
                
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">
                        {sme.name}
                      </div>
                      <div className="text-xs text-slate-500">{sme.sector}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-bold ${sme.creditScore >= 80 ? 'bg-emerald-100 text-emerald-700' : sme.creditScore >= 65 ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                    
                        {sme.creditScore}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="text-sm text-slate-900 font-medium">
                        {sme.profitHeroes[0].turnover > 300 ?
                    'High' :
                    sme.profitHeroes[0].turnover > 100 ?
                    'Medium' :
                    'Low'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="text-sm text-slate-900 font-medium">
                        {sme.expenseRatio < 60 ?
                    'Excellent' :
                    sme.expenseRatio < 80 ?
                    'Good' :
                    'Poor'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="text-sm text-slate-900 font-medium">
                        {Math.round(
                      sme.digitalVolume / (
                      sme.digitalVolume + sme.cashVolume) *
                      100
                    )}
                        %
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {sme.creditScore >= 80 ?
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-medium">
                          <TrendingUp className="w-3 h-3" /> Strong Sales
                          Velocity
                        </span> :
                  sme.creditScore >= 65 ?
                  <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
                          <History className="w-3 h-3" /> Consistent Operations
                        </span> :

                  <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-medium">
                          <AlertCircle className="w-3 h-3" /> High Expense Ratio
                        </span>
                  }
                    </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}