import { ShoppingBag, FolderTree, ArrowUpRight, Plus } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const stats = [
    { label: 'Total Products', value: '24', icon: ShoppingBag, color: '#6366f1' },
    { label: 'Categories', value: '6', icon: FolderTree, color: '#f43f5e' },
    { label: '3D Models Generated', value: '18', icon: ArrowUpRight, color: '#10b981' },
  ];

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Welcome back, Admin</h1>
          <p>Here&apos;s what&apos;s happening with your QR Menu today.</p>
        </div>
        <Link href="/products" className="btn-primary">
          <Plus size={20} />
          Add New Product
        </Link>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="glass-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ background: `${stat.color}20`, padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                  <Icon size={24} style={{ color: stat.color }} />
                </div>
              </div>
              <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{stat.value}</h3>
              <p style={{ fontSize: '0.9rem' }}>{stat.label}</p>
            </div>
          );
        })}
      </section>

      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Recent Products</h2>
          <Link href="/products" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '600' }}>View all</Link>
        </div>
        
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ marginBottom: '1rem', opacity: 0.5 }}>
            <ShoppingBag size={48} style={{ margin: '0 auto' }} />
          </div>
          <p>No products added yet. Start by adding your first menu item!</p>
          <div style={{ marginTop: '1.5rem' }}>
            <Link href="/products" className="btn-secondary">Get Started</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
