"use client";

import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Edit, Trash, Loader2 } from 'lucide-react';
import ModelViewer from '@/components/ModelViewer';
import ProductModal from '@/components/ProductModal';
import { supabase } from '@/lib/supabase';
import { Product } from '@/types';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          categories (name)
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      setProducts(products.filter((p: Product) => p.id !== id));
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const filteredProducts = products.filter((p: Product) => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1>Products</h1>
          <p>Manage your menu items and their 3D previews.</p>
        </div>
        <button className="btn-primary" onClick={openAddModal}>
          <Plus size={20} />
          Add Product
        </button>
      </header>

      <div className="glass-card" style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', padding: '1rem' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
          <input 
            type="text" 
            placeholder="Search products..." 
            style={{ 
              width: '100%', 
              padding: '0.75rem 1rem 0.75rem 3rem', 
              background: 'rgba(255, 255, 255, 0.05)', 
              border: '1px solid var(--surface-border)',
              borderRadius: 'var(--radius-md)',
              color: 'white',
              outline: 'none'
            }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn-secondary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Filter size={18} />
          Filter
        </button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <Loader2 className="animate-spin" size={32} />
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filteredProducts.map((product: Product) => (
            <div key={product.id} className="glass-card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '220px', position: 'relative', background: '#000' }}>
                <ModelViewer 
                  src={product.glb_url} 
                  poster={product.image_url} 
                  alt={product.name} 
                />
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.5)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)', backdropFilter: 'blur(4px)', zIndex: 5 }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: product.status === 'Active' ? '#10b981' : '#f43f5e' }}>{product.status}</span>
                </div>
              </div>

              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <div>
                    <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.25rem' }}>{product.categories?.name || 'Uncategorized'}</p>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{product.name}</h3>
                  </div>
                  <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>${Number(product.price).toFixed(2)}</p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
                  <button className="btn-secondary" style={{ flex: 1, fontSize: '0.85rem', padding: '0.5rem' }} onClick={() => openEditModal(product)}>
                    <Edit size={16} />
                    Edit
                  </button>
                  <button className="btn-secondary" style={{ flex: 1, fontSize: '0.85rem', padding: '0.5rem', color: 'var(--accent)', borderColor: 'rgba(244, 63, 94, 0.2)' }} onClick={() => product.id && handleDelete(product.id)}>
                    <Trash size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          <button 
            style={{ 
              border: '2px dashed var(--surface-border)', 
              borderRadius: 'var(--radius-lg)', 
              background: 'transparent', 
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              color: 'var(--text-dim)',
              minHeight: '320px',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--surface-border)'}
            onClick={openAddModal}
          >
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
              <Plus size={32} />
            </div>
            <span>Add New Product</span>
          </button>
        </div>
      )}

      <ProductModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          fetchProducts();
        }} 
        product={editingProduct} 
      />
    </div>
  );
}
