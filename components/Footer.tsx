import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: '#1A1410', color: 'rgba(255,255,255,0.7)', padding: '60px 24px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, marginBottom: 48 }}>
          
          {/* Column 1: Logo and Description */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              {/* ✅ NAYA LOGO YAHAN HAI */}
              <Image 
                src="/image/logo.png" 
                alt="Free Up AI Logo" 
                width={36} 
                height={36} 
                style={{ borderRadius: 8 }}
              />
              <span style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: 900, fontSize: 16, color: '#fff' }}>
                freeupai.online
              </span>
            </div>
            
            <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 240 }}>
              freeupai.online helps you use AI tools smarter by giving you tested workflows and prompts. No coding, no APIs, just copy, paste, and adapt.
            </p>
          </div>

          {/* Column 2: Workflows */}
          <div>
            <h4 style={{ fontFamily: "'Cabinet Grotesk',sans-serif", color: '#fff', marginBottom: 16, fontSize: 15 }}>Workflows</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Business', 'Creators', 'Students', 'Freelancers', 'Daily Life'].map(n => (
                <Link key={n} href={`/workflows?niche=${n.toLowerCase().replace(' ', '-')}`} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: 14, transition: 'color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#F59E0B')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                  {n}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 style={{ fontFamily: "'Cabinet Grotesk',sans-serif", color: '#fff', marginBottom: 16, fontSize: 15 }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Link href="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: 14 }}
                onMouseEnter={e => (e.currentTarget.style.color = '#F59E0B')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>Home</Link>
              <Link href="/workflows" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: 14 }}
                onMouseEnter={e => (e.currentTarget.style.color = '#F59E0B')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>All Workflows</Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 13, margin: 0 }}>© 2024 freeupai.online · All workflows are free to use.</p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', margin: 0, fontStyle: 'italic' }}>
            ⚠️ Always review AI output before using it for important decisions.
          </p>
        </div>
      </div>
    </footer>
  );
}