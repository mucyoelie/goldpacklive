import React from 'react';
import { Link } from 'react-router-dom';
import { useFade } from '../hooks/useFade';
import PageHero from '../components/PageHero';

const SERVICES = [
  { icon:'🔗', color:'#1A56E8', title:'Network Design & Management',
    desc:'End-to-end LAN/WAN design, structured cabling, wireless networks, SD-WAN, and ongoing performance monitoring. We ensure your connectivity is fast, secure, and fully redundant.',
    features:['Site surveys & capacity planning','Cisco & MikroTik deployments','24/7 network monitoring','VLAN & QoS configuration'] },
  { icon:'☁️', color:'#0EA5E9', title:'Cloud Computing',
    desc:'Migrate to AWS, Azure, or Google Cloud. We architect, deploy, and manage scalable cloud environments that reduce CAPEX while improving resilience and team collaboration.',
    features:['Cloud migration strategy','Hybrid & multi-cloud setup','Cost optimisation','Backup & disaster recovery'] },
  { icon:'🛡️', color:'#7C3AED', title:'Cybersecurity & Protection',
    desc:'Comprehensive security posture management including firewall deployment, endpoint protection, penetration testing, compliance audits, and staff awareness training.',
    features:['Firewall & UTM setup','Endpoint protection','Penetration testing','Security awareness training'] },
  { icon:'🔧', color:'#059669', title:'Technical Support & Maintenance',
    desc:'SLA-backed 24/7 helpdesk, on-site engineer dispatch, and preventive maintenance programs that keep your systems running at peak performance year-round.',
    features:['4-hour SLA response','Remote & on-site support','Preventive maintenance','IT asset management'] },
  { icon:'🏗️', color:'#D97706', title:'IT Infrastructure Deployment',
    desc:'Full-scale data center builds, server rack installations, structured cabling, UPS systems, and power management for new facilities or major expansions.',
    features:['Data center design','Server & rack installation','Structured cabling','UPS & power management'] },
  { icon:'💻', color:'#DB2777', title:'Software & Licensing',
    desc:'Microsoft 365, ERP systems, antivirus and security licensing, with end-to-end procurement, deployment, user onboarding, and ongoing licence management.',
    features:['Microsoft 365 & Teams','ERP implementation','Licence management','User training & support'] },
];

function ServiceCard({ service }) {
  const ref = useFade(0);
  return (
    <div ref={ref} className="card" style={{ padding:'36px' }}>
      <div className="service-inner" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:40, alignItems:'start' }}>
        <div>
          <div style={{
            width:56, height:56, borderRadius:14, marginBottom:20,
            background:`${service.color}18`, border:`1px solid ${service.color}30`,
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:26,
          }}>
            {service.icon}
          </div>
          <h3 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:22, marginBottom:14 }}>
            {service.title}
          </h3>
          <p style={{ fontSize:15, color:'var(--muted)', lineHeight:1.85 }}>{service.desc}</p>
        </div>
        <div>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--gold)', marginBottom:16 }}>
            Key Deliverables
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            {service.features.map(f => (
              <div key={f} style={{
                display:'flex', alignItems:'center', gap:10,
                padding:'10px 14px', background:'var(--bg3)',
                border:'1px solid var(--border)', borderRadius:9, fontSize:13,
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="7" fill="rgba(26,86,232,0.15)"/>
                  <path d="M4 7l2.5 2.5L10 4" stroke="#4B8EF8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div className="page-enter">
      <PageHero
        bgKey="services"
        label="Our Services"
        title="Comprehensive IT Solutions for Every Need"
        subtitle="From design to deployment to daily support — we cover every dimension of your technology requirements."
        cta={[
          <Link key="c" to="/contact"     className="btn btn-primary">Get a Free Consultation</Link>,
          <Link key="p" to="/partnership" className="btn btn-outline-light">Become a Partner</Link>,
        ]}
      />
      <hr className="divider" />
      <section className="section" style={{ background:'var(--bg2)' }}>
        <div className="inner" style={{ display:'flex', flexDirection:'column', gap:28 }}>
          {SERVICES.map(s => <ServiceCard key={s.title} service={s} />)}
        </div>
      </section>
    </div>
  );
}
