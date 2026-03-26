import React, { useState } from 'react';
import { useFade } from '../hooks/useFade';
import PageHero from '../components/PageHero';

const INFO_ITEMS = [
  { icon:'📍', label:'Office Address', value:'Makuza Peace Plaza, Kigali, Rwanda' },
  { icon:'📞', label:'Phone',          value:'(+250) 783 455 279'                 },
  { icon:'✉️', label:'Email',          value:'info@goldpacklive.com'               },
  { icon:'⏰', label:'Business Hours', value:'Mon–Fri 8am–6pm  |  Sat 9am–1pm'   },
];

function InfoCard({ item, delay }) {
  const ref = useFade(delay);
  return (
    <div ref={ref} style={{
      display:'flex', alignItems:'flex-start', gap:16,
      padding:'18px 22px',
      background:'var(--card)', border:'1px solid var(--border)',
      borderRadius:12, marginBottom:14,
    }}>
      <div style={{
        width:44, height:44, borderRadius:10, flexShrink:0,
        background:'rgba(26,86,232,0.10)',
        display:'flex', alignItems:'center', justifyContent:'center', fontSize:18,
      }}>
        {item.icon}
      </div>
      <div>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', color:'var(--muted)', marginBottom:4 }}>
          {item.label}
        </div>
        <div style={{ fontWeight:500 }}>{item.value}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const formRef = useFade(0.12);
  const mapRef  = useFade(0.28);

  const [form, setForm]       = useState({ name:'', email:'', subject:'', message:'' });
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);

  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="page-enter">
      <PageHero
        bgKey="contact"
        label="Get In Touch"
        title="We'd Love to Hear From You"
        subtitle="Reach out for a free consultation, product quote, or any technology question. Our team responds within 24 hours."
      />
      <hr className="divider" />
      <section className="section" style={{ background:'var(--bg2)' }}>
        <div className="inner">
          <div className="grid-2" style={{ gap:52, alignItems:'start' }}>

            {/* LEFT — info cards + map */}
            <div>
              {INFO_ITEMS.map((item,i) => <InfoCard key={item.label} item={item} delay={i*0.07} />)}
              <div ref={mapRef} style={{ borderRadius:14, overflow:'hidden', border:'1px solid var(--border)', marginTop:8 }}>
                <iframe
                  title="Gold Pack Live — Makuza Peace Plaza, Kigali"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.5294931496!2d30.058801!3d-1.9440892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca7875d2d4d6b%3A0x8e4e5e3d2e7e5e3d!2sMakuza%20Peace%20Plaza!5e0!3m2!1sen!2srw!4v1700000000000!5m2!1sen!2srw"
                  width="100%" height="220"
                  style={{ border:0, display:'block' }}
                  allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* RIGHT — form */}
            <div ref={formRef} style={{
              background:'var(--bg3)', border:'1px solid var(--border)',
              borderRadius:18, padding:'40px 36px',
            }}>
              <h3 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:22, marginBottom:28 }}>
                Send a Message
              </h3>
              {sent ? (
                <div style={{ textAlign:'center', padding:'20px 0' }}>
                  <div style={{ fontSize:56, marginBottom:18 }}>📩</div>
                  <h3 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:20, marginBottom:12 }}>Message Sent!</h3>
                  <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.8, marginBottom:24 }}>
                    Thank you for reaching out.<br/>We'll get back to you within 24 hours.
                  </p>
                  <button className="btn btn-outline" onClick={() => { setSent(false); setForm({ name:'',email:'',subject:'',message:'' }); }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid-2" style={{ gap:16 }}>
                    <div className="form-group">
                      <label className="form-label">Your Name *</label>
                      <input className="form-input" name="name" value={form.name} onChange={update} required placeholder="Full Name"/>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input className="form-input" name="email" type="email" value={form.email} onChange={update} required placeholder="you@email.com"/>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input className="form-input" name="subject" value={form.subject} onChange={update} placeholder="How can we help?"/>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message *</label>
                    <textarea className="form-input" name="message" value={form.message} onChange={update} required style={{ minHeight:130 }} placeholder="Describe your inquiry or requirements…"/>
                  </div>
                  <button className="btn btn-primary" type="submit" style={{ width:'100%', justifyContent:'center', opacity:loading?0.7:1, cursor:loading?'not-allowed':'pointer' }} disabled={loading}>
                    {loading ? 'Sending…' : 'Send Message'}
                    {!loading && (
                      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                        <path d="M2 7.5h11M8.5 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
