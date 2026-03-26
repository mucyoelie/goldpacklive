import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useFade } from '../hooks/useFade';
import PageHero from '../components/PageHero';

const VALUES_BG = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1800&q=80';

const VALUES = [
  { icon:'🎯', title:'Mission',    desc:'To empower businesses through innovative, reliable, and cost-effective IT solutions tailored to East Africa.' },
  { icon:'🔭', title:'Vision',     desc:'To become the leading technology solutions provider in Rwanda and across the region by 2030.' },
  { icon:'🤝', title:'Integrity',  desc:'Transparent, long-term relationships with every client — no hidden costs, no quality compromises.' },
  { icon:'⚡', title:'Innovation', desc:'Continuously adopting cutting-edge technologies to keep our clients ahead of the competition.' },
  { icon:'🌍', title:'Impact',     desc:'Driving digital transformation for SMEs, enterprises, and government institutions across East Africa.' },
  { icon:'🏆', title:'Excellence', desc:'Certified engineers delivering world-class service with meticulous attention to every project detail.' },
];

const REASONS = [
  'ISO-aligned service delivery framework',
  'Certified Cisco, Microsoft & AWS engineers',
  'Official hardware distributor — servers, networking & more',
  '100% local support with global standards',
  'Transparent SLAs and guaranteed response times',
  'Dedicated post-deployment support & maintenance',
];

function ValueCard({ icon, title, desc, delay }) {
  const ref = useFade(delay);
  return (
    <div ref={ref} className="card-glass" style={{ padding:'28px 26px', color:'#EFF3FF' }}>
      <div style={{ fontSize:32, marginBottom:16 }}>{icon}</div>
      <h3 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:17, marginBottom:10, color:'#EFF3FF' }}>
        {title}
      </h3>
      <p style={{ fontSize:14, color:'rgba(239,243,255,0.70)', lineHeight:1.8 }}>{desc}</p>
    </div>
  );
}

export default function AboutPage() {
  const { dark } = useTheme();
  const leftRef  = useFade(0);
  const rightRef = useFade(0.12);
  const hdRef    = useFade(0);

  return (
    <div className="page-enter">
      <PageHero
        bgKey="about"
        label="Who We Are"
        title="Technology Partnerships Built to Last"
        subtitle="Gold Pack Live is a full-spectrum IT solutions company headquartered in Kigali, Rwanda, delivering world-class technology to SMEs, enterprises, and government institutions."
      />

      <hr className="divider" />

      {/* Story section */}
      <section className="section" style={{ background:'var(--bg2)' }}>
        <div className="inner">
          <div className="grid-2" style={{ gap:56, alignItems:'center' }}>

            <div ref={leftRef}>
              <div className="label">Our Story</div>
              <h2 className="page-title">From Kigali to the Region</h2>
              <p style={{ fontSize:15, color:'var(--muted)', lineHeight:1.9, marginBottom:24 }}>
                Founded with a clear mandate — to bridge the technology gap in East Africa — Gold Pack Live
                has grown into a trusted name for network design, cloud deployments, and enterprise hardware
                procurement across Rwanda and beyond.
              </p>
              <p style={{ fontSize:15, color:'var(--muted)', lineHeight:1.9, marginBottom:36 }}>
                We are the single point of contact for your entire technology journey: from initial
                consultation and infrastructure design, through deployment and training, to ongoing
                managed services and round-the-clock support.
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {REASONS.map((r) => (
                  <div key={r} style={{ display:'flex', alignItems:'center', gap:12 }}>
                    <div style={{
                      width:20, height:20, borderRadius:'50%', flexShrink:0,
                      background:'rgba(26,86,232,0.15)', border:'1px solid rgba(26,86,232,0.30)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                    }}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2.5 2.5L8 2.5" stroke="#4B8EF8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span style={{ fontSize:14 }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats panel */}
            <div ref={rightRef} style={{
              background: dark ? 'linear-gradient(135deg,#0D1E40,#111E35)' : 'linear-gradient(135deg,#E8EEFF,#F0F4FF)',
              border:'1px solid var(--border)', borderRadius:20,
              padding:'36px 32px', position:'relative', overflow:'hidden',
            }}>
              <div style={{
                position:'absolute', top:-50, right:-50, width:180, height:180, borderRadius:'50%',
                background:'radial-gradient(circle,rgba(26,86,232,0.25),transparent 70%)',
                pointerEvents:'none',
              }} />
              <div style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:800, fontSize:48, color:'var(--gilt)', marginBottom:4 }}>150+</div>
              <div style={{ fontSize:14, color:'var(--muted)', marginBottom:28 }}>Satisfied clients across the region</div>
              {[
                ['🖥️','Enterprise Clients','40+'],
                ['🏛️','Government Projects','15+'],
                ['🌍','Countries Reached','6+'],
              ].map(([icon,label,n]) => (
                <div key={label} style={{
                  display:'flex', justifyContent:'space-between', alignItems:'center',
                  padding:'14px 0', borderTop:'1px solid var(--border)',
                }}>
                  <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                    <span style={{ fontSize:20 }}>{icon}</span>
                    <span style={{ fontSize:14, color:'var(--muted)' }}>{label}</span>
                  </div>
                  <span style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, color:'var(--sky)' }}>{n}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values — on bg image */}
      <section
        className="bg-section section"
        style={{ backgroundImage:`url("${VALUES_BG}")` }}
      >
        <div className="bg-overlay" />
        <div className="inner">
          <div ref={hdRef} style={{ textAlign:'center', marginBottom:52 }}>
            <div className="label on-img">Our Values</div>
            <h2 className="page-title on-img">What Drives Everything We Do</h2>
          </div>
          <div className="grid-3">
            {VALUES.map((v, i) => (
              <ValueCard key={v.title} {...v} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
