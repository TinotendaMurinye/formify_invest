import React from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis,
  Cell } from
'recharts';
import {
  ShieldAlert,
  AlertTriangle,
  TrendingDown,
  Activity } from
'lucide-react';
import { smes, formatCurrency } from '../data/mockData';
export function RiskPrediction() {
  // Prepare data for the risk heatmap (Expense Ratio vs POS Inactivity/Errors)
  const riskData = smes.map((sme) => {
    // Calculate a rough "inactivity/error" score based on POS data
    const posIssues =
    100 -
    sme.posData.uptime +
    sme.posData.syncErrors * 0.5 +
    sme.posData.dbErrors * 2;
    // Calculate overall risk score (0-100, higher is worse)
    const riskScore = sme.expenseRatio * 0.6 + posIssues * 0.4;
    return {
      name: sme.name,
      expenseRatio: sme.expenseRatio,
      posIssues: Math.min(posIssues, 100),
      riskScore: riskScore,
      revenue: sme.monthlyRevenue,
      status:
      riskScore > 70 ?
      'High Risk' :
      riskScore > 40 ?
      'Medium Risk' :
      'Low Risk'
    };
  });
  const highRiskSMEs = riskData.
  filter((d) => d.riskScore > 60).
  sort((a, b) => b.riskScore - a.riskScore);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Risk & Default Prediction
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          AI-driven analysis predicting potential SME failures using expense
          ratios and operational telemetry.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Heatmap */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Risk Heatmap
              </h3>
              <p className="text-sm text-slate-500">
                Expense-to-Revenue Ratio vs. System Issues
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div> Safe
              </span>
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>{' '}
                Monitor
              </span>
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div> High
                Risk
              </span>
            </div>
          </div>

          {/* Heatmap Background Grid Simulation */}
          <div className="h-80 relative">
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-10 pointer-events-none">
              <div className="bg-emerald-500 border-r border-b border-white"></div>
              <div className="bg-amber-500 border-b border-white"></div>
              <div className="bg-amber-500 border-r border-white"></div>
              <div className="bg-red-500"></div>
            </div>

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
                  dataKey="expenseRatio"
                  name="Expense Ratio"
                  unit="%"
                  domain={[0, 100]}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  label={{
                    value: 'Expense-to-Revenue Ratio (%)',
                    position: 'bottom',
                    fill: '#64748b',
                    fontSize: 12
                  }} />
                
                <YAxis
                  type="number"
                  dataKey="posIssues"
                  name="System Issues"
                  domain={[0, 100]}
                  tick={{
                    fill: '#64748b',
                    fontSize: 12
                  }}
                  label={{
                    value: 'Operational Issue Score',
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
                          <p className="font-bold text-slate-900 mb-2">
                            {data.name}
                          </p>
                          <div className="space-y-1 text-sm">
                            <p className="flex justify-between gap-4">
                              <span className="text-slate-500">
                                Risk Score:
                              </span>{' '}
                              <span
                                className={`font-bold ${data.riskScore > 70 ? 'text-red-600' : data.riskScore > 40 ? 'text-amber-600' : 'text-emerald-600'}`}>
                                
                                {data.riskScore.toFixed(1)}
                              </span>
                            </p>
                            <p className="flex justify-between gap-4">
                              <span className="text-slate-500">
                                Expense Ratio:
                              </span>{' '}
                              <span className="font-medium text-slate-900">
                                {data.expenseRatio}%
                              </span>
                            </p>
                            <p className="flex justify-between gap-4">
                              <span className="text-slate-500">
                                Issue Score:
                              </span>{' '}
                              <span className="font-medium text-slate-900">
                                {data.posIssues.toFixed(1)}
                              </span>
                            </p>
                          </div>
                        </div>);

                    }
                    return null;
                  }} />
                
                <Scatter data={riskData}>
                  {riskData.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={
                    entry.riskScore > 70 ?
                    '#ef4444' :
                    entry.riskScore > 40 ?
                    '#f59e0b' :
                    '#10b981'
                    }
                    fillOpacity={0.8} />

                  )}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* High Risk Alerts */}
        <div className="bg-red-50 rounded-xl border border-red-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-red-100 bg-red-100/50 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-semibold text-red-900">
              Default Watchlist
            </h3>
          </div>
          <div className="flex-1 overflow-auto p-4 space-y-4">
            {highRiskSMEs.length > 0 ?
            highRiskSMEs.map((sme, idx) =>
            <div
              key={idx}
              className="bg-white p-4 rounded-lg border border-red-100 shadow-sm">
              
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-900">{sme.name}</h4>
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-bold rounded">
                      Risk: {sme.riskScore.toFixed(0)}
                    </span>
                  </div>
                  <div className="space-y-2 mt-3">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <TrendingDown className="w-4 h-4 text-red-500" />
                      High Expense Ratio ({sme.expenseRatio}%)
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Activity className="w-4 h-4 text-amber-500" />
                      Elevated System Issues
                    </div>
                  </div>
                  <button className="mt-4 w-full py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded border border-red-200 transition-colors">
                    Review Account
                  </button>
                </div>
            ) :

            <div className="text-center p-8 text-slate-500">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                No high-risk accounts detected.
              </div>
            }
          </div>
        </div>
      </div>
    </div>);

}