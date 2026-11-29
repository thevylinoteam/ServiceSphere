import { Link } from 'react-router-dom';
import { CalendarCheck2 } from 'lucide-react';
import { useAuth } from '../../features/auth/AuthContext';
import { DEMO_MODE } from '../../services';
import './layout.css';

export function PublicHeader() {
  const { isAuthenticated, user } = useAuth();
  const destination = DEMO_MODE && user?.email === 'customer@novawellness.demo' ? '/portal' : '/app';
  return <header className="sf-pub-header"><div className="sf-container sf-pub-header-inner">
    <Link to="/" className="sf-pub-logo"><CalendarCheck2 size={22}/>ServiceSphere</Link>
    <nav className="sf-pub-nav" aria-label="Public navigation">
      <Link className="sf-btn sf-btn-ghost sf-btn-sm" to="/b/nova-wellness-studio">Booking</Link>
      <Link className="sf-btn sf-btn-primary sf-btn-sm" to={isAuthenticated?destination:'/login'}>{isAuthenticated?'Workspace':'Demo login'}</Link>
    </nav>
  </div></header>;
}
export function PublicFooter() {
  return <footer className="sf-pub-footer"><div className="sf-container sf-flex sf-justify-between sf-items-center" style={{flexWrap:'wrap',gap:'1rem'}}>
    <span>ServiceSphere · Interactive demo. Fictional data only.</span><a href="https://vylino.com/">Customise with VYLINO ↗</a>
  </div></footer>;
}