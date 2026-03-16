'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import StatCard from '@/components/StatCard';
import ChartCard from '@/components/ChartCard';
import './dashboard.css';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchData();
    }
  }, [status]);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/transactions');
      const data = await res.json();
      setSummary(data.summary);
      setTransactions(data.transactions.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar user={session?.user} />
        
        <div className="dashboard-container">
          <h1>Dashboard</h1>
          
          <div className="stats-grid">
            <StatCard 
              title="Total Balance" 
              amount={summary.balance} 
              icon="💰"
              color="blue"
            />
            <StatCard 
              title="Total Income" 
              amount={summary.totalIncome} 
              icon="📈"
              color="green"
            />
            <StatCard 
              title="Total Expense" 
              amount={summary.totalExpense} 
              icon="📉"
              color="red"
            />
          </div>

          <div className="charts-grid">
            <ChartCard transactions={transactions} />
          </div>

          <div className="card">
            <h2>Recent Transactions</h2>
            {transactions.length === 0 ? (
              <p>No transactions yet. Add your first transaction!</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Category</th>
                    <th>Note</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => (
                    <tr key={t._id}>
                      <td>{new Date(t.date).toLocaleDateString()}</td>
                      <td>{t.category}</td>
                      <td>{t.note || '-'}</td>
                      <td className={t.type === 'income' ? 'income' : 'expense'}>
                        {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
