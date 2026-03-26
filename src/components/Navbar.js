import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import Logo from './Logo';

const NAV_LINKS = [
  { to:'/',            label:'Home'        },
  { to:'/about',       label:'About'       },
  { to:'/services',    label:'Services'    },
  { to:'/products',    label:'Products'    },
  { to:'/partnership', label:'Partnership' },
  { to:'/contact',     label:'Contact'     },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:200,
        height:68,
        backdropFilter:'blur(18px)', WebkitBackdropFilter:'blur(18px)',
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition:'background 0.3s ease, border-color 0.3s ease',
      }}>
        {/* Use .inner for consistent max-width */}
        <div className="inner" style={{
          height:'100%',
          display:'flex', alignItems:'center', justifyContent:'space-between',
        }}>
          <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none' }}>
            <Logo size={36}/>
            <span style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:800, fontSize:18, color:'var(--text)' }}>
              Gold Pack <span style={{ color:'var(--gold)' }}>Live</span>
            </span>
          </Link>

          <ul className="desktop-nav" style={{ display:'flex', gap:28, listStyle:'none', alignItems:'center', margin:0, padding:0 }}>
            {NAV_LINKS.map(link => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to==='/'} style={({ isActive }) => ({
                  fontSize:14, fontWeight: isActive?700:500,
                  color: isActive?'var(--gold)':'var(--muted)',
                  textDecoration:'none', transition:'color 0.2s ease',
                })}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            {/* Theme toggle */}
            <button onClick={toggle} aria-label="Toggle dark/light mode" style={{
              width:46, height:26, borderRadius:100,
              background: dark ? 'rgba(26,86,232,0.25)' : 'rgba(212,147,10,0.15)',
              border:'1.5px solid var(--border)',
              cursor:'pointer', position:'relative',
              transition:'background 0.3s ease', flexShrink:0,
            }}>
              <span style={{
                position:'absolute', top:3,
                left: dark ? 'calc(100% - 21px)' : 3,
                width:18, height:18, borderRadius:'50%',
                background: dark ? 'var(--sky)' : 'var(--gold)',
                transition:'left 0.25s ease',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:10, lineHeight:1,
              }}>
                {dark ? '🌙' : '☀️'}
              </span>
            </button>

            <Link to="/partnership" className="btn btn-gold" style={{ padding:'9px 18px', fontSize:13 }}>
              Partner With Us
            </Link>

            <button className="hamburger-btn" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu" style={{
              display:'none', flexDirection:'column', gap:5,
              background:'none', border:'none', cursor:'pointer', padding:4,
            }}>
              {[0,1,2].map(i => (
                <span key={i} style={{
                  display:'block', width:22, height:2,
                  background:'var(--text)', borderRadius:2,
                  transition:'transform 0.3s ease, opacity 0.3s ease',
                  transform: menuOpen
                    ? i===0 ? 'rotate(45deg) translate(5px,5px)'
                    : i===2 ? 'rotate(-45deg) translate(5px,-5px)'
                    : 'none' : 'none',
                  opacity: menuOpen && i===1 ? 0 : 1,
                }}/>
              ))}
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div style={{
          position:'fixed', top:68, left:0, right:0, zIndex:199,
          background:'var(--nav-bg)', backdropFilter:'blur(18px)', WebkitBackdropFilter:'blur(18px)',
          borderBottom:'1px solid var(--border)', padding:'16px var(--pad-x) 24px',
          animation:'fadeUp 0.25s ease',
        }}>
          {NAV_LINKS.map(link => (
            <NavLink key={link.to} to={link.to} end={link.to==='/'} style={({ isActive }) => ({
              display:'block', padding:'13px 0',
              borderBottom:'1px solid var(--border)',
              fontSize:16, fontWeight: isActive?700:400,
              color: isActive?'var(--gold)':'var(--text)',
              textDecoration:'none',
            })}>
              {link.label}
            </NavLink>
          ))}
          <div style={{ marginTop:20 }}>
            <Link to="/partnership" className="btn btn-gold" style={{ width:'100%', justifyContent:'center' }}>
              Partner With Us
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
