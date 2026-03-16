import './globals.css';
import './animations.css';
import { AuthProvider } from './providers';

export const metadata = {
  title: 'Expense Tracker',
  description: 'Track your income and expenses',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <div className="page-transition">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
