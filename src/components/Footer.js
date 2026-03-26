import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import Logo from './Logo';

export default function Footer() {
  const { dark } = useTheme();
  const navigate = useNavigate();

  const companyLinks = [
    { label:'About Us',    to:'/about'       },
    { label:'Services',    to:'/services'    },
    { label:'Products',    to:'/products'    },
    { label:'Partnership', to:'/partnership' },
    { label:'Contact',     to:'/contact'     },
  ];
  const serviceLinks = [
    { label:'Network Design',  to:'/services' },
    { label:'Cloud Computing', to:'/services' },
    { label:'Cybersecurity',   to:'/services' },
    { label:'IT Support',      to:'/services' },
    { label:'Infrastructure',  to:'/services' },
  ];
  const contactInfo = [
    '📍  Makuza Peace Plaza, Kigali',
    '📞  (+250) 783 455 279',
    '✉️  info@goldpacklive.com',
    '⏰  Mon–Fri: 8am – 6pm',
  ];

  const linkBtn = {
    display:'block', width:'100%', textAlign:'left',
    fontSize:14, color:'#7A93C8', marginBottom:10,
    background:'none', border:'none', cursor:'pointer', padding:0,
    transition:'color 0.2s ease',
  };

  return (
    <footer style={{ background: dark?'#050C1A':'#0A1628', borderTop:'1px solid var(--border)', padding:'64px var(--pad-x) 28px' }}>
      {/* Use .inner for consistent alignment */}
      <div className="inner">
        <div className="footer-grid" style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1.3fr', gap:48, marginBottom:48 }}>

          {/* Brand */}
          <div>
            <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:16, textDecoration:'none' }}>
              <Logo size={36}/>
              <span style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:800, fontSize:18, color:'#EFF3FF' }}>
                Gold Pack <span style={{ color:'var(--gold)' }}>Live</span>
              </span>
            </Link>
            <p style={{ fontSize:14, color:'#7A93C8', lineHeight:1.8, maxWidth:260 }}>
              Enterprise IT solutions, hardware supply, and managed services for businesses across Rwanda and East Africa.
            </p>
            <div style={{ display:'flex', gap:10, marginTop:20 }}>
              {['🔗','🐦','📘','📸'].map((icon,i) => (
                <button key={i} aria-label={`Social ${i+1}`} style={{
                  width:38, height:38, borderRadius:9,
                  background:'rgba(255,255,255,0.05)',
                  border:'1px solid rgba(75,142,248,0.18)',
                  cursor:'pointer', fontSize:15,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transition:'all 0.2s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background='rgba(26,86,232,0.2)'; e.currentTarget.style.borderColor='#4B8EF8'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor='rgba(75,142,248,0.18)'; }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <div style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:13, color:'#EFF3FF', marginBottom:16 }}>Company</div>
            {companyLinks.map(l => (
              <button key={l.label} onClick={() => navigate(l.to)} style={linkBtn}
                onMouseEnter={e => e.currentTarget.style.color='#EFF3FF'}
                onMouseLeave={e => e.currentTarget.style.color='#7A93C8'}
              >{l.label}</button>
            ))}
          </div>

          {/* Services */}
          <div>
            <div style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:13, color:'#EFF3FF', marginBottom:16 }}>Services</div>
            {serviceLinks.map(l => (
              <button key={l.label} onClick={() => navigate(l.to)} style={linkBtn}
                onMouseEnter={e => e.currentTarget.style.color='#EFF3FF'}
                onMouseLeave={e => e.currentTarget.style.color='#7A93C8'}
              >{l.label}</button>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:13, color:'#EFF3FF', marginBottom:16 }}>Contact</div>
            {contactInfo.map(item => (
              <div key={item} style={{ fontSize:13, color:'#7A93C8', marginBottom:10 }}>{item}</div>
            ))}
            <div style={{ marginTop:16 }}>
              <Link to="/partnership" className="btn btn-gold" style={{ padding:'9px 18px', fontSize:13 }}>Partner With Us</Link>
            </div>
          </div>
        </div>

        <div style={{ height:1, background:'linear-gradient(90deg,transparent,rgba(75,142,248,0.15),transparent)', marginBottom:24 }}/>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
          <span style={{ fontSize:13, color:'#7A93C8' }}>© {new Date().getFullYear()} Gold Pack Live. All rights reserved.</span>
          <div style={{ display:'flex', gap:24 }}>
            {['Privacy Policy','Terms of Service','Cookie Policy'].map(t => (
              <a key={t} href="#top" style={{ fontSize:13, color:'#7A93C8', textDecoration:'none' }}>{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
