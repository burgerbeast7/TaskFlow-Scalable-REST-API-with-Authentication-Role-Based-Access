import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ 
      padding: '2rem', 
      textAlign: 'center', 
      borderTop: '1px solid var(--border-color)',
      marginTop: 'auto',
      background: 'var(--bg-glass)',
      backdropFilter: 'blur(16px)',
      fontSize: '0.875rem',
      color: 'var(--text-muted)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        Designed & Built by 
        <span style={{ color: 'var(--primary-400)', fontWeight: '600' }}>Kunal Chauhan</span>
        <Heart size={14} fill="var(--danger)" color="var(--danger)" />
      </div>
    </footer>
  );
}
