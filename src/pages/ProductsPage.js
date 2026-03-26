import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFade } from '../hooks/useFade';
import PageHero from '../components/PageHero';

const PRODUCTS = [
  { emoji:'🖥️', tag:'Servers',      name:'Dell PowerEdge R750',       desc:'2U rack server, Intel Xeon Scalable, up to 3TB RAM. Enterprise data center powerhouse.' },
  { emoji:'💻', tag:'Laptops',      name:'HP EliteBook 840 G10',       desc:'Business laptop, 13th Gen Core i7, 16GB RAM, enterprise security & MIL-SPEC durability.' },
  { emoji:'🖱️', tag:'Workstations', name:'Lenovo ThinkStation P360',   desc:'High-performance tower for CAD, rendering, and engineering. NVIDIA RTX ready.' },
  { emoji:'📡', tag:'Networking',   name:'Cisco Catalyst 9200',        desc:'Stackable access switch, 24/48 ports, PoE+, advanced security & IoT readiness.' },
  { emoji:'🌐', tag:'Routers',      name:'MikroTik CCR2004',           desc:'Cloud Core Router, 4-core ARM Cortex-A72, 4GB RAM, 25G SFP+ interfaces.' },
  { emoji:'📶', tag:'Wireless',     name:'Ubiquiti UniFi AP Pro',      desc:'Wi-Fi 6 enterprise AP, 5.4 Gbps throughput, ideal for high-density deployments.' },
  { emoji:'🔌', tag:'UPS',          name:'APC Smart-UPS 3000VA',      desc:'Line-interactive UPS with pure sine wave output. Protects servers and critical equipment.' },
  { emoji:'💾', tag:'Storage',      name:'Synology DS1621+',           desc:'6-bay NAS for businesses. Reliable on-premise storage with backup, sync & surveillance.' },
  { emoji:'🖥️', tag:'Servers',      name:'HP ProLiant DL360 G10',     desc:'1U rack server, dual Xeon, optimised for virtualisation and cloud workloads.' },
  { emoji:'📡', tag:'Networking',   name:'Ubiquiti EdgeSwitch 48',    desc:'48-port managed switch, PoE, advanced Layer 2/3 features for SMB networks.' },
  { emoji:'💻', tag:'Laptops',      name:'Lenovo ThinkPad X1 Carbon', desc:'Ultra-light, Core i7, 16GB, military-grade durability and all-day battery.' },
  { emoji:'🌐', tag:'Routers',      name:'Cisco ISR 4331',            desc:'Integrated services router for branch offices — SD-WAN ready with modular expansion.' },
];

function ProductCard({ product }) {
  const ref = useFade(0);
  return (
    <div ref={ref} className="card" style={{ overflow:'hidden' }}>
      <div style={{
        height:148, display:'flex', alignItems:'center', justifyContent:'center',
        fontSize:52,
        background:'linear-gradient(135deg,rgba(26,86,232,0.07),rgba(212,147,10,0.05))',
        borderBottom:'1px solid var(--border)',
      }}>
        {product.emoji}
      </div>
      <div style={{ padding:'18px 20px' }}>
        <span style={{
          display:'inline-block', padding:'3px 10px',
          background:'rgba(212,147,10,0.10)', border:'1px solid rgba(212,147,10,0.22)',
          color:'var(--gilt)', fontSize:10, fontWeight:700,
          letterSpacing:1.5, textTransform:'uppercase',
          borderRadius:4, marginBottom:10,
        }}>
          {product.tag}
        </span>
        <h3 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:15, marginBottom:8 }}>
          {product.name}
        </h3>
        <p style={{ fontSize:13, color:'var(--muted)', lineHeight:1.75 }}>{product.desc}</p>
        <Link to="/contact" style={{
          display:'inline-flex', alignItems:'center', gap:6,
          marginTop:14, fontSize:13, color:'var(--sky)',
          fontWeight:600, textDecoration:'none',
        }}>
          Get a Quote →
        </Link>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [filter, setFilter] = useState('All');
  const tags     = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.tag)))];
  const filtered = filter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.tag === filter);

  return (
    <div className="page-enter">
      <PageHero
        bgKey="products"
        label="Hardware & Equipment"
        title="Products We Supply & Deploy"
        subtitle="Official distributor of leading global brands. All products come with warranty, professional installation, and post-sales support."
      />
      <hr className="divider" />
      <section className="section" style={{ background:'var(--bg2)' }}>
        <div className="inner">
          {/* Filter tabs */}
          <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:44 }}>
            {tags.map(t => (
              <button key={t} onClick={() => setFilter(t)} style={{
                padding:'8px 20px', borderRadius:100,
                background: filter===t ? 'var(--blue)' : 'var(--bg3)',
                border:`1px solid ${filter===t ? 'var(--blue)' : 'var(--border)'}`,
                color: filter===t ? '#fff' : 'var(--muted)',
                fontSize:13, fontWeight:600, cursor:'pointer',
                transition:'all 0.2s ease',
              }}>
                {t}
              </button>
            ))}
          </div>
          <div className="grid-4">
            {filtered.map(p => <ProductCard key={p.name} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
