import Link from 'next/link';
import './home.css';

export default function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>Expense Tracker</h1>
        <p>Take control of your finances. Track income, expenses, and visualize your spending habits.</p>
        <div className="cta-buttons">
          <Link href="/auth/signin" className="btn btn-primary">Sign In</Link>
          <Link href="/auth/signup" className="btn btn-secondary">Sign Up</Link>
        </div>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <h3>📊 Dashboard</h3>
          <p>View your financial summary at a glance with interactive charts</p>
        </div>
        <div className="feature-card">
          <h3>💰 Track Transactions</h3>
          <p>Record income and expenses with categories and notes</p>
        </div>
        <div className="feature-card">
          <h3>📈 Visualize Data</h3>
          <p>Analyze spending patterns with beautiful charts</p>
        </div>
        <div className="feature-card">
          <h3>🏷️ Categories</h3>
          <p>Organize transactions with custom categories</p>
        </div>
      </div>
    </div>
  );
}
