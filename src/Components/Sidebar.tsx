import React from 'react';
import { Home, Wallet, CreditCard, PiggyBank, FileText, BrainCog, Settings } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, active: true },
    { id: 'accounts', label: 'Accounts', icon: Wallet, active: false },
    { id: 'transactions', label: 'Transactions', icon: CreditCard, active: false },
    { id: 'budgets', label: 'Budgets', icon: PiggyBank, active: false },
    { id: 'goals', label: 'Goals', icon: FileText, active: false },
    { id: 'documents', label: 'Documents', icon: FileText, active: false },
    { id: 'ai-insights', label: 'AI Insights', icon: BrainCog, active: false },
    { id: 'settings', label: 'Settings', icon: Settings, active: false },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        Finly<span className="logo-accent">.ai</span>
        <span className="logo-dot"></span>
      </div>
      
      <ul className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <a
                href="#"
                className={`sidebar-item ${item.active ? 'active' : ''}`}
              >
                <div className="icon-container">
                  <Icon className="sidebar-icon" />
                </div>
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="user-profile">
        <div className="user-avatar">Js</div>
        <span className="user-name">John Smith</span>
      </div>
    </div>
  );
};

export default Sidebar;
