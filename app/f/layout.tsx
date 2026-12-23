import './personal.css';
import './finance.css';
import './light.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Personal Area',
  description: 'Private Personal Area — Finance and To-do Management',
  robots: {
    index: false,
    follow: false,
  },
};

export default function FinanceLayout({ children }: { children: React.ReactNode }) {
  return <div className="personal">{children}</div>;
}
