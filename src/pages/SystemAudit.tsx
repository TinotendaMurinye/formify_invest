import React from 'react';
import { Shield, Users, Key, Clock, Database, Server } from 'lucide-react';
export function SystemAudit() {
  const auditLogs = [
  {
    id: 'LOG-001',
    user: 'Sarah Jenkins',
    role: 'HOD',
    action: 'Approved Loan',
    target: 'Moyo Hardware',
    time: '10 mins ago',
    status: 'Success'
  },
  {
    id: 'LOG-002',
    user: 'System',
    role: 'SYSTEM',
    action: 'Nightly Sync',
    target: 'All POS Terminals',
    time: '2 hours ago',
    status: 'Warning'
  },
  {
    id: 'LOG-003',
    user: 'Mike Ross',
    role: 'STAFF',
    action: 'Viewed Profile',
    target: 'Senga Tuckshop',
    time: '3 hours ago',
    status: 'Success'
  },
  {
    id: 'LOG-004',
    user: 'Admin User',
    role: 'SUPER_ADMIN',
    action: 'Modified Role',
    target: 'Mike Ross',
    time: '1 day ago',
    status: 'Success'
  },
  {
    id: 'LOG-005',
    user: 'System',
    role: 'SYSTEM',
    action: 'Risk Calculation',
    target: 'Ecosystem',
    time: '1 day ago',
    status: 'Success'
  }];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          System Audit & Settings
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Oversight of user roles, permissions, and internal system logs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Role Management */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-900">
              Role Distribution
            </h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-purple-100 flex items-center justify-center">
                  <Key className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    SUPER_ADMIN
                  </p>
                  <p className="text-xs text-slate-500">Full system access</p>
                </div>
              </div>
              <span className="text-lg font-bold text-slate-900">2</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">HOD</p>
                  <p className="text-xs text-slate-500">Approval rights</p>
                </div>
              </div>
              <span className="text-lg font-bold text-slate-900">8</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-emerald-100 flex items-center justify-center">
                  <Users className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">STAFF</p>
                  <p className="text-xs text-slate-500">Read-only & entry</p>
                </div>
              </div>
              <span className="text-lg font-bold text-slate-900">45</span>
            </div>
          </div>

          <button className="mt-6 w-full py-2 text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-200">
            Manage Users
          </button>
        </div>

        {/* System Status */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Server className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-900">
              Infrastructure
            </h3>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">Database Storage</span>
                <span className="font-medium text-slate-900">68%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[68%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">API Rate Limit</span>
                <span className="font-medium text-slate-900">24%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[24%]"></div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                <Database className="w-4 h-4" /> Last Backup: 03:00 AM Today
              </div>
              <div className="flex items-center gap-2 text-sm text-emerald-600 font-medium">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div> All
                Systems Operational
              </div>
            </div>
          </div>
        </div>

        {/* Quick Settings */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Global Parameters
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Auto-Risk Assessment
                </p>
                <p className="text-xs text-slate-500">Run nightly ML models</p>
              </div>
              <div className="w-10 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Strict POS Sync
                </p>
                <p className="text-xs text-slate-500">
                  Require hourly heartbeat
                </p>
              </div>
              <div className="w-10 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute left-1 top-1 shadow-sm"></div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Base Interest Rate
                </p>
                <p className="text-xs text-slate-500">Default for new loans</p>
              </div>
              <span className="text-sm font-bold text-slate-900 bg-gray-100 px-2 py-1 rounded">
                12.0%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-slate-900">
            Recent Activity Logs
          </h3>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Clock className="w-4 h-4" /> Last 24 Hours
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="px-6 py-4">Log ID</th>
                <th className="px-6 py-4">User / System</th>
                <th className="px-6 py-4">Action</th>
                <th className="px-6 py-4">Target</th>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {auditLogs.map((log) =>
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-xs font-mono text-slate-500">
                    {log.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{log.user}</div>
                    <div className="text-xs text-slate-500">{log.role}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700">
                    {log.action}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {log.target}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {log.time}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span
                    className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${log.status === 'Success' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                    
                      {log.status}
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}