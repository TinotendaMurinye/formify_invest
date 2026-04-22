import React, { useState } from 'react';
import {
  Landmark,
  Calculator,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  DollarSign } from
'lucide-react';
import { smes, formatCurrency } from '../data/mockData';
export function LoanApproval() {
  const [selectedSME, setSelectedSME] = useState(smes[2].id); // Default Moyo Hardware
  const [loanAmount, setLoanAmount] = useState(5000);
  const [termMonths, setTermMonths] = useState(12);
  const client = smes.find((s) => s.id === selectedSME) || smes[0];
  // Simulation Calculations
  const interestRate =
  client.creditScore >= 80 ? 0.08 : client.creditScore >= 65 ? 0.12 : 0.18;
  const totalInterest = loanAmount * interestRate * (termMonths / 12);
  const totalRepayment = loanAmount + totalInterest;
  const monthlyPayment = totalRepayment / termMonths;
  // Affordability check (Monthly payment should be < 20% of monthly revenue)
  const affordabilityRatio = monthlyPayment / client.monthlyRevenue * 100;
  const isApproved = affordabilityRatio <= 20 && client.creditScore >= 60;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Loan & Insurance Approval Portal
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Simulate 'What-If' lending scenarios for specific tenants.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Simulator Controls */}
        <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-900">
              Scenario Builder
            </h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Tenant
              </label>
              <select
                value={selectedSME}
                onChange={(e) => setSelectedSME(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500">
                
                {smes.map((sme) =>
                <option key={sme.id} value={sme.id}>
                    {sme.name} (Score: {sme.creditScore})
                  </option>
                )}
              </select>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">
                  Loan Amount
                </label>
                <span className="text-sm font-bold text-emerald-600">
                  {formatCurrency(loanAmount)}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
              
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>$1k</span>
                <span>$10k</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">
                  Term (Months)
                </label>
                <span className="text-sm font-bold text-slate-900">
                  {termMonths} mo
                </span>
              </div>
              <input
                type="range"
                min="3"
                max="24"
                step="3"
                value={termMonths}
                onChange={(e) => setTermMonths(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
              
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>3m</span>
                <span>24m</span>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-200 bg-slate-50">
            <h3 className="text-lg font-semibold text-slate-900">
              Simulation Results: {client.name}
            </h3>
          </div>

          <div className="p-6 flex-1">
            {/* Decision Banner */}
            <div
              className={`p-4 rounded-lg border mb-8 flex items-start gap-4 ${isApproved ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
              
              {isApproved ?
              <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" /> :

              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              }
              <div>
                <h4
                  className={`text-lg font-bold ${isApproved ? 'text-emerald-800' : 'text-red-800'}`}>
                  
                  {isApproved ?
                  'System Recommendation: APPROVE' :
                  'System Recommendation: DECLINE'}
                </h4>
                <p
                  className={`text-sm mt-1 ${isApproved ? 'text-emerald-600' : 'text-red-600'}`}>
                  
                  {isApproved ?
                  `Monthly payment is ${affordabilityRatio.toFixed(1)}% of revenue (Safe limit < 20%). Credit score is sufficient.` :
                  client.creditScore < 60 ?
                  `Credit score (${client.creditScore}) is below minimum threshold of 60.` :
                  `Monthly payment is ${affordabilityRatio.toFixed(1)}% of revenue, exceeding the 20% safe limit.`}
                </p>
              </div>
            </div>

            {/* Financial Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 border border-gray-100 rounded-xl bg-gray-50">
                <p className="text-sm text-slate-500 mb-1">Monthly Payment</p>
                <p className="text-2xl font-bold text-slate-900">
                  {formatCurrency(monthlyPayment)}
                </p>
              </div>
              <div className="p-4 border border-gray-100 rounded-xl bg-gray-50">
                <p className="text-sm text-slate-500 mb-1">
                  Total Interest ({(interestRate * 100).toFixed(1)}% APR)
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  {formatCurrency(totalInterest)}
                </p>
              </div>
              <div className="p-4 border border-gray-100 rounded-xl bg-gray-50">
                <p className="text-sm text-slate-500 mb-1">Total Repayment</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {formatCurrency(totalRepayment)}
                </p>
              </div>
            </div>

            {/* Client Context */}
            <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">
              Client Context
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-slate-500">Monthly Revenue</p>
                <p className="font-medium text-slate-900">
                  {formatCurrency(client.monthlyRevenue)}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Credit Score</p>
                <p className="font-medium text-slate-900">
                  {client.creditScore} / 100
                </p>
              </div>
              <div>
                <p className="text-slate-500">Expense Ratio</p>
                <p className="font-medium text-slate-900">
                  {client.expenseRatio}%
                </p>
              </div>
              <div>
                <p className="text-slate-500">Status</p>
                <p className="font-medium text-slate-900">{client.status}</p>
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end gap-4">
            <button className="px-6 py-2 text-sm font-medium text-slate-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Save Scenario
            </button>
            <button
              disabled={!isApproved}
              className={`px-6 py-2 text-sm font-medium text-white rounded-lg transition-colors flex items-center gap-2 ${isApproved ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-gray-400 cursor-not-allowed'}`}>
              
              Proceed to Underwriting <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>);

}