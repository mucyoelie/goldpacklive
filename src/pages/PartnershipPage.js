import React, { useState } from 'react';
import { useFade } from '../hooks/useFade';
import PageHero from '../components/PageHero';

const PARTNERSHIP_TYPES = [
  'Technology Reseller / Distributor',
  'Cloud & Managed Services Partner',
  'System Integrator',
  'Government / Public Sector',
  'Training & Certification Partner',
  'Referral Partnership',
  'Other',
];

const REASONS = [
  { icon:'🌍', title:'Regional Reach',       desc:'Access the fast-growing Rwanda & East Africa market through our established client networks.' },
  { icon:'🏆', title:'Certified Team',       desc:'Cisco, Microsoft, and AWS certified engineers delivering reliable, high-quality implementations.' },
  { icon:'💰', title:'Competitive Margins',  desc:'Transparent pricing and attractive margins for resellers, referrers, and integrators.' },
  { icon:'📞', title:'Partner Support',      desc:'Named partner success manager, co-marketing opportunities, and joint bid support for tenders.' },
];

function ReasonItem({ reason, delay }) {
  const ref = useFade(delay);
  return (
    <div ref={ref} style={{ display:'flex', gap:16, marginBottom:24 }}>
      <div style={{
        width:50, height:50, flexShrink:0,
        background:'rgba(26,86,232,0.10)', border:'1px solid var(--border)',
        borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22,
      }}>
        {reason.icon}
      </div>
      <div>
        <div style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, marginBottom:6 }}>{reason.title}</div>
        <div style={{ fontSize:14, color:'var(--muted)', lineHeight:1.75 }}>{reason.desc}</div>
      </div>
    </div>
  );
}

export default function PartnershipPage() {
  const leftRef  = useFade(0);
  const rightRef = useFade(0.12);

  const [form, setForm]       = useState({ name:'', email:'', phone:'', company:'', type:'', message:'' });
  const [errors, setErrors]   = useState({});
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);

  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Full name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.company.trim()) e.company = 'Company name is required';
    if (!form.type)           e.type    = 'Please select a partnership type';
    if (!form.message.trim()) e.message = 'Please describe your proposal';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  const errStyle = { fontSize:12, color:'#F87171', marginTop:4, display:'block' };

  return (
    <div className="page-enter">
      <PageHero
        bgKey="partnership"
        label="Work With Us"
        title="Partner With Gold Pack Live"
        subtitle="We collaborate with vendors, resellers, system integrators, and enterprises. Tell us your vision and let's build something great together."
      />
      <hr className="divider" />
      <section className="section" style={{ background:'var(--bg2)' }}>
        <div className="inner">
          <div className="grid-2" style={{ gap:56, alignItems:'start' }}>

            <div ref={leftRef}>
              <h2 className="page-title" style={{ fontSize:'clamp(24px,3vw,34px)' }}>Why Partner With Us?</h2>
              <p style={{ fontSize:15, color:'var(--muted)', lineHeight:1.85, marginBottom:36 }}>
                Gold Pack Live is growing fast — and we bring our partners along for the journey.
                Whether you're a hardware vendor, cloud consultant, or IT services reseller, our
                programme is designed to make collaboration effortless and profitable.
              </p>
              {REASONS.map((r,i) => <ReasonItem key={r.title} reason={r} delay={i*0.08} />)}
            </div>

            <div ref={rightRef} style={{
              background:'var(--bg3)', border:'1px solid var(--border)',
              borderRadius:18, padding:'40px 36px',
            }}>
              <h3 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:22, marginBottom:28 }}>
                Submit Your Proposal
              </h3>

              {sent ? (
                <div style={{ textAlign:'center', padding:'20px 0' }}>
                  <div style={{ fontSize:60, marginBottom:18 }}>✅</div>
                  <h3 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:22, marginBottom:12 }}>
                    Request Received!
                  </h3>
                  <p style={{ fontSize:15, color:'var(--muted)', lineHeight:1.8, marginBottom:28 }}>
                    Thank you — your partnership request has been received!<br/>
                    Our team will respond within 2 business days.
                  </p>
                  <button className="btn btn-outline" onClick={() => { setSent(false); setForm({ name:'',email:'',phone:'',company:'',type:'',message:'' }); setErrors({}); }}>
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid-2" style={{ gap:16 }}>
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input className="form-input" name="name" value={form.name} onChange={update} placeholder="John Doe"/>
                      {errors.name && <span style={errStyle}>{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input className="form-input" name="email" type="email" value={form.email} onChange={update} placeholder="john@company.com"/>
                      {errors.email && <span style={errStyle}>{errors.email}</span>}
                    </div>
                  </div>
                  <div className="grid-2" style={{ gap:16 }}>
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input className="form-input" name="phone" value={form.phone} onChange={update} placeholder="+250 7XX XXX XXX"/>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company Name *</label>
                      <input className="form-input" name="company" value={form.company} onChange={update} placeholder="Acme Corp"/>
                      {errors.company && <span style={errStyle}>{errors.company}</span>}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Partnership Type *</label>
                    <select className="form-input" name="type" value={form.type} onChange={update}>
                      <option value="">Select an option…</option>
                      {PARTNERSHIP_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.type && <span style={errStyle}>{errors.type}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message / Proposal *</label>
                    <textarea className="form-input" name="message" value={form.message} onChange={update} style={{ minHeight:120 }} placeholder="Tell us about your company and how you'd like to collaborate…"/>
                    {errors.message && <span style={errStyle}>{errors.message}</span>}
                  </div>
                  <button className="btn btn-primary" type="submit" style={{ width:'100%', justifyContent:'center', opacity:loading?0.7:1, cursor:loading?'not-allowed':'pointer' }} disabled={loading}>
                    {loading ? 'Submitting…' : 'Submit Partnership Request'}
                    {!loading && (
                      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                        <path d="M2 7.5h11M8.5 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                  <p style={{ fontSize:12, color:'var(--muted)', textAlign:'center', marginTop:14 }}>
                    Your information is confidential and used only for partnership evaluation.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
