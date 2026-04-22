import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  Cpu,
  Search,
  Smartphone,
  Activity,
  ShieldAlert,
  Landmark,
  Settings,
  Bell,
  Printer,
  UserCircle } from
'lucide-react';
interface LayoutProps {
  children: React.ReactNode;
}
export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const handlePrint = () => {
    window.print();
  };
  const navGroups = [
  {
    title: 'Overview',
    items: [
    {
      name: 'Executive Summary',
      path: '/',
      icon: LayoutDashboard
    },
    {
      name: 'SME Registry',
      path: '/registry',
      icon: Users
    }]

  },
  {
    title: 'Analytics',
    items: [
    {
      name: 'High-Yield Monitor',
      path: '/yield-monitor',
      icon: TrendingUp
    },
    {
      name: 'Digital Adoption',
      path: '/digital-adoption',
      icon: Smartphone
    },
    {
      name: 'Behavioral Credit',
      path: '/credit-scoring',
      icon: Activity
    }]

  },
  {
    title: 'Operations',
    items: [
    {
      name: 'Hardware Sentinel',
      path: '/hardware',
      icon: Cpu
    },
    {
      name: 'Risk Prediction',
      path: '/risk',
      icon: ShieldAlert
    },
    {
      name: 'Loan Portal',
      path: '/loans',
      icon: Landmark
    }]

  },
  {
    title: 'System',
    items: [
    {
      name: 'Client 360 Search',
      path: '/client/SME-2024-0023',
      icon: Search
    },
    {
      name: 'System Audit',
      path: '/audit',
      icon: Settings
    }]

  }];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col no-print">
        <div className="h-16 flex items-center px-6 border-b border-gray-200 bg-gradient-to-r from-emerald-600 to-emerald-500">
          <div className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-wide">
              Formify-Invest
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {navGroups.map((group, idx) =>
          <div key={idx}>
              <h3 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {group.title}
              </h3>
              <div className="space-y-1">
                {group.items.map((item) => {
                const isActive =
                location.pathname === item.path ||
                item.path.startsWith('/client') &&
                location.pathname.startsWith('/client');
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-gray-50 hover:text-slate-900'}`}>
                    
                      <Icon
                      className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                    
                      {item.name}
                    </Link>);

              })}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden print-w-full">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 no-print">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-96">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search SME ID, Name, or Transaction..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" />
              
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-slate-900 transition-colors">
              
              <Printer className="w-4 h-4" />
              Print Report
            </button>
            <div className="w-px h-6 bg-gray-200 mx-2"></div>
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden md:block">
                <p className="text-sm font-medium text-slate-900">
                  Sarah Jenkins
                </p>
                <p className="text-xs text-slate-500">Portfolio Manager</p>
              </div>
              <UserCircle className="w-8 h-8 text-slate-400" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </div>
      </main>
    </div>);

}