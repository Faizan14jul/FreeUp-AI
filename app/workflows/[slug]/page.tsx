'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { defaultWorkflows, defaultNiches } from '@/lib/store';

export default function WorkflowDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [workflows, setWorkflows] = useState(defaultWorkflows);
  const [niches, setNiches] = useState(defaultNiches);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch('/api').then(r => r.json()).then(d => {
      if (d.workflows) setWorkflows(d.workflows);
      if (d.niches) setNiches(d.niches);
    }).catch(() => {});
  }, []);

  const workflow = workflows.find(w => w.slug === slug && w.published);
  const niche = workflow ? niches.find(n => n.id === workflow.nicheId) : null;
  const related = workflows.filter(w => w.id !== workflow?.id && w.nicheId === workflow?.nicheId && w.published).slice(0, 3);

  const copyPrompt = () => {
    if (!workflow) return;
    navigator.clipboard.writeText(workflow.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!workflow) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 64 }}>🔍</div>
          <h2 style={{ fontSize: 28, color: '#1A1410' }}>Workflow not found</h2>
          <Link href="/workflows" className="btn-primary">Browse all workflows</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Hero */}
      <section style={{ background: '#1A1410', padding: '56px 24px 48px' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <Link href="/workflows" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: 13, fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 600, marginBottom: 24 }}>
            ← All Workflows
          </Link>
          {niche && (
            <div className="niche-badge" style={{ background: niche.color + '22', color: niche.color, border: `1px solid ${niche.color}44`, marginBottom: 16 }}>
              {niche.icon} {niche.name}
            </div>
          )}
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 52px)', color: '#fff', margin: '0 0 16px', lineHeight: 1.1 }}>{workflow.title}</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 17, lineHeight: 1.7, maxWidth: 600 }}>{workflow.description}</p>
          <div style={{ display: 'flex', gap: 20, marginTop: 24, flexWrap: 'wrap' }}>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, fontFamily: "'Cabinet Grotesk',sans-serif" }}>📅 {workflow.createdAt}</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, fontFamily: "'Cabinet Grotesk',sans-serif" }}>👁 {workflow.views.toLocaleString()} views</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, fontFamily: "'Cabinet Grotesk',sans-serif" }}>🆓 Free forever</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '56px 24px', maxWidth: 820, margin: '0 auto', width: '100%', flex: 1 }}>

        {/* Tools */}
        <div style={{ background: '#fff', border: '1px solid rgba(26,20,16,0.08)', borderRadius: 20, padding: 32, marginBottom: 32 }}>
          <h2 style={{ fontSize: 22, color: '#1A1410', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
            🛠️ Tools you&apos;ll use <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 14, background: '#10B98122', color: '#10B981', padding: '2px 10px', borderRadius: 999 }}>All Free</span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {workflow.tools.map((tool, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B', flexShrink: 0 }} />
                <span style={{ fontSize: 15, color: '#3D3530' }}>{tool}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 26, color: '#1A1410', marginBottom: 24 }}>📋 Step-by-step workflow</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {workflow.steps.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, background: '#fff', border: '1px solid rgba(26,20,16,0.08)', borderRadius: 16, padding: '20px 24px', alignItems: 'flex-start' }}>
                <div className="step-number">{i + 1}</div>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: '#3D3530', paddingTop: 6 }}>{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Prompt block */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontSize: 26, color: '#1A1410', margin: 0 }}>🤖 Copy-paste prompt</h2>
            <button onClick={copyPrompt} style={{
              background: copied ? '#10B981' : '#F59E0B', color: copied ? '#fff' : '#1A1410',
              border: '2px solid #1A1410', borderRadius: 10, padding: '8px 18px',
              fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 800, fontSize: 14,
              cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: '3px 3px 0 #1A1410'
            }}>
              {copied ? '✓ Copied!' : '📋 Copy Prompt'}
            </button>
          </div>
          <div className="prompt-block">{workflow.prompt}</div>
          <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 10 }}>
            Replace all [PLACEHOLDER] text with your specific details before pasting into ChatGPT.
          </p>
        </div>

        {/* Example */}
        {(workflow.exampleInput || workflow.exampleOutput) && (
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 26, color: '#1A1410', marginBottom: 20 }}>💡 Example input & output</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{ background: '#fff', border: '1px solid rgba(26,20,16,0.08)', borderRadius: 16, padding: 24 }}>
                <div style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 800, fontSize: 12, letterSpacing: '0.08em', color: '#9CA3AF', marginBottom: 10 }}>INPUT (YOUR NOTES)</div>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: '#6B6055', margin: 0, fontStyle: 'italic' }}>{workflow.exampleInput}</p>
              </div>
              <div style={{ background: '#F59E0B0D', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 16, padding: 24 }}>
                <div style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 800, fontSize: 12, letterSpacing: '0.08em', color: '#D97706', marginBottom: 10 }}>OUTPUT (AI RESULT)</div>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: '#3D3530', margin: 0, whiteSpace: 'pre-line' }}>{workflow.exampleOutput}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tips */}
        {workflow.tips?.length > 0 && (
          <div style={{ background: '#1A1410', borderRadius: 20, padding: 32, marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, color: '#fff', marginBottom: 20 }}>✨ Pro tips</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {workflow.tips.map((tip, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span style={{ color: '#F59E0B', fontSize: 16, flexShrink: 0, marginTop: 2 }}>→</span>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.8)' }}>{tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 style={{ fontSize: 26, color: '#1A1410', marginBottom: 20 }}>🔗 You might also like</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {related.map(r => {
                const rNiche = niches.find(n => n.id === r.nicheId);
                return (
                  <Link key={r.id} href={`/workflows/${r.slug}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', border: '1px solid rgba(26,20,16,0.08)', borderRadius: 14, padding: '16px 20px', textDecoration: 'none', transition: 'box-shadow 0.2s', gap: 12 }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,20,16,0.1)')}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}>
                    <div>
                      <div style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 16, color: '#1A1410', marginBottom: 4 }}>{r.title}</div>
                      <div style={{ fontSize: 13, color: '#9CA3AF' }}>{rNiche?.icon} {rNiche?.name}</div>
                    </div>
                    <span style={{ color: '#F59E0B', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, flexShrink: 0 }}>→</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
