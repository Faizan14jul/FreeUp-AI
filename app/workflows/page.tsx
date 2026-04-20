'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// ✅ Types yahan define karo
type Niche = {
  id: string;
  name: string;
  slug: string;
  color: string;
  icon: string;
};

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

export default function WorkflowsPage() {
  // ✅ States ko typed karo
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [niches, setNiches] = useState<Niche[]>([]);
  const [activeNiche, setActiveNiche] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api').then(r => r.json()).then(d => {
      if (d.workflows) setWorkflows(d.workflows.filter((w: any) => w.published));
      if (d.niches) setNiches(d.niches);
    }).catch(() => {});
  }, []);

  // ✅ Ab ye line error nahi degi kyunki 'niches' ab 'Niche[]' type ka hai
  const getNiche = (id: string) => niches.find(n => n.id === id);

  const filtered = workflows.filter(w => {
    const niche = getNiche(w.nicheId);
    const matchNiche = activeNiche === 'all' || niche?.slug === activeNiche;
    const matchSearch = !search || w.title.toLowerCase().includes(search.toLowerCase()) || w.description.toLowerCase().includes(search.toLowerCase());
    return matchNiche && matchSearch;
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Header */}
      <section style={{ background: '#1A1410', padding: '64px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', color: '#fff', margin: '0 0 16px' }}>
          All Free AI <span style={{ color: '#F59E0B' }}>Workflows</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 17, maxWidth: 520, margin: '0 auto 32px' }}>
          Pick a problem, copy the workflow, get results. No signup, no payment, no coding.
        </p>

        {/* Search */}
        <div style={{ maxWidth: 480, margin: '0 auto', position: 'relative' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search workflows..."
            style={{ width: '100%', padding: '14px 20px 14px 48px', borderRadius: 12, border: '2px solid rgba(245,158,11,0.3)', background: 'rgba(255,255,255,0.06)', color: '#fff', fontSize: 15, outline: 'none', fontFamily: "'Bricolage Grotesque',sans-serif", boxSizing: 'border-box' }}
          />
          <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', fontSize: 18, opacity: 0.5 }}>🔍</span>
        </div>
      </section>

      {/* Niche filter tabs */}
      <div style={{ background: '#fff', borderBottom: '1px solid rgba(26,20,16,0.08)', overflowX: 'auto' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', gap: 4 }}>
          {[{ id: 'all', name: 'All Workflows', icon: '⚡', count: workflows.length }, ...niches.map(n => ({ ...n, id: n.slug, count: workflows.filter(w => w.nicheId === n.id).length }))].map(n => (
            <button key={n.id} onClick={() => setActiveNiche(n.id)} style={{
              padding: '16px 20px', border: 'none', background: 'none', cursor: 'pointer',
              fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 14,
              color: activeNiche === n.id ? '#F59E0B' : '#6B6055', whiteSpace: 'nowrap',
              borderBottom: activeNiche === n.id ? '2px solid #F59E0B' : '2px solid transparent',
              transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 6
            }}>
              {'icon' in n && <span>{n.icon}</span>}
              {n.name}
              <span style={{ background: activeNiche === n.id ? '#F59E0B22' : 'rgba(26,20,16,0.06)', borderRadius: 999, padding: '1px 8px', fontSize: 12, color: activeNiche === n.id ? '#D97706' : '#9CA3AF' }}>
                {n.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section style={{ padding: '48px 24px', maxWidth: 1200, margin: '0 auto', width: '100%', flex: 1 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px', color: '#9CA3AF' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontSize: 22, color: '#3D3530', marginBottom: 8 }}>No workflows found</h3>
            <p>Try a different search or category.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
            {filtered.map(w => {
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
                      <span style={{ fontSize: 12, color: '#9CA3AF' }}>👁 {w.views.toLocaleString()}</span>
                      <Link href={`/workflows/${w.slug}`} className="btn-primary" style={{ padding: '8px 16px', fontSize: 13 }}>
                        View workflow →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
