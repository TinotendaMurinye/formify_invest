import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Filter,
  MoreVertical,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ChevronRight } from
'lucide-react';
import { smes, formatCurrency } from '../data/mockData';
export function SMERegistry() {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredSMEs = smes.filter(
    (sme) =>
    sme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sme.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sme.sector.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'Warning':
        return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'Critical':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Warning':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Critical':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          SME Registry & Services
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Master list of all tenants and their service suitability.
        </p>
      </div>

      {/* Service Suitability Matrix */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-slate-50/50">
          <h3 className="text-lg font-semibold text-slate-900">
            Service Suitability Matrix
          </h3>
          <p className="text-sm text-slate-500">
            Automated qualification based on behavioral data and credit scores.
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-emerald-100 bg-emerald-50/30 rounded-xl p-5">
              <h4 className="font-semibold text-emerald-900 mb-4 flex items-center justify-between">
                Micro-Loans
                <span className="text-xs font-normal bg-emerald-100 text-emerald-800 px-2 py-1 rounded-md">
                  Score &gt; 70
                </span>
              </h4>
              <ul className="space-y-3">
                {smes.
                filter((s) => s.creditScore > 70).
                map((sme) =>
                <li
                  key={sme.id}
                  className="flex items-center justify-between text-sm">
                  
                      <span className="font-medium text-slate-700">
                        {sme.name}
                      </span>
                      <span className="text-emerald-600 font-medium">
                        Eligible
                      </span>
                    </li>
                )}
              </ul>
            </div>

            <div className="border border-blue-100 bg-blue-50/30 rounded-xl p-5">
              <h4 className="font-semibold text-blue-900 mb-4 flex items-center justify-between">
                Equipment Finance
                <span className="text-xs font-normal bg-blue-100 text-blue-800 px-2 py-1 rounded-md">
                  Rev &gt; $5k
                </span>
              </h4>
              <ul className="space-y-3">
                {smes.
                filter((s) => s.monthlyRevenue > 5000).
                map((sme) =>
                <li
                  key={sme.id}
                  className="flex items-center justify-between text-sm">
                  
                      <span className="font-medium text-slate-700">
                        {sme.name}
                      </span>
                      <span className="text-blue-600 font-medium">
                        Eligible
                      </span>
                    </li>
                )}
              </ul>
            </div>

            <div className="border border-purple-100 bg-purple-50/30 rounded-xl p-5">
              <h4 className="font-semibold text-purple-900 mb-4 flex items-center justify-between">
                Business Insurance
                <span className="text-xs font-normal bg-purple-100 text-purple-800 px-2 py-1 rounded-md">
                  All Active
                </span>
              </h4>
              <ul className="space-y-3">
                {smes.
                filter((s) => s.status === 'Active').
                map((sme) =>
                <li
                  key={sme.id}
                  className="flex items-center justify-between text-sm">
                  
                      <span className="font-medium text-slate-700">
                        {sme.name}
                      </span>
                      <span className="text-purple-600 font-medium">
                        Eligible
                      </span>
                    </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Registry Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search registry..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
            
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="px-6 py-4">SME Details</th>
                <th className="px-6 py-4">Sector & Location</th>
                <th className="px-6 py-4 text-right">Monthly Revenue</th>
                <th className="px-6 py-4 text-center">Credit Score</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSMEs.map((sme) =>
              <tr
                key={sme.id}
                className="hover:bg-gray-50 transition-colors group">
                
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm">
                        {sme.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <Link
                        to={`/client/${sme.id}`}
                        className="font-medium text-slate-900 hover:text-emerald-600 transition-colors">
                        
                          {sme.name}
                        </Link>
                        <div className="text-xs text-slate-500 font-mono mt-0.5">
                          {sme.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-slate-900">{sme.sector}</div>
                    <div className="text-xs text-slate-500">{sme.location}</div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">
                    {formatCurrency(sme.monthlyRevenue)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-bold text-slate-900">
                        {sme.creditScore}
                      </span>
                      <div className="w-16 h-1.5 bg-gray-200 rounded-full mt-1 overflow-hidden">
                        <div
                        className={`h-full rounded-full ${sme.creditScore >= 70 ? 'bg-emerald-500' : sme.creditScore >= 60 ? 'bg-blue-500' : 'bg-amber-500'}`}
                        style={{
                          width: `${sme.creditScore}%`
                        }}>
                      </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(sme.status)}`}>
                    
                      {getStatusIcon(sme.status)}
                      {sme.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                      to={`/client/${sme.id}`}
                      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                      
                        <ChevronRight className="w-5 h-5" />
                      </Link>
                      <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {filteredSMEs.length === 0 &&
          <div className="p-8 text-center text-slate-500">
              No SMEs found matching your search.
            </div>
          }
        </div>
      </div>
    </div>);

}