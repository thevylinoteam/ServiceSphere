import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarCheck2, CalendarDays, Users, CreditCard, BarChart3, ShieldCheck, UserRound, Settings, Clock, CheckCircle2 } from 'lucide-react';
import { PublicHeader, PublicFooter } from '../../components/layout/PublicHeader';
import { DEMO_MODE, resetDemoData } from '../../services';
import './landing.css';

const roles = [
  { label:'Business owner', role:'owner', icon:BarChart3, text:'Revenue, calendar, customers, invoices and business settings.' },
  { label:'Administrator', role:'admin', icon:Settings, text:'Manage services, staff, bookings, payments and reports.' },
  { label:'Staff member', role:'staff', icon:CalendarDays, text:'Manage appointments and customer records.' },
  { label:'Customer', role:'customer', icon:UserRound, text:'Explore your bookings, invoices and profile.' },
];
const features = [
  [CalendarDays,'Smarter scheduling','Explore real appointment availability, booking rules and staff calendars.'],
  [Users,'Customer management','Manage customer histories and appointments in one workspace.'],
  [CreditCard,'Billing and payments','Create invoices and try simulated payment workflows.'],
  [BarChart3,'Business intelligence','Explore reports, revenue and team workload.'],
  [ShieldCheck,'Role-based experiences','See how different roles interact with the business workspace.'],
  [Clock,'Online bookings','Explore a public service catalogue and complete a sample booking.'],
];
export default function Landing() {
  return <div className="ss-site">
    <PublicHeader />
    <main>
      <section className="ss-hero"><div className="sf-container ss-hero-grid">
        <div><div className="ss-eyebrow"><span/> SERVICE BUSINESS SOFTWARE · VYLINO SHOWCASE</div>
          <h1>Make every<br/>appointment <em>count.</em></h1>
          <p>From the first booking to the final invoice. Explore a connected digital experience for salons, wellness studios, clinics and service businesses.</p>
          <div className="ss-actions"><a className="ss-btn ss-primary" href="#explore">Explore the platform <ArrowUpRight size={17}/></a><Link className="ss-btn ss-outline" to="/b/nova-wellness-studio">Try a booking</Link></div>
          <div className="ss-note"><CheckCircle2 size={17}/> Interactive showcase · fictional records · no real payments</div>
        </div>
        <div className="ss-preview" aria-label="Illustration of connected service workflows">
          <div className="ss-preview-top"><CalendarCheck2 size={24}/><strong>ServiceSphere</strong><span>WORKFLOW PREVIEW</span></div>
          <div className="ss-preview-body"><p className="ss-kicker">One connected workspace</p><h2>From booking to business.</h2>
            {[[CalendarDays,'01','Online booking','Explore the customer journey','/b/nova-wellness-studio'],[Users,'02','Customer portal','View bookings and invoices','/login?demo=customer'],[BarChart3,'03','Management CRM','Explore the operational dashboard','/login?demo=owner']].map(([Icon,num,title,desc,to])=><Link className="ss-preview-row" to={to} key={num}><div className="ss-preview-icon"><Icon size={22}/></div><div><small>STEP {num}</small><strong>{title}</strong><p>{desc}</p></div><ArrowUpRight size={18}/></Link>)}
          </div><div className="ss-preview-foot">Designed to be explored, not just viewed.</div>
        </div>
      </div></section>
      <section className="ss-section sf-container" id="explore"><div className="ss-section-head"><div><p className="ss-kicker">THE LIVE EXPERIENCE</p><h2>Explore every side<br/>of your business.</h2></div><p>Choose a role and use the existing features. Demo accounts use fictional data stored in this browser.</p></div>
        <div className="ss-role-grid">{roles.map(({label,role,icon:Icon,text})=><article key={role} className="ss-role"><Icon size={27}/><h3>{label}</h3><p>{text}</p><Link className="ss-role-link" to={'/login?demo='+role}>Open demo <ArrowUpRight size={17}/></Link></article>)}</div>
        {DEMO_MODE && <div className="ss-reset"><p>Demo changes stay in this browser. Do not enter real personal or payment information.</p><button type="button" onClick={()=>{if(window.confirm('Reset all local demo data and sign out?')){resetDemoData();window.location.reload();}}}>Reset demo data</button></div>}
      </section>
      <section className="ss-feature-section"><div className="sf-container ss-section"><div className="ss-section-head"><div><p className="ss-kicker">BUILT FOR BUSINESS</p><h2>Less admin.<br/>More service.</h2></div><p>Explore six connected capabilities in the working demonstration.</p></div><div className="ss-features">{features.map(([Icon,title,desc])=><article key={title}><Icon size={24}/><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
      <section className="sf-container ss-section"><div className="ss-cta"><div><p className="ss-kicker">A VYLINO DIGITAL SOLUTION</p><h2>Make it yours.</h2><p>Want your own branded service website and management platform?</p></div><a className="ss-btn ss-primary" href="https://vylino.com/">Discuss your project <ArrowUpRight size={17}/></a></div></section>
    </main><PublicFooter/>
  </div>;
}
