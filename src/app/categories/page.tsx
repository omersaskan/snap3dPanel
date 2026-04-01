"use client";

import { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash, FolderTree, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Category } from '@/types';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredCategories = categories.filter((c: Category) => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1>Categories</h1>
          <p>Organize your menu items into logical groups.</p>
        </div>
        <button className="btn-primary" onClick={() => {/* TODO: Add Modal Trigger */}}>
          <Plus size={20} />
          Add Category
        </button>
      </header>

      <div className="glass-card" style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', padding: '1rem' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
          <input 
            type="text" 
            placeholder="Search categories..." 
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
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <Loader2 className="animate-spin" size={32} />
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {filteredCategories.map((category: Category) => (
            <div key={category.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)', color: 'var(--primary)' }}>
                    <FolderTree size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{category.name}</h3>
                    <p style={{ fontSize: '0.8rem' }}>{category.item_count || 0} Items</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button title="Edit" style={{ background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}>
                    <Edit size={18} />
                  </button>
                  <button title="Delete" style={{ background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer' }}>
                    <Trash size={18} />
                  </button>
                </div>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  View Items
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}

          <button 
            onClick={() => {/* TODO: Add Modal Trigger */}}
            style={{ 
              border: '2px dashed var(--surface-border)', 
              borderRadius: 'var(--radius-lg)', 
              background: 'transparent', 
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              color: 'var(--text-dim)',
              padding: '2rem',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--surface-border)'}
          >
            <Plus size={24} />
            <span style={{ fontSize: '0.9rem' }}>New Category</span>
          </button>
        </div>
      )}
    </div>
  );
}
