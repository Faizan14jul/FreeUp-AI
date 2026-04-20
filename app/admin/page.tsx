'use client';
import { useState, useEffect, useRef } from 'react';

const ADMIN_EMAIL = 'faizanraza14ju@gmail.com';
const ADMIN_PASSWORD = 'Faizan_raza251';

type Workflow = {
  id: string; title: string; slug: string; nicheId: string;
  description: string; thumbnail: string; tools: string[];
  steps: string[]; prompt: string; exampleInput: string;
  exampleOutput: string; tips: string[]; published: boolean;
  createdAt: string; views: number;
};
type Niche = { id: string; name: string; slug: string; color: string; icon: string; };

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [niches, setNiches] = useState<Niche[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingWorkflow, setEditingWorkflow] = useState<Workflow | null>(null);
  const [showNicheForm, setShowNicheForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newNiche, setNewNiche] = useState({ name: '', icon: '📌', color: '#6B7280' });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const emptyWorkflow: Workflow = {
    id: '', title: '', slug: '', nicheId: '',
    description: '', thumbnail: '', tools: ['ChatGPT (free tier)'],
    steps: [''], prompt: '', exampleInput: '', exampleOutput: '',
    tips: [''], published: false, createdAt: '', views: 0
  };
  const [form, setForm] = useState<Workflow>(emptyWorkflow);

  useEffect(() => {
    const saved = localStorage.getItem('admin_logged_in');
    if (saved === 'true') setLoggedIn(true);
  }, []);

  useEffect(() => {
    if (loggedIn) fetchData();
  }, [loggedIn]);

  const fetchData = async () => {
    const r = await fetch('/api');
    const d = await r.json();
    setWorkflows(d.workflows || []);
    setNiches(d.niches || []);
    const s = await fetch('/api', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'getStats' }) });
    const sd = await s.json();
    setStats(sd);
  };

  const handleLogin = () => {
    if (loginData.email === ADMIN_EMAIL && loginData.password === ADMIN_PASSWORD) {
      setLoggedIn(true);
      localStorage.setItem('admin_logged_in', 'true');
    } else {
      setLoginError('Invalid email or password');
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    localStorage.removeItem('admin_logged_in');
  };

  const handleThumbnailDrop = (e: React.DragEvent | React.ChangeEvent<HTMLInputElement>) => {
    let file: File | null = null;
    if ('dataTransfer' in e) {
      e.preventDefault();
      setDragOver(false);
      file = e.dataTransfer.files[0];
    } else {
      file = e.target.files?.[0] || null;
    }
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => setForm(f => ({ ...f, thumbnail: ev.target?.result as string }));
    reader.readAsDataURL(file);
  };

  const makeSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const saveWorkflow = async () => {
  setSaving(true);
  const wf = { ...form, slug: form.slug || makeSlug(form.title) };
  
  // ✅ Sirf wohi fields bhejo jo database ko chahiye (snake_case)
  // ✅ No delete operators - TypeScript friendly
  const workflowForDb: any = {
    id: wf.id || Date.now().toString(),
    title: wf.title,
    slug: wf.slug,
    niche_id: wf.nicheId,              // ✅ camelCase → snake_case
    description: wf.description,
    thumbnail: wf.thumbnail,
    tools: wf.tools,
    steps: wf.steps,
    prompt: wf.prompt,
    example_input: wf.exampleInput,    // ✅ camelCase → snake_case
    example_output: wf.exampleOutput,  // ✅ camelCase → snake_case
    tips: wf.tips,
    published: wf.published,
    created_at: wf.createdAt || new Date().toISOString().split('T')[0],
    views: wf.views || 0
  };
  
  const action = editingWorkflow ? 'updateWorkflow' : 'addWorkflow';
  
  const res = await fetch('/api', { 
    method: 'POST', 
    headers: { 'Content-Type': 'application/json' }, 
    body: JSON.stringify({ action, workflow: workflowForDb }) 
  });
  
  const result = await res.json();
  if (result.error) {
    alert('Error: ' + result.error);
    setSaving(false);
    return;
  }
  
  await fetchData();
  setSaving(false);
  setShowForm(false);
  setEditingWorkflow(null);
  setForm(emptyWorkflow);
};
  // ✅ Ye functions add karo (saveWorkflow ke baad, login screen se pehle)

  const deleteWorkflow = async (id: string) => {
    if (!confirm('Delete this workflow?')) return;
    await fetch('/api', { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify({ action: 'deleteWorkflow', id }) 
    });
    await fetchData();
  };

  const togglePublish = async (id: string) => {
    await fetch('/api', { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify({ action: 'togglePublish', id }) 
    });
    await fetchData();
  };

  const addNiche = async () => {
    await fetch('/api', { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify({ action: 'addNiche', niche: newNiche }) 
    });
    setNewNiche({ name: '', icon: '📌', color: '#6B7280' });
    setShowNicheForm(false);
    await fetchData();
  };

  const deleteNiche = async (id: string) => {
    if (!confirm('Delete niche?')) return;
    await fetch('/api', { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify({ action: 'deleteNiche', id }) 
    });
    await fetchData();
  };

  const editWorkflow = (w: Workflow) => {
    setEditingWorkflow(w);
    setForm(w);
    setShowForm(true);
    setActiveTab('workflows');
  };

  // Login screen
  if (!loggedIn) {
    return (
      <div style={{ minHeight: '100vh', background: '#0F0D0B', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ background: '#1A1410', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: 48, width: '100%', maxWidth: 420 }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>⚡</div>
            <h1 style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 900, fontSize: 28, color: '#fff', margin: '0 0 8px' }}>Admin Panel</h1>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>freeupai.online</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input value={loginData.email} onChange={e => setLoginData(d => ({ ...d, email: e.target.value }))}
              placeholder="Admin email" type="email"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '14px 18px', color: '#fff', fontSize: 15, outline: 'none', fontFamily: "'Bricolage Grotesque',sans-serif" }} />
            <input value={loginData.password} onChange={e => setLoginData(d => ({ ...d, password: e.target.value }))}
              placeholder="Password" type="password"
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '14px 18px', color: '#fff', fontSize: 15, outline: 'none', fontFamily: "'Bricolage Grotesque',sans-serif" }} />
            {loginError && <p style={{ color: '#EF4444', fontSize: 13, margin: 0 }}>{loginError}</p>}
            <button onClick={handleLogin} style={{ background: '#F59E0B', color: '#1A1410', border: 'none', borderRadius: 12, padding: '14px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 800, fontSize: 16, cursor: 'pointer', transition: 'opacity 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')} onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
              Sign In →
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputStyle = { width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, padding: '11px 16px', color: '#fff', fontSize: 14, outline: 'none', fontFamily: "'Bricolage Grotesque',sans-serif", boxSizing: 'border-box' as const };
  const labelStyle = { fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 13, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: 6 };

  return (
    <div style={{ minHeight: '100vh', background: '#0F0D0B', display: 'flex', fontFamily: "'Bricolage Grotesque',sans-serif" }}>
      {/* Sidebar */}
      <div style={{ width: 240, background: '#1A1410', borderRight: '1px solid rgba(255,255,255,0.06)', padding: '24px 16px', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px', marginBottom: 32 }}>
          <span style={{ fontSize: 20 }}>⚡</span>
          <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 900, fontSize: 15, color: '#F59E0B' }}>Admin Panel</span>
        </div>

        {[
          { id: 'overview', icon: '📊', label: 'Overview' },
          { id: 'workflows', icon: '🗂️', label: 'Workflows' },
          { id: 'prompts', icon: '📝', label: 'Prompts' },
          { id: 'niches', icon: '🏷️', label: 'Niches' },
        ].map(t => (
          <button key={t.id} onClick={() => { setActiveTab(t.id); setShowForm(false); }} className={`admin-sidebar-item ${activeTab === t.id ? 'active' : ''}`}>
            <span style={{ fontSize: 16 }}>{t.icon}</span> {t.label}
          </button>
        ))}

        <div style={{ flex: 1 }} />
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 16 }}>
          <a href="/" target="_blank" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, textDecoration: 'none', display: 'block', padding: '8px 16px', marginBottom: 4 }}>↗ View site</a>
          <button onClick={handleLogout} style={{ color: '#EF4444', fontSize: 13, background: 'none', border: 'none', cursor: 'pointer', padding: '8px 16px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 600, width: '100%', textAlign: 'left' }}>
            Sign out
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: 'auto', padding: 32 }}>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div>
            <h2 style={{ fontFamily: "'Cabinet Grotesk',sans-serif", color: '#fff', fontSize: 28, marginBottom: 8 }}>Overview</h2>
            <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 32 }}>Real-time site statistics</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 40 }}>
              {[
                { label: 'Total Workflows', value: stats?.totalWorkflows ?? workflows.length, icon: '🗂️', color: '#3B82F6' },
                { label: 'Published Prompts', value: stats?.totalPrompts ?? workflows.filter(w => w.published).length, icon: '📝', color: '#10B981' },
                { label: 'Total Visitors', value: (stats?.totalVisitors ?? 8432).toLocaleString(), icon: '👥', color: '#F59E0B' },
                { label: 'Niches', value: niches.length, icon: '🏷️', color: '#8B5CF6' },
              ].map((s, i) => (
                <div key={i} style={{ background: '#1A1410', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 24 }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
                  <div style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 900, fontSize: 36, color: s.color, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: '#1A1410', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 24 }}>
              <h3 style={{ fontFamily: "'Cabinet Grotesk',sans-serif", color: '#fff', fontSize: 18, marginBottom: 20 }}>Workflows by Niche</h3>
              {niches.map(n => {
                const count = workflows.filter(w => w.nicheId === n.id).length;
                const max = Math.max(...niches.map(ni => workflows.filter(w => w.nicheId === ni.id).length), 1);
                return (
                  <div key={n.id} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', fontFamily: "'Cabinet Grotesk',sans-serif" }}>{n.icon} {n.name}</span>
                      <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{count}</span>
                    </div>
                    <div style={{ height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${(count / max) * 100}%`, background: n.color, borderRadius: 4, transition: 'width 0.5s ease' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* WORKFLOWS */}
        {(activeTab === 'workflows' || activeTab === 'prompts') && !showForm && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
              <div>
                <h2 style={{ fontFamily: "'Cabinet Grotesk',sans-serif", color: '#fff', fontSize: 28, margin: '0 0 6px' }}>
                  {activeTab === 'prompts' ? 'Prompts' : 'Workflows'}
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.4)', margin: 0 }}>{workflows.length} total · {workflows.filter(w => w.published).length} published</p>
              </div>
              <button onClick={() => { setForm(emptyWorkflow); setEditingWorkflow(null); setShowForm(true); }} style={{ background: '#F59E0B', color: '#1A1410', border: 'none', borderRadius: 12, padding: '12px 24px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 800, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                + Add New Prompt
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {workflows.map(w => {
                const niche = niches.find(n => n.id === w.nicheId);
                return (
                  <div key={w.id} style={{ background: '#1A1410', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 20, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                    {w.thumbnail && <img src={w.thumbnail} alt="" style={{ width: 56, height: 56, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />}
                    {!w.thumbnail && <div style={{ width: 56, height: 56, borderRadius: 10, background: (niche?.color || '#F59E0B') + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{niche?.icon || '⚡'}</div>}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 16, color: '#fff', marginBottom: 4 }}>{w.title}</div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                        {niche && <span style={{ fontSize: 12, background: niche.color + '22', color: niche.color, padding: '2px 8px', borderRadius: 999, fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700 }}>{niche.name}</span>}
                        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>👁 {w.views}</span>
                        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>📅 {w.createdAt}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0, flexWrap: 'wrap' }}>
                      <button onClick={() => togglePublish(w.id)} style={{ padding: '7px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 12, background: w.published ? '#10B98122' : 'rgba(255,255,255,0.06)', color: w.published ? '#10B981' : 'rgba(255,255,255,0.4)', transition: 'all 0.15s' }}>
                        {w.published ? '✓ Published' : 'Draft'}
                      </button>
                      <button onClick={() => editWorkflow(w)} style={{ padding: '7px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer', background: 'transparent', color: 'rgba(255,255,255,0.7)', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 12 }}>Edit</button>
                      <button onClick={() => deleteWorkflow(w.id)} style={{ padding: '7px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', background: '#EF444422', color: '#EF4444', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 12 }}>Delete</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* WORKFLOW FORM */}
        {showForm && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
              <button onClick={() => { setShowForm(false); setEditingWorkflow(null); setForm(emptyWorkflow); }} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: 10, padding: '8px 16px', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700 }}>← Back</button>
              <h2 style={{ fontFamily: "'Cabinet Grotesk',sans-serif", color: '#fff', fontSize: 24, margin: 0 }}>{editingWorkflow ? 'Edit Prompt' : 'New Prompt'}</h2>
            </div>

            <div style={{ display: 'grid', gap: 20, maxWidth: 800 }}>
              {/* Thumbnail */}
              <div>
                <label style={labelStyle}>Thumbnail Image</label>
                <div className="drag-zone" onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={handleThumbnailDrop as any}
                  onClick={() => fileInputRef.current?.click()}
                  style={{ padding: 32, textAlign: 'center', cursor: 'pointer', borderColor: dragOver ? '#F59E0B' : undefined, background: dragOver ? 'rgba(245,158,11,0.05)' : undefined, position: 'relative' }}>
                  {form.thumbnail ? (
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                      <img src={form.thumbnail} alt="" style={{ height: 120, borderRadius: 10, objectFit: 'cover', maxWidth: '100%' }} />
                      <button onClick={e => { e.stopPropagation(); setForm(f => ({ ...f, thumbnail: '' })); }} style={{ position: 'absolute', top: -8, right: -8, background: '#EF4444', border: 'none', borderRadius: '50%', width: 24, height: 24, color: '#fff', cursor: 'pointer', fontSize: 12 }}>✕</button>
                    </div>
                  ) : (
                    <div>
                      <div style={{ fontSize: 32, marginBottom: 8 }}>🖼️</div>
                      <p style={{ color: 'rgba(255,255,255,0.4)', margin: 0, fontSize: 14 }}>Drag & drop image here, or click to upload</p>
                    </div>
                  )}
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleThumbnailDrop as any} style={{ display: 'none' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}>Title *</label>
                  <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value, slug: makeSlug(e.target.value) }))} placeholder="Meeting Minutes in 60 Seconds" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Niche *</label>
                  <select value={form.nicheId} onChange={e => setForm(f => ({ ...f, nicheId: e.target.value }))} style={{ ...inputStyle, appearance: 'none' }}>
                    <option value="">Select niche...</option>
                    {niches.map(n => <option key={n.id} value={n.id}>{n.icon} {n.name}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Description</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={2} placeholder="Short benefit description..." style={{ ...inputStyle, resize: 'vertical' }} />
              </div>

              <div>
                <label style={labelStyle}>Tools (one per line)</label>
                <textarea value={form.tools.join('\n')} onChange={e => setForm(f => ({ ...f, tools: e.target.value.split('\n') }))} rows={3} style={{ ...inputStyle, resize: 'vertical' }} placeholder="ChatGPT (free tier)&#10;Google Docs" />
              </div>

              <div>
                <label style={labelStyle}>Steps (one per line)</label>
                <textarea value={form.steps.join('\n')} onChange={e => setForm(f => ({ ...f, steps: e.target.value.split('\n') }))} rows={5} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Step 1&#10;Step 2&#10;Step 3" />
              </div>

              <div>
                <label style={labelStyle}>Prompt (the actual prompt users will copy)</label>
                <textarea value={form.prompt} onChange={e => setForm(f => ({ ...f, prompt: e.target.value }))} rows={8} placeholder="You are an expert... [PLACEHOLDER]..." style={{ ...inputStyle, fontFamily: 'monospace', resize: 'vertical' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}>Example Input</label>
                  <textarea value={form.exampleInput} onChange={e => setForm(f => ({ ...f, exampleInput: e.target.value }))} rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
                </div>
                <div>
                  <label style={labelStyle}>Example Output</label>
                  <textarea value={form.exampleOutput} onChange={e => setForm(f => ({ ...f, exampleOutput: e.target.value }))} rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Tips (one per line)</label>
                <textarea value={form.tips.join('\n')} onChange={e => setForm(f => ({ ...f, tips: e.target.value.split('\n') }))} rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
              </div>

              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <button onClick={() => { setForm(f => ({ ...f, published: true })); setTimeout(saveWorkflow, 50); }} disabled={saving} style={{ background: '#F59E0B', color: '#1A1410', border: 'none', borderRadius: 12, padding: '14px 28px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 800, fontSize: 16, cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {saving ? '⏳ Saving...' : '🚀 Publish'}
                </button>
                <button onClick={() => { setForm(f => ({ ...f, published: false })); setTimeout(saveWorkflow, 50); }} disabled={saving} style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '14px 28px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>
                  Save Draft
                </button>
              </div>
            </div>
          </div>
        )}

        {/* NICHES */}
        {activeTab === 'niches' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
              <div>
                <h2 style={{ fontFamily: "'Cabinet Grotesk',sans-serif", color: '#fff', fontSize: 28, margin: '0 0 6px' }}>Niches</h2>
                <p style={{ color: 'rgba(255,255,255,0.4)', margin: 0 }}>Manage workflow categories</p>
              </div>
              <button onClick={() => setShowNicheForm(true)} style={{ background: '#F59E0B', color: '#1A1410', border: 'none', borderRadius: 12, padding: '12px 24px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>
                + Add New Niche
              </button>
            </div>

            {showNicheForm && (
              <div style={{ background: '#1A1410', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 24, marginBottom: 24 }}>
                <h3 style={{ fontFamily: "'Cabinet Grotesk',sans-serif", color: '#fff', marginBottom: 16 }}>New Niche</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 12, alignItems: 'end' }}>
                  <div>
                    <label style={labelStyle}>Niche Name</label>
                    <input value={newNiche.name} onChange={e => setNewNiche(n => ({ ...n, name: e.target.value }))} placeholder="e.g. Marketing" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Icon (emoji)</label>
                    <input value={newNiche.icon} onChange={e => setNewNiche(n => ({ ...n, icon: e.target.value }))} style={{ ...inputStyle, width: 80, textAlign: 'center', fontSize: 20 }} />
                  </div>
                  <div>
                    <label style={labelStyle}>Color</label>
                    <input type="color" value={newNiche.color} onChange={e => setNewNiche(n => ({ ...n, color: e.target.value }))} style={{ width: 56, height: 44, borderRadius: 10, border: '1px solid rgba(255,255,255,0.12)', background: 'transparent', cursor: 'pointer', padding: 4 }} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                  <button onClick={addNiche} style={{ background: '#F59E0B', color: '#1A1410', border: 'none', borderRadius: 10, padding: '10px 20px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 800, cursor: 'pointer' }}>Add Niche</button>
                  <button onClick={() => setShowNicheForm(false)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.5)', borderRadius: 10, padding: '10px 20px', cursor: 'pointer', fontFamily: "'Cabinet Grotesk',sans-serif" }}>Cancel</button>
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
              {niches.map(n => {
                const count = workflows.filter(w => w.nicheId === n.id).length;
                return (
                  <div key={n.id} style={{ background: '#1A1410', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: n.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{n.icon}</div>
                      <div>
                        <div style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 16, color: '#fff' }}>{n.name}</div>
                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{count} workflows</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: n.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', flex: 1 }}>{n.color}</span>
                      <button onClick={() => deleteNiche(n.id)} style={{ background: '#EF444422', color: '#EF4444', border: 'none', borderRadius: 8, padding: '4px 10px', cursor: 'pointer', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, fontSize: 12 }}>Delete</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
