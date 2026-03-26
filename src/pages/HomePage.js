import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useFade } from '../hooks/useFade';

const HERO_BG   = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1800&q=80';
const STATS_BG  = 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1800&q=80';
const CTA_BG    = 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1800&q=80';

const STATS = [
  ['150+','Clients Served'],
  ['5+','Years Active'],
  ['99.9%','Uptime SLA'],
  ['24/7','Support'],
];

const SERVICES = [
  { icon:'🔗', title:'Network Design',       desc:'Enterprise LAN/WAN, structured cabling, wireless & continuous monitoring.' },
  { icon:'☁️', title:'Cloud Computing',      desc:'AWS, Azure & GCP migrations, architecture design, and full management.'   },
  { icon:'🛡️', title:'Cybersecurity',        desc:'Firewalls, pen-testing, endpoint protection & compliance audits.'         },
  { icon:'🔧', title:'IT Support',            desc:'24/7 helpdesk, on-site engineers and SLA-backed guaranteed response.'     },
  { icon:'🏗️', title:'Infrastructure',       desc:'Data centers, server racks, UPS systems & structured cabling builds.'     },
  { icon:'💻', title:'Software & Licensing', desc:'Microsoft 365, ERP systems, antivirus licensing, procurement & setup.'    },
];

// Each card is its own component so useFade is called at the top level (Rules of Hooks)
function ServiceCard({ icon, title, desc, delay }) {
  const ref = useFade(delay);
  return (
    <div ref={ref} className="card" style={{ padding: '28px 26px' }}>
      <div style={{
        width: 50, height: 50, borderRadius: 12,
        background: 'rgba(26,86,232,0.10)', border: '1px solid rgba(26,86,232,0.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22, marginBottom: 18,
      }}>
        {icon}
      </div>
      <h3 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:16, marginBottom:10 }}>
        {title}
      </h3>
      <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.75 }}>{desc}</p>
    </div>
  );
}

export default function HomePage() {
  const { dark } = useTheme();
  const statsRef  = useFade(0);
  const svcHdRef  = useFade(0);
  const ctaRef    = useFade(0);

  return (
    <div className="page-enter">

      {/* ── HERO ── */}
      <section
        className="bg-section"
        style={{
          backgroundImage: `url("${HERO_BG}")`,
          minHeight: '100vh',
          display: 'flex', alignItems: 'center',
          paddingTop: 100, paddingBottom: 80,
        }}
      >
        <div className="bg-overlay" style={{ background: dark ? 'rgba(6,12,24,0.78)' : 'rgba(6,12,24,0.65)' }} />
        <div className="inner">
          <div style={{ maxWidth: 740 }}>
            <div className="badge" style={{ marginBottom: 28, animation: 'fadeUp 0.5s ease both' }}>
              <span style={{
                width:7, height:7, borderRadius:'50%',
                background:'var(--sky)', animation:'pulse 2s infinite',
                display:'inline-block', flexShrink:0,
              }} />
              Trusted IT Partner — Kigali, Rwanda
            </div>

            <h1 style={{
              fontFamily:"'Bricolage Grotesque',sans-serif",
              fontSize:'clamp(38px,6.5vw,76px)',
              fontWeight:800, lineHeight:1.08, marginBottom:24, color:'#EFF3FF',
              animation:'fadeUp 0.5s 0.08s ease both',
            }}>
              Delivering{' '}
              <span style={{
                background:'linear-gradient(90deg,var(--blue),var(--gilt))',
                WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
              }}>
                Reliable
              </span>
              <br />IT Solutions<br />That Scale.
            </h1>

            <p style={{
              fontSize:18, color:'rgba(239,243,255,0.78)', lineHeight:1.8,
              maxWidth:520, marginBottom:40,
              animation:'fadeUp 0.5s 0.16s ease both',
            }}>
              Gold Pack Live powers businesses across East Africa with enterprise-grade
              infrastructure, cloud services, cybersecurity, and 24/7 managed support.
            </p>

            <div style={{ display:'flex', gap:14, flexWrap:'wrap', animation:'fadeUp 0.5s 0.24s ease both' }}>
              <Link to="/services" className="btn btn-primary">
                Explore Services
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path d="M2 7.5h11M8.5 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/partnership" className="btn btn-outline-light">Request Partnership</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAND — on bg image ── */}
      <section
        className="bg-section"
        style={{
          backgroundImage: `url("${STATS_BG}")`,
          padding: '72px var(--pad-x)',
        }}
      >
        <div className="bg-overlay" style={{ background:'rgba(6,12,28,0.82)' }} />
        <div className="inner">
          <div ref={statsRef} style={{
            display:'grid',
            gridTemplateColumns:'repeat(4,1fr)',
            gap:24, textAlign:'center',
          }}>
            {STATS.map(([num, lbl]) => (
              <div key={lbl} style={{
                padding:'28px 16px',
                borderRadius:12,
                background:'rgba(255,255,255,0.05)',
                border:'1px solid rgba(255,255,255,0.10)',
              }}>
                <div style={{
                  fontFamily:"'Bricolage Grotesque',sans-serif",
                  fontWeight:800, fontSize:40, color:'#EFF3FF', lineHeight:1,
                }}>
                  {num.replace(/\D+$/,'')}
                  <span style={{ color:'var(--gilt)' }}>{num.match(/\D+$/)?.[0]||''}</span>
                </div>
                <div style={{ fontSize:13, color:'rgba(239,243,255,0.65)', marginTop:6 }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:640px){.stats-row{grid-template-columns:1fr 1fr!important}}`}</style>
      </section>

      <hr className="divider" />

      {/* ── SERVICES TEASER ── */}
      <section className="section" style={{ background:'var(--bg2)' }}>
        <div className="inner">
          <div ref={svcHdRef} style={{ textAlign:'center', marginBottom:56 }}>
            <div className="label">Core Solutions</div>
            <h2 className="page-title">What We Deliver</h2>
            <p className="subtitle" style={{ margin:'0 auto' }}>
              End-to-end technology services designed for the modern enterprise.
            </p>
          </div>
          <div className="grid-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.title} {...s} delay={i * 0.07} />
            ))}
          </div>
          <div style={{ textAlign:'center', marginTop:40 }}>
            <Link to="/services" className="btn btn-outline">View All Services →</Link>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* ── CTA BAND — on bg image ── */}
      <section
        className="bg-section section-sm"
        style={{ backgroundImage:`url("${CTA_BG}")`, textAlign:'center' }}
      >
        <div className="bg-overlay" style={{ background:'rgba(5,10,24,0.80)' }} />
        <div className="inner">
          <div ref={ctaRef} style={{ maxWidth:640, margin:'0 auto' }}>
            <div className="label on-img">Get Started Today</div>
            <h2 style={{
              fontFamily:"'Bricolage Grotesque',sans-serif",
              fontWeight:800, fontSize:'clamp(22px,3.5vw,38px)',
              color:'#EFF3FF', marginBottom:16,
            }}>
              Ready to Transform Your IT Infrastructure?
            </h2>
            <p style={{ fontSize:16, color:'rgba(239,243,255,0.72)', lineHeight:1.8, marginBottom:32 }}>
              Talk to our engineers — no obligation, just clear advice on how we can help your business grow.
            </p>
            <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
              <Link to="/contact"     className="btn btn-primary">Contact Us</Link>
              <Link to="/partnership" className="btn btn-gold">Request Partnership</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
