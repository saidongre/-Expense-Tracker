import Link from 'next/link';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>💰 Expense Tracker</h2>
      </div>
      
      <nav className="sidebar-nav">
        <Link href="/dashboard" className="nav-item">
          📊 Dashboard
        </Link>
        <Link href="/transactions" className="nav-item">
          💳 Transactions
        </Link>
        <Link href="/categories" className="nav-item">
          🏷️ Categories
        </Link>
      </nav>
    </aside>
  );
}
