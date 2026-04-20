'use client';
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ✅ Niche type
type Niche = {
  id: string;
  name: string;
  slug: string;
  color: string;
  icon: string;
};

// ✅ Workflow type
type Workflow = {
  id: string;
  title: string;
  slug: string;
  nicheId: string;
  description: string;
  thumbnail: string;
  tools: string[];
  steps: string[];
  prompt: string;
  exampleInput: string;
  exampleOutput: string;
  tips: string[];
  published: boolean;
  createdAt: string;
  views: number;
};

export default function HomePage() {
  const [visible, setVisible] = useState(false);
  
  // ✅ States ko properly type karo
  const [workflows, setWorkflows] = useState<Workflow[]>([]);  // ✅ Typed
const [niches, setNiches] = useState<Niche[]>([]);           // ✅ Typed
  const [tags, setTags] = useState<string[]>([]);
  
  const featuredRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLDivElement>(null);

  // ... baqi code same rahega
  useEffect(() => {
  setVisible(true);
  fetch('/api', { method: 'GET' })
    .then(r => r.json())
    .then(d => {
      if (d.workflows) setWorkflows(d.workflows.filter((w: any) => w.published));
      
      if (d.niches) {
        setNiches(d.niches);
        const nicheTags = d.niches.map((n: any) => n.name);
        
        // ✅ "Powerd by" ko middle mein rakho
        const midIndex = Math.floor(nicheTags.length / 2);
        const firstHalf = nicheTags.slice(0, midIndex);
        const secondHalf = nicheTags.slice(midIndex);
        
        // ✅ Tags array banana
        const newTags = [
          'Meeting Minutes',
          'Cold Emails', 
          'YouTube Scripts',
          ...firstHalf,  // Pehle half niches
          'Powerd by : Thrive Grit Business Solutions',  // ✅ Middle mein
          ...secondHalf,  // Baqi niches
          'Study Notes',
          'Instagram Ideas',
          'Resume Writing',
          'Social Captions'
        ];
        
        console.log('🏷️ Setting tags:', newTags);  // ✅ Debug log
        setTags(newTags);  // ✅ Sirf ek baar setTags call karo
      }
    })
    .catch(err => console.error('❌ Fetch error:', err));
}, []);

  const getNiche = (id: string) => niches.find(n => n.id === id) || { name: '', color: '#F59E0B', icon: '⚡' };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* HERO */}
      <section style={{ padding: '80px 24px 64px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div style={{ maxWidth: 820 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 999, padding: '6px 16px', marginBottom: 28, opacity: visible ? 1 : 0, transition: 'all 0.5s ease' }}>
            <span>⚡</span>
            <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 13, color: '#D97706' }}>100% Free · No signup required</span>
          </div>
          <h1 style={{ fontSize: 'clamp(40px, 6vw, 76px)', lineHeight: 1.05, margin: '0 0 24px', color: '#1A1410', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(20px)', transition: 'all 0.6s ease 0.1s' }}>
            Stop guessing prompts.<br />
            <span style={{ color: '#F59E0B' }}>Start using free AI</span><br />
            like a pro.
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: '#3D3530', maxWidth: 560, marginBottom: 40, opacity: visible ? 1 : 0, transition: 'all 0.6s ease 0.2s' }}>
            Ready-made AI workflows for real problems — meeting minutes, content, study, freelancing, and more. Copy the steps, paste the prompts, get results. Free tools only.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', opacity: visible ? 1 : 0, transition: 'all 0.6s ease 0.3s' }}>
            <button onClick={() => featuredRef.current?.scrollIntoView({ behavior: 'smooth' })} className="btn-primary" style={{ fontSize: 16 }}>Browse Free Workflows →</button>
            <button onClick={() => howRef.current?.scrollIntoView({ behavior: 'smooth' })} className="btn-secondary" style={{ fontSize: 16 }}>How it works</button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16, marginTop: 64, flexWrap: 'wrap', opacity: visible ? 1 : 0, transition: 'all 0.8s ease 0.4s' }}>
          {[{ e: '🗂️', v: `${workflows.length}+`, l: 'Free Workflows' }, { e: '✂️', v: '100%', l: 'Copy & Paste' }, { e: '🔓', v: 'Zero', l: 'Signup Needed' }, { e: '🤖', v: 'Any', l: 'Free AI Works' }].map((s, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid rgba(26,20,16,0.08)', borderRadius: 16, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 2px 12px rgba(26,20,16,0.06)' }}>
              <span style={{ fontSize: 24 }}>{s.e}</span>
              <div>
                <div style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 900, fontSize: 20, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: 12, color: '#6B6055', marginTop: 2 }}>{s.l}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

            {/* MARQUEE */}
      <div style={{ overflow: 'hidden', background: '#1A1410', padding: '14px 0', borderTop: '2px solid #F59E0B', borderBottom: '2px solid #F59E0B' }}>
        <div className="marquee-inner">
          {[...tags, ...tags].map((t, i) => (
            t === 'Powerd by : Thrive Grit Business Solutions' ? (
              <Link 
                key={i} 
                href="https://thrivegrit.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: 16, 
                  padding: '0 24px', 
                  fontFamily: "'Cabinet Grotesk',sans-serif", 
                  fontWeight: 700, 
                  fontSize: 14, 
                  color: i % 2 === 0 ? '#F59E0B' : 'rgba(255,255,255,0.7)',
                  textDecoration: 'none',
                  cursor: 'pointer'
                }}
              >
                ✦ {t}
              </Link>
            ) : (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 16, padding: '0 24px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 14, color: i % 2 === 0 ? '#F59E0B' : 'rgba(255,255,255,0.7)' }}>
                ✦ {t}
              </span>
            )
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section ref={howRef} style={{ padding: '80px 24px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ display: 'inline-block', background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 999, padding: '4px 16px', marginBottom: 12 }}>
            <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 12, color: '#D97706', letterSpacing: '0.08em' }}>HOW IT WORKS</span>
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', color: '#1A1410', margin: '0 0 12px' }}>From idea to AI result in 3 simple steps</h2>
          <p style={{ color: '#6B6055', fontSize: 17 }}>No technical knowledge required.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {[
            { num: '01', emoji: '🗂️', title: 'Pick a workflow', desc: 'Choose a problem you care about — meeting minutes, YouTube script, study notes, cold email, or more.' },
            { num: '02', emoji: '📋', title: 'Copy the prompts & steps', desc: 'We show you exactly what to paste into ChatGPT or another free AI tool. One click to copy.' },
            { num: '03', emoji: '🚀', title: 'Get your output & tweak', desc: 'Use the result immediately or refine it using our tips. No coding, no APIs, no confusion.' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid rgba(26,20,16,0.08)', borderRadius: 20, padding: 32, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 16, right: 20, fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 900, fontSize: 64, color: 'rgba(26,20,16,0.04)', lineHeight: 1 }}>{s.num}</div>
              <div style={{ fontSize: 36, marginBottom: 16 }}>{s.emoji}</div>
              <h3 style={{ fontSize: 22, color: '#1A1410', marginBottom: 12 }}>{s.title}</h3>
              <p style={{ color: '#6B6055', lineHeight: 1.7, margin: 0, fontSize: 15 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY THIS EXISTS */}
      <section style={{ background: '#1A1410', padding: '80px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', color: '#fff', marginBottom: 24 }}>
            People don&apos;t want <span style={{ color: '#F59E0B' }}>&apos;AI tools&apos;</span>. They want results.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 17, lineHeight: 1.8, marginBottom: 32 }}>
            ChatGPT, Claude, and Gemini are incredibly powerful — but overwhelming for most people. You open the chat, stare at the blank box, and don&apos;t know what to type. We fix that. freeupai.online gives you focused, field-tested workflows so you get consistent results every time.
          </p>
          <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
            {['❌ No vague "use ChatGPT" advice', '✅ Exact prompts to copy', '✅ Free tools only', '✅ Real-world tested'].map((t, i) => (
              <div key={i} style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 14, color: t.startsWith('❌') ? 'rgba(255,255,255,0.4)' : '#F59E0B' }}>{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORKFLOWS */}
      <section ref={featuredRef} style={{ padding: '80px 24px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ display: 'inline-block', background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 999, padding: '4px 16px', marginBottom: 12 }}>
              <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 12, color: '#D97706', letterSpacing: '0.08em' }}>POPULAR WORKFLOWS</span>
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', color: '#1A1410', margin: 0 }}>AI workflows you can use today</h2>
          </div>
          <Link href="/workflows" className="btn-secondary" style={{ fontSize: 14 }}>View all →</Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
          {workflows.slice(0, 6).map(w => {
            const niche = getNiche(w.nicheId);
            return (
              <div key={w.id} className="workflow-card" style={{ background: '#fff', border: '1px solid rgba(26,20,16,0.08)', borderRadius: 20, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 140, background: w.thumbnail ? `url(${w.thumbnail}) center/cover` : `linear-gradient(135deg, ${niche?.color || '#F59E0B'}22, ${niche?.color || '#F59E0B'}55)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, position: 'relative' }}>
                  {!w.thumbnail && <span>{niche?.icon || '⚡'}</span>}
                  {niche && (
                    <div className="niche-badge" style={{ position: 'absolute', top: 12, left: 12, background: niche.color + '22', color: niche.color, border: `1px solid ${niche.color}44` }}>
                      {niche.icon} {niche.name}
                    </div>
                  )}
                </div>
                <div style={{ padding: '20px 20px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: 18, color: '#1A1410', marginBottom: 8, lineHeight: 1.3 }}>{w.title}</h3>
                  <p style={{ color: '#6B6055', fontSize: 14, lineHeight: 1.6, flex: 1, marginBottom: 16 }}>{w.description}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#9CA3AF' }}>👁 {w.views.toLocaleString()} views</span>
                    <Link href={`/workflows/${w.slug}`} style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 13, color: '#1A1410', textDecoration: 'none', background: '#F59E0B22', padding: '6px 14px', borderRadius: 8, border: '1px solid rgba(245,158,11,0.3)', transition: 'background 0.15s' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#F59E0B44')}
                      onMouseLeave={e => (e.currentTarget.style.background = '#F59E0B22')}>
                      View workflow →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA STRIP */}
      <section style={{ background: '#F59E0B', padding: '64px 24px', borderTop: '2px solid #1A1410', borderBottom: '2px solid #1A1410' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 40px)', color: '#1A1410', marginBottom: 16 }}>New workflows added regularly.</h2>
          <p style={{ fontSize: 17, color: 'rgba(26,20,16,0.75)', marginBottom: 32 }}>Start with one, see the results, then try another.</p>
          <Link href="/workflows" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#1A1410', color: '#F59E0B', textDecoration: 'none', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 800, fontSize: 16, padding: '14px 32px', borderRadius: 12, boxShadow: '4px 4px 0 rgba(26,20,16,0.3)', transition: 'transform 0.15s, box-shadow 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translate(-2px,-2px)'; e.currentTarget.style.boxShadow = '6px 6px 0 rgba(26,20,16,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '4px 4px 0 rgba(26,20,16,0.3)'; }}>
            Explore All Workflows →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
