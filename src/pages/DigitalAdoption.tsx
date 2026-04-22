import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend } from
'recharts';
import {
  Smartphone,
  ArrowRight,
  CreditCard,
  Landmark,
  Coins } from
'lucide-react';
import { digitalAdoptionData, smes, formatCurrency } from '../data/mockData';
export function DigitalAdoption() {
  // Calculate adoption metrics
  const totalDigital = smes.reduce((acc, sme) => acc + sme.digitalVolume, 0);
  const totalCash = smes.reduce((acc, sme) => acc + sme.cashVolume, 0);
  const totalVolume = totalDigital + totalCash;
  const digitalPercentage = totalDigital / totalVolume * 100;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Digital Adoption Bridge
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Tracking the transition from cash (ZWV) to digital (SmileCash) across
          the ecosystem.
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
            <Smartphone className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Current Digital Penetration
            </p>
            <h3 className="text-2xl font-bold text-slate-900">
              {digitalPercentage.toFixed(1)}%
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Total SmileCash Volume
            </p>
            <h3 className="text-2xl font-bold text-slate-900">
              {formatCurrency(totalDigital)}
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
            <Coins className="w-6 h-6 text-slate-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Remaining Cash Volume
            </p>
            <h3 className="text-2xl font-bold text-slate-900">
              {formatCurrency(totalCash)}
            </h3>
          </div>
        </div>
      </div>

      {/* Main Area Chart: The "Bridge" */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              The Adoption Bridge
            </h3>
            <p className="text-sm text-slate-500">
              6-Month trend of payment method distribution (%)
            </p>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={digitalAdoptionData}
              margin={{
                top: 10,
                right: 10,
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
                tickFormatter={(val) => `${val}%`} />
              
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0'
                }}
                formatter={(value: number) => [`${value}%`]} />
              
              <Legend verticalAlign="top" height={36} iconType="circle" />
              <Area
                type="monotone"
                dataKey="smileCash"
                name="SmileCash"
                stackId="1"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.8} />
              
              <Area
                type="monotone"
                dataKey="bankTransfer"
                name="Bank Transfer"
                stackId="1"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.8} />
              
              <Area
                type="monotone"
                dataKey="mobileMoney"
                name="Mobile Money"
                stackId="1"
                stroke="#f59e0b"
                fill="#f59e0b"
                fillOpacity={0.8} />
              
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SME Breakdown */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-slate-900">
            Digital Readiness by Client
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            {smes.map((sme) => {
              const smeTotal = sme.digitalVolume + sme.cashVolume;
              const smeDigitalPct = sme.digitalVolume / smeTotal * 100;
              return (
                <div key={sme.id} className="flex items-center gap-4">
                  <div className="w-48 flex-shrink-0">
                    <p className="font-medium text-slate-900">{sme.name}</p>
                    <p className="text-xs text-slate-500">{sme.sector}</p>
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-emerald-600 font-medium">
                        Digital: {smeDigitalPct.toFixed(0)}%
                      </span>
                      <span className="text-slate-500">
                        Cash: {(100 - smeDigitalPct).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-emerald-500"
                        style={{
                          width: `${smeDigitalPct}%`
                        }}>
                      </div>
                      <div
                        className="h-full bg-slate-300"
                        style={{
                          width: `${100 - smeDigitalPct}%`
                        }}>
                      </div>
                    </div>
                  </div>

                  <div className="w-24 text-right flex-shrink-0">
                    {smeDigitalPct > 70 ?
                    <span className="inline-flex items-center px-2 py-1 rounded bg-emerald-50 text-emerald-700 text-xs font-medium">
                        High Adopter
                      </span> :
                    smeDigitalPct > 40 ?
                    <span className="inline-flex items-center px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs font-medium">
                        Transitioning
                      </span> :

                    <span className="inline-flex items-center px-2 py-1 rounded bg-amber-50 text-amber-700 text-xs font-medium">
                        Cash Heavy
                      </span>
                    }
                  </div>
                </div>);

            })}
          </div>
        </div>
      </div>
    </div>);

}