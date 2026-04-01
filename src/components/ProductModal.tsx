"use client";

import { X, Check, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Product, Category } from '@/types';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
}

const ProductModal = ({ isOpen, onClose, product }: ProductModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category_id: '',
    description: '',
    status: 'Active',
    image_url: '',
    glb_url: ''
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price.toString(),
        category_id: product.category_id || '',
        description: product.description || '',
        status: product.status,
        image_url: product.image_url || '',
        glb_url: product.glb_url || ''
      });
    } else {
      setFormData({
        name: '',
        price: '',
        category_id: '',
        description: '',
        status: 'Active',
        image_url: '',
        glb_url: ''
      });
    }
  }, [product, isOpen]);

  useEffect(() => {
    if (isOpen) fetchCategories();
  }, [isOpen]);

  async function fetchCategories() {
    const { data } = await supabase.from('categories').select('*').order('name');
    setCategories(data || []);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name: formData.name,
        price: parseFloat(formData.price),
        category_id: formData.category_id || null,
        description: formData.description,
        status: formData.status,
        image_url: formData.image_url,
        glb_url: formData.glb_url
      };

      if (product) {
        const { error } = await supabase
          .from('products')
          .update(payload)
          .eq('id', product.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('products')
          .insert([payload]);
        if (error) throw error;
      }
      
      onClose();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="glass" style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      right: 0, 
      bottom: 0, 
      zIndex: 1000, 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '1rem'
    }}>
      <div className="glass-card animate-fade-in" style={{ 
        width: '100%', 
        maxWidth: '600px', 
        padding: '2rem', 
        maxHeight: '90vh', 
        overflowY: 'auto',
        position: 'relative'
      }}>
        <button 
          onClick={onClose}
          disabled={loading}
          style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}
        >
          <X size={24} />
        </button>

        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>{product ? 'Edit Product' : 'Add New Product'}</h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Product Image URL</label>
            <input 
              type="text" 
              placeholder="https://example.com/image.jpg" 
              style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'white', outline: 'none' }}
              value={formData.image_url}
              onChange={(e) => setFormData({...formData, image_url: e.target.value})}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>3D Model (GLB) URL</label>
            <input 
              type="text" 
              placeholder="https://example.com/model.glb" 
              style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'white', outline: 'none' }}
              value={formData.glb_url}
              onChange={(e) => setFormData({...formData, glb_url: e.target.value})}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Product Name</label>
              <input 
                required
                type="text" 
                placeholder="e.g. Oreo Cake" 
                style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'white', outline: 'none' }}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Price ($)</label>
              <input 
                required
                type="number" 
                step="0.01"
                placeholder="0.00" 
                style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'white', outline: 'none' }}
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Category</label>
            <select 
              style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'white', outline: 'none' }}
              value={formData.category_id}
              onChange={(e) => setFormData({...formData, category_id: e.target.value})}
            >
              <option value="">Select a category</option>
              {categories.map((c: Category) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Description</label>
            <textarea 
              rows={3}
              placeholder="Tell us about this item..." 
              style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'white', outline: 'none', resize: 'none' }}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="button" onClick={onClose} disabled={loading} className="btn-secondary" style={{ flex: 1 }}>Cancel</button>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Check size={20} />}
              {product ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
