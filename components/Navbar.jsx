import { signOut } from 'next-auth/react';
import './Navbar.css';

export default function Navbar({ user }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h2>Welcome, {user?.name}</h2>
        <button onClick={() => signOut()} className="btn btn-danger">
          Sign Out
        </button>
      </div>
    </nav>
  );
}
