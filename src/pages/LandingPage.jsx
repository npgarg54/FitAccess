import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Star, Zap, Smartphone, Globe, Check,
  MapPin, ShoppingBag, QrCode, Shield, Clock, Users,
  TrendingUp, Award, Dumbbell, Heart, Coffee, ChevronDown,
  Play, Wifi, Bike, PersonStanding
} from 'lucide-react';

/* ── tiny helpers ──────────────────────────────── */
const AccentTag = ({ children }) => (
  <span style={{
    display: 'inline-block', fontSize: '0.8rem', fontWeight: 700,
    letterSpacing: '3px', color: 'var(--accent-primary)',
    textTransform: 'uppercase', marginBottom: '12px'
  }}>{children}</span>
);

const SectionHeader = ({ tag, title, subtitle }) => (
  <div style={{ textAlign: 'center', marginBottom: '56px' }}>
    {tag && <AccentTag>{tag}</AccentTag>}
    <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '14px' }}>{title}</h2>
    {subtitle && <p style={{ color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.75 }}>{subtitle}</p>}
  </div>
);

const sec = (bg) => ({
  padding: '96px 32px',
  background: bg || 'transparent',
});

const inner = {
  maxWidth: '1200px',
  margin: '0 auto',
};

/* ── Component ─────────────────────────────────── */
export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div>

      {/* ══════════════════════════════════════
          1. HERO
      ══════════════════════════════════════ */}
      <section style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '80px 32px',
        position: 'relative', overflow: 'hidden',
        background: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920) center/cover no-repeat',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.7) 60%, rgba(16,185,129,0.12) 100%)' }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '24px', padding: '6px 16px', marginBottom: '28px', fontSize: '0.82rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent-primary)', display: 'inline-block' }} />
            500+ partner gyms · 3 countries
          </div>

          <h1 className="animate-fade-in" style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', fontWeight: 800, lineHeight: 1.05, color: '#fff', marginBottom: '24px' }}>
            THE FUTURE OF<br />
            <span style={{ background: 'linear-gradient(90deg, #10b981, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>FITNESS ACCESS.</span>
          </h1>

          <p className="animate-fade-in delay-100" style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '560px', margin: '0 auto 44px', lineHeight: 1.8 }}>
            One membership, infinite possibilities. Access premium gyms anywhere with a simple QR code scan.
          </p>

          <div className="animate-fade-in delay-200" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/memberships" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1.05rem' }}>
              Start Your Journey <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
            <Link to="/locations" className="btn btn-outline" style={{ padding: '14px 32px', fontSize: '1.05rem', borderColor: 'rgba(255,255,255,0.2)', color: '#fff' }}>
              <MapPin size={16} style={{ marginRight: '8px' }} /> Find Locations
            </Link>
          </div>

          {/* scroll hint */}
          <div style={{ position: 'absolute', bottom: '-60px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>
            <span>Scroll to explore</span>
            <ChevronDown size={18} style={{ animation: 'bounce 1.8s infinite' }} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          2. STATS BAR
      ══════════════════════════════════════ */}
      <section style={{ background: 'var(--bg-secondary)', padding: '48px 32px' }}>
        <div style={{ ...inner, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[
            { value: '500+',  label: 'Partner Gyms'      },
            { value: '3',     label: 'Countries'          },
            { value: '50K+',  label: 'Active Members'     },
            { value: '4.9★',  label: 'Average Rating'     },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--accent-primary)', lineHeight: 1 }}>{s.value}</div>
              <div style={{ color: 'var(--text-secondary)', marginTop: '6px', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          3. HOW IT WORKS
      ══════════════════════════════════════ */}
      <section id="how-it-works" style={sec()}>
        <div style={inner}>
          <SectionHeader tag="Simple Process" title={<>HOW IT <span className="text-gradient">WORKS</span></>} subtitle="Three simple steps to unlock access to thousands of gyms globally." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px' }}>
            {[
              { icon: <Smartphone size={32} />, step: '01', title: 'Choose Your Plan', desc: 'Sign up and pick a membership tier that fits your lifestyle and training goals.' },
              { icon: <Globe size={32} />,      step: '02', title: 'Find a Location',  desc: 'Browse our map to discover 500+ partner gyms in your neighbourhood or city.' },
              { icon: <QrCode size={32} />,     step: '03', title: 'Show Your QR',     desc: 'Open the dashboard, show your QR code at the desk, and walk straight in.' },
            ].map((s, i) => (
              <div key={i} className="glass-panel hover-card" style={{ padding: '40px 32px', textAlign: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '20px', right: '24px', fontSize: '3rem', fontWeight: 800, color: 'rgba(16,185,129,0.08)', lineHeight: 1 }}>{s.step}</div>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--accent-primary)' }}>{s.icon}</div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', fontWeight: 700 }}>{s.title}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          4. FEATURES / WHY CHOOSE US
      ══════════════════════════════════════ */}
      <section style={sec('var(--bg-secondary)')}>
        <div style={{ ...inner, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>
          {/* Left: image mockup */}
          <div style={{ position: 'relative' }}>
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=700"
              alt="Gym training"
              style={{ width: '100%', borderRadius: '20px', objectFit: 'cover', maxHeight: '480px' }}
            />
            {/* floating badge */}
            <div style={{
              position: 'absolute', bottom: '24px', left: '24px',
              background: 'rgba(15,23,42,0.92)', border: '1px solid var(--glass-border)',
              borderRadius: '14px', padding: '16px 20px', backdropFilter: 'blur(12px)',
              display: 'flex', alignItems: 'center', gap: '12px'
            }}>
              <div style={{ background: 'rgba(16,185,129,0.15)', padding: '10px', borderRadius: '10px', color: 'var(--accent-primary)' }}><Shield size={20} /></div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Verified Access</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>QR scanned & confirmed</div>
              </div>
            </div>
          </div>

          {/* Right: feature list */}
          <div>
            <AccentTag>Why fitAccess</AccentTag>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, marginBottom: '16px', lineHeight: 1.15 }}>
              TRAIN <span className="text-gradient">ANYWHERE.</span><br />ONE MEMBERSHIP.
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '36px', lineHeight: 1.8 }}>
              fitAccess breaks down the barriers of traditional gym memberships — no long contracts, no single-location lock-in. Just pure, flexible access.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { icon: <Zap size={20} />,         title: 'Instant QR Access',         desc: 'No membership cards. Just your phone and your QR code.' },
                { icon: <Globe size={20} />,        title: 'Multi-City Coverage',       desc: 'Use your membership at gyms in different cities & countries.' },
                { icon: <Shield size={20} />,       title: 'Secure & Verified',         desc: 'Each QR code refreshes every 30 seconds for maximum security.' },
                { icon: <Users size={20} />,        title: 'Guest Passes',              desc: 'Bring friends along with monthly guest pass allowances.' },
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ background: 'rgba(16,185,129,0.12)', padding: '10px', borderRadius: '10px', color: 'var(--accent-primary)', flexShrink: 0 }}>{f.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: '2px' }}>{f.title}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          5. MEMBERSHIP PLANS
      ══════════════════════════════════════ */}
      <section id="memberships" style={sec()}>
        <div style={inner}>
          <SectionHeader tag="Pricing" title={<>CHOOSE YOUR <span className="text-gradient">TIER</span></>} subtitle="Flexible plans designed for every kind of athlete. No hidden fees, cancel anytime." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px', alignItems: 'center' }}>
            {[
              { name: 'Basic', price: '$29', desc: 'For those getting started.', perks: ['Access to Base Gyms', 'Standard Equipment', 'Locker Room Access', 'Mobile QR Pass'], featured: false },
              { name: 'Pro',   price: '$59', desc: 'Our most popular plan.',     perks: ['All Partner Gyms', 'Premium Equipment', 'Sauna & Steam Room', '1 Guest Pass / Month', 'Priority Support'], featured: true },
              { name: 'Elite', price: '$99', desc: 'For the serious athlete.',   perks: ['Worldwide Gym Access', 'PT Matching Service', 'Recovery & Ice Lounge', 'Unlimited Guests', 'Dedicated Manager'], featured: false },
            ].map((plan, i) => (
              <div key={i} className="glass-panel hover-card" style={{
                padding: '40px 36px', display: 'flex', flexDirection: 'column',
                border: plan.featured ? '2px solid var(--accent-primary)' : '1px solid var(--glass-border)',
                position: 'relative',
              }}>
                {plan.featured && (
                  <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-primary)', color: '#fff', fontSize: '0.7rem', fontWeight: 800, letterSpacing: '2px', padding: '4px 16px', borderRadius: '20px' }}>MOST POPULAR</div>
                )}
                <div style={{ marginBottom: '4px', fontWeight: 700, fontSize: '1.3rem' }}>{plan.name}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '20px' }}>{plan.desc}</div>
                <div style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1, marginBottom: '28px' }}>
                  {plan.price}<span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/mo</span>
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '13px', flexGrow: 1, marginBottom: '32px' }}>
                  {plan.perks.map((perk, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.93rem' }}>
                      <Check size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} /> {perk}
                    </li>
                  ))}
                </ul>
                <Link to="/memberships" className={plan.featured ? 'btn btn-primary' : 'btn btn-outline'} style={{ width: '100%', padding: '14px' }}>
                  {plan.featured ? 'Get Started — Pro' : `Choose ${plan.name}`}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          6. GYM AMENITIES
      ══════════════════════════════════════ */}
      <section style={sec('var(--bg-secondary)')}>
        <div style={inner}>
          <SectionHeader tag="Facilities" title={<>WORLD-CLASS <span className="text-gradient">AMENITIES</span></>} subtitle="Every fitAccess partner gym is vetted to meet our premium standards." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {[
              { icon: <Dumbbell size={28} />,         label: 'Free Weights',      desc: 'Full dumbbell & barbell sets' },
              { icon: <Bike size={28} />,              label: 'Cardio Zone',       desc: 'Treadmills, bikes & rowers' },
              { icon: <Heart size={28} />,             label: 'Recovery Lounge',   desc: 'Ice baths & foam rollers' },
              { icon: <Coffee size={28} />,            label: 'Protein Bar',       desc: 'Post-workout nutrition' },
              { icon: <Wifi size={28} />,              label: 'Free WiFi',         desc: 'High-speed internet' },
              { icon: <Shield size={28} />,            label: '24/7 Security',     desc: 'Monitored & safe' },
              { icon: <Users size={28} />,             label: 'Group Classes',     desc: 'Yoga, HIIT, Spin & more' },
              { icon: <TrendingUp size={28} />,        label: 'Progress Tracking', desc: 'Track gains over time' },
            ].map((a, i) => (
              <div key={i} className="glass-panel hover-card" style={{ padding: '28px 24px', textAlign: 'center' }}>
                <div style={{ color: 'var(--accent-primary)', marginBottom: '12px' }}>{a.icon}</div>
                <div style={{ fontWeight: 700, marginBottom: '4px' }}>{a.label}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          7. FEATURED LOCATIONS PREVIEW
      ══════════════════════════════════════ */}
      <section id="locator" style={sec()}>
        <div style={inner}>
          <SectionHeader tag="Gym Locator" title={<>FIND A GYM <span className="text-gradient">NEAR YOU</span></>} subtitle="Over 500 partner gyms. You are never more than a few minutes away." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            {[
              { name: 'fitAccess Central HQ', address: '123 Fitness Ave, City Center', hours: 'Open 24/7',    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600' },
              { name: 'Iron District Gym',     address: '45 Muscle Blvd, Industrial',  hours: '5 AM – 11 PM', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=600' },
              { name: 'Downtown Flex Studio',  address: '789 Business Rd, Downtown',   hours: '6 AM – 10 PM', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600' },
            ].map((gym, i) => (
              <div key={i} className="glass-panel hover-card" style={{ overflow: 'hidden' }}>
                <div style={{ height: '180px', background: `url(${gym.img}) center/cover no-repeat` }} />
                <div style={{ padding: '20px 22px' }}>
                  <h3 style={{ fontWeight: 700, marginBottom: '8px' }}>{gym.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '4px' }}>
                    <MapPin size={14} style={{ color: 'var(--accent-primary)' }} />{gym.address}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    <Clock size={14} style={{ color: 'var(--accent-primary)' }} />{gym.hours}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link to="/locations" className="btn btn-outline">View All Locations <ArrowRight size={16} style={{ marginLeft: '8px' }} /></Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          8. QR ACCESS FEATURE CALLOUT
      ══════════════════════════════════════ */}
      <section style={{ ...sec('var(--bg-secondary)'), padding: '0' }}>
        <div style={{
          ...inner,
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 0, overflow: 'hidden', borderRadius: '20px',
          border: '1px solid var(--glass-border)',
          margin: '0 auto',
        }}>
          <div style={{ padding: '72px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <AccentTag>Member Verification</AccentTag>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '16px', lineHeight: 1.15 }}>
              YOUR QR CODE IS<br />YOUR <span style={{ color: 'var(--accent-primary)' }}>GYM KEY.</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '32px' }}>
              When you arrive at any partner gym, simply open your fitAccess dashboard and show the receptionist your unique QR code. It refreshes every 30 seconds so it cannot be shared or faked.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '36px' }}>
              {['No physical card needed', 'Refreshes every 30 seconds', 'Works at all 500+ partner gyms', 'Instant verification — no wait'].map((t, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.93rem' }}>
                  <Check size={16} style={{ color: 'var(--accent-primary)' }} />{t}
                </li>
              ))}
            </ul>
            <Link to="/dashboard" className="btn btn-primary" style={{ alignSelf: 'flex-start', padding: '13px 28px' }}>
              View My Pass <ArrowRight size={16} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
          <div style={{ background: 'url(https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800) center/cover', minHeight: '400px' }} />
        </div>
      </section>

      {/* ══════════════════════════════════════
          9. STORE PREVIEW
      ══════════════════════════════════════ */}
      <section id="store" style={sec()}>
        <div style={inner}>
          <SectionHeader tag="Shop" title={<>PRO <span className="text-gradient">GEAR</span></>} subtitle="Premium supplements, apparel and accessories to fuel your performance." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            {[
              { name: 'Whey Protein Isolate',      price: '$45', category: 'Supplement', img: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=500' },
              { name: 'fitAccess Performance Tee', price: '$35', category: 'Apparel',    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=500' },
              { name: 'Pre-Workout Blast',         price: '$30', category: 'Supplement', img: 'https://images.unsplash.com/photo-1579722820308-d74e571900a9?auto=format&fit=crop&q=80&w=500' },
              { name: 'Powerlifting Belt',         price: '$55', category: 'Accessories',img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=500' },
            ].map((item, i) => (
              <div key={i} className="glass-panel hover-card" style={{ overflow: 'hidden' }}>
                <div style={{ height: '200px', background: `url(${item.img}) center/cover` }} />
                <div style={{ padding: '18px 20px' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '1.5px', color: 'var(--accent-primary)', background: 'rgba(16,185,129,0.1)', padding: '2px 8px', borderRadius: '12px' }}>{item.category.toUpperCase()}</span>
                  <h3 style={{ fontWeight: 600, margin: '8px 0 12px', fontSize: '1rem' }}>{item.name}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>{item.price}</span>
                    <button style={{ background: 'var(--accent-primary)', border: 'none', color: '#fff', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                      <ShoppingBag size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link to="/store" className="btn btn-outline">Browse Full Store <ArrowRight size={16} style={{ marginLeft: '8px' }} /></Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          10. SOCIAL PROOF / REVIEWS
      ══════════════════════════════════════ */}
      <section id="reviews" style={sec('var(--bg-secondary)')}>
        <div style={inner}>
          <SectionHeader tag="Testimonials" title={<>COMMUNITY <span className="text-gradient">VOICES</span></>} subtitle="Real members. Real results. Real freedom." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
              { name: 'Alex Johnson',  role: 'Digital Nomad',        avatar: 'AJ', rating: 5, text: 'The QR code system is genius. I travel for work constantly and can always find a fitAccess gym wherever I land. Worth every penny.' },
              { name: 'Sarah Lee',     role: 'Fitness Enthusiast',    avatar: 'SL', rating: 5, text: 'Best value membership I have had. The gyms are top-tier, the app is clean, and their protein tees are actually comfortable to train in.' },
              { name: 'Mike T.',       role: 'Powerlifter',           avatar: 'MT', rating: 5, text: 'I was sceptical at first but joining Pro tier was the best decision I made. Dropping into specialist powerlifting gyms across the city with one pass is incredible.' },
              { name: 'Priya S.',      role: 'Yoga Instructor',       avatar: 'PS', rating: 5, text: 'I teach yoga at multiple studios and also use fitAccess for my own strength training. The flexibility is unmatched.' },
              { name: 'James O.',      role: 'Marathon Runner',       avatar: 'JO', rating: 5, text: 'The partner gyms all have great cardio zones. I love that I can just walk in, scan, and get on a treadmill with zero hassle.' },
              { name: 'Anya K.',       role: 'Personal Trainer',      avatar: 'AK', rating: 5, text: 'I recommend fitAccess to all my clients. It gives them total flexibility which keeps them consistent and motivated.' },
            ].map((r, i) => (
              <div key={i} className="glass-panel hover-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '4px', color: '#fbbf24' }}>
                  {[...Array(r.rating)].map((_, j) => <Star key={j} fill="currentColor" size={16} />)}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.75, flexGrow: 1, fontSize: '0.93rem' }}>"{r.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), #0f172a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.8rem', flexShrink: 0 }}>{r.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{r.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          11. PARTNER GYMS LOGO STRIP
      ══════════════════════════════════════ */}
      <section style={{ padding: '56px 32px', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
        <div style={inner}>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '2px', marginBottom: '32px' }}>TRUSTED PARTNER GYMS</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', flexWrap: 'wrap', alignItems: 'center', opacity: 0.6 }}>
            {['Iron District', 'Downtown Flex', 'BodyForge', 'UpFit Studios', 'Core Collective', 'Peak Performance'].map((name, i) => (
              <span key={i} style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '1px', color: 'var(--text-secondary)' }}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          12. FAQ
      ══════════════════════════════════════ */}
      <section id="faq" style={sec()}>
        <div style={{ ...inner, maxWidth: '800px' }}>
          <SectionHeader tag="FAQ" title={<>GOT <span className="text-gradient">QUESTIONS?</span></>} subtitle="Everything you need to know before joining fitAccess." />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { q: 'How do I use my membership at a partner gym?', a: 'Open your fitAccess dashboard on your phone, tap "Show Access Pass", and present the QR code to the receptionist. They scan it and you walk straight in — no forms, no waiting.' },
              { q: 'Can I use the membership in a different city?', a: 'Yes! That is the whole point. Whether you are in a different neighbourhood, city, or even a different country, you can use your membership at any of our 500+ partner gyms.' },
              { q: 'Can I cancel my membership at any time?', a: 'All fitAccess plans are month-to-month with no long-term contract. You can cancel or pause your membership at any time directly from your account settings.' },
              { q: 'How does the QR code stay secure?', a: 'Your access QR code refreshes every 30 seconds, making it impossible to screenshot and share. Each scan is logged against your account for full traceability.' },
              { q: 'Are group fitness classes included?', a: 'Class access depends on the specific partner gym and your membership tier. Elite tier members generally get full class access. Check the gym\'s listing on our Locations page for details.' },
              { q: 'Can I bring a guest?', a: 'Pro members get 1 guest pass per month and Elite members get unlimited guest access. Basic members can purchase day passes for guests at a discounted rate.' },
            ].map((f, i) => (
              <div key={i} className="glass-panel" style={{ overflow: 'hidden', transition: 'border-color 0.2s', border: openFaq === i ? '1px solid var(--accent-primary)' : '1px solid var(--glass-border)' }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: '100%', background: 'none', border: 'none', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', gap: '16px', textAlign: 'left' }}
                >
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.97rem' }}>{f.q}</span>
                  <ChevronDown size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0, transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s' }} />
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 24px 20px', color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.93rem' }}>{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          13. FINAL CTA BANNER
      ══════════════════════════════════════ */}
      <section style={{ padding: '0 32px 96px 32px' }}>
        <div style={{
          ...inner,
          borderRadius: '24px', overflow: 'hidden', position: 'relative',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a2f 50%, #0f172a 100%)',
          border: '1px solid rgba(16,185,129,0.3)',
          padding: '80px 56px', textAlign: 'center',
        }}>
          {/* glow blobs */}
          <div style={{ position: 'absolute', top: '20%', left: '10%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(16,185,129,0.08)', filter: 'blur(60px)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: 250, height: 250, borderRadius: '50%', background: 'rgba(16,185,129,0.06)', filter: 'blur(50px)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <Award size={48} style={{ color: 'var(--accent-primary)', marginBottom: '20px' }} />
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800, marginBottom: '16px' }}>
              READY TO ELEVATE<br />YOUR FITNESS GAME?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.8 }}>
              Join 50,000+ members who train anywhere, anytime with fitAccess.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/login" className="btn btn-primary" style={{ padding: '14px 36px', fontSize: '1.05rem' }}>
                Get Started Free <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </Link>
              <Link to="/memberships" className="btn btn-outline" style={{ padding: '14px 36px', fontSize: '1.05rem' }}>
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
      `}</style>
    </div>
  );
}
