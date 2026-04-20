'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav style={{
      background: 'rgba(251,248,243,0.92)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(26,20,16,0.08)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
  {/* Apna Logo Image */}
  <Image 
    src="/image/logo.png" 
    alt="Free Up AI Logo" 
    width={36} 
    height={36} 
    style={{ objectFit: 'contain' }} 
  />
  <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 900, fontSize: 18, color: '#1A1410', letterSpacing: '-0.02em' }}>
    FreeUp AI<span style={{ color: '#F59E0B' }}></span>
  </span>
</Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }} className="hidden-mobile">
          <Link href="/" style={{ padding: '8px 16px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 600, fontSize: 14, color: '#3D3530', textDecoration: 'none', borderRadius: 8, transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,20,16,0.05)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            Home
          </Link>
          <Link href="/workflows" style={{ padding: '8px 16px', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 600, fontSize: 14, color: '#3D3530', textDecoration: 'none', borderRadius: 8, transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(26,20,16,0.05)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            Workflows
          </Link>
          <Link href="/workflows" className="btn-primary" style={{ padding: '9px 20px', fontSize: 14 }}>
            Browse Free Workflows →
          </Link>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, display: 'none' }} className="show-mobile">
          <div style={{ width: 22, height: 2, background: '#1A1410', marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 22, height: 2, background: '#1A1410', marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 22, height: 2, background: '#1A1410', borderRadius: 2 }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: '#FBF8F3', borderTop: '1px solid rgba(26,20,16,0.08)', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Link href="/" onClick={() => setOpen(false)} style={{ padding: '10px 0', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, color: '#1A1410', textDecoration: 'none' }}>Home</Link>
          <Link href="/workflows" onClick={() => setOpen(false)} style={{ padding: '10px 0', fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 700, color: '#1A1410', textDecoration: 'none' }}>Workflows</Link>
          <Link href="/workflows" onClick={() => setOpen(false)} className="btn-primary" style={{ marginTop: 8, justifyContent: 'center' }}>Browse Workflows →</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
