import React, { useState } from 'react';
import { 
  Home, 
  CreditCard, 
  ArrowUpDown, 
  Target, 
  Goal, 
  FileText, 
  Brain, 
  Settings, 
  LogOut,
  Plus,
  ArrowUp
} from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');

  // Sample data for charts
  const pieData = [
    { name: 'Housing', value: 1450, color: '#3B82F6' },
    { name: 'Utilities', value: 320, color: '#60A5FA' },
    { name: 'Food', value: 780, color: '#10B981' },
    { name: 'Transport', value: 420, color: '#F59E0B' },
    { name: 'Entertainment', value: 600, color: '#F97316' },
    { name: 'Other', value: 284, color: '#EF4444' }
  ];

  const lineData = [
    { month: 'Jan', income: 4200, expenses: 3100 },
    { month: 'Feb', income: 4300, expenses: 3200 },
    { month: 'Mar', income: 4100, expenses: 3000 },
    { month: 'Apr', income: 4600, expenses: 3300 },
    { month: 'May', income: 5280, expenses: 3854 },
    { month: 'Jun', income: 4800, expenses: 2800 }
  ];

  const recentTransactions = [
    { id: 1, name: 'Mortgage Payment', amount: -1450.00, date: 'Today', icon: '🏠', type: 'expense' },
    { id: 2, name: 'Paycheck', amount: 2640.00, date: 'Yesterday', icon: '💰', type: 'income' },
    { id: 3, name: 'Restaurant', amount: -68.75, date: 'May 12', icon: '🍽️', type: 'expense' },
    { id: 4, name: 'Electricity Bill', amount: -142.38, date: 'May 10', icon: '⚡', type: 'expense' },
    { id: 5, name: 'Grocery Store', amount: -186.42, date: 'May 8', icon: '🛒', type: 'expense' },
    { id: 6, name: 'Movie Theater', amount: -42.50, date: 'May 7', icon: '🎬', type: 'expense' }
  ];

  const sidebarItems = [
    { name: 'Dashboard', icon: Home, active: true },
    { name: 'Accounts', icon: CreditCard, active: false },
    { name: 'Transactions', icon: ArrowUpDown, active: false },
    { name: 'Budgets', icon: Target, active: false },
    { name: 'Goals', icon: Goal, active: false },
    { name: 'Documents', icon: FileText, active: false },
    { name: 'AI Insights', icon: Brain, active: false },
    { name: 'Settings', icon: Settings, active: false }
  ];

  return (
    <div className="flex bg-gray-50">
      {/* Sidebar */}
      <div className="fixed top-0 left-0 h-screen w-64 bg-slate-800 text-white flex flex-col">
        {/* Logo */}
        <div className="p-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <span className="text-xl font-semibold">Finly.ai</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === item.name 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
              <span className="text-sm font-semibold">MR</span>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">Manish Rouniyar</div>
            </div>
            <button className="p-2 hover:bg-slate-700 rounded-lg">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 ml-64 overflow-y-auto h-screen">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Manish!</h1>
            <p className="text-gray-600">Last updated: Aug 25, 2025 | 10:30 AM</p>
          </div>
          

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Total Balance</h3>
              <div className="text-3xl font-bold text-gray-900 mb-2">$24,519.36</div>
              <div className="flex items-center text-sm">
                <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-green-500">$423.58 (1.8%)</span>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Monthly Income</h3>
              <div className="text-3xl font-bold text-gray-900 mb-2">$5,280.00</div>
              <div className="flex items-center text-sm">
                <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-green-500">$120.00 (2.3%)</span>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Monthly Expenses</h3>
              <div className="text-3xl font-bold text-gray-900 mb-2">$3,854.28</div>
              <div className="flex items-center text-sm">
                <ArrowUp className="w-4 h-4 text-red-500 mr-1" />
                <span className="text-red-500">$218.15 (6.0%)</span>
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-white rounded-xl p-6 shadow-sm border mb-4">
            <div className="flex items-center space-x-2 mb-4">
              <Brain className="w-6 h-6 text-emerald-500" />
              <h2 className="text-xl font-semibold text-gray-900">AI Insights</h2>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                <p className="text-gray-700">Your spending on dining out has increased by 24% this month. Consider setting a budget for this category.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                <p className="text-gray-700">You're on track to reach your savings goal for "Summer Vacation" in approximately 3 months.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Charts Section */}
            <div className="lg:col-span-2 space-y-8">
              {/* Spending Breakdown */}
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Monthly Spending Breakdown</h3>
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <ResponsiveContainer width={300} height={300}>
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={120}
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">$3,854.28</div>
                        <div className="text-sm text-gray-600">Total</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {pieData.map((item, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm text-gray-700">{item.name} (${item.value})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cash Flow Chart */}
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Monthly Cash Flow</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={lineData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Line 
                      type="monotone" 
                      dataKey="income" 
                      stroke="#10B981" 
                      strokeWidth={3}
                      name="Income"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="expenses" 
                      stroke="#EF4444" 
                      strokeWidth={3}
                      name="Expenses"
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div className="flex items-center justify-center space-x-6 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Income</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Expenses</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Recent Transactions</h3>
                <button className="bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors">
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-lg">
                        {transaction.icon}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{transaction.name}</div>
                        <div className="text-sm text-gray-500">{transaction.date}</div>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === 'income' ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Connect Account Button */}
          <div className="flex justify-center mt-4">
            <button className="bg-emerald-500 text-white px-6 py-3 rounded-full font-medium hover:bg-emerald-600 transition-colors flex items-center space-x-2 shadow-lg">
              <Plus size={20} />
              <span>Connect New Account</span>
            </button>
          </div>

          <footer className="mt-4 border-t border-gray-200 pt-6">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-gray-500 text-sm">
              {/* Left side - Contact Info */}
              <div className="flex items-center gap-6">
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v10a2 2 0 002 2z" />
                  </svg>
                  support@finly.ai
                </div>
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +1 (000) 123-4567
                </div>
              </div>

              {/* Right side - Links */}
              <div className="flex items-center gap-6">
                <a href="#" className="hover:text-emerald-600">Terms of Use</a>
                <a href="#" className="hover:text-emerald-600">Privacy Policy</a>
                <span>© {new Date().getFullYear()} Finly.ai</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

