import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ChevronRight } from 'lucide-react';
import { meyis, childSigns } from '../../data/mockData';
import { useAppContext } from '../../context/AppContext';
import { Header, Card, Button } from '../../components/UI';

export default function MeyiDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFavorite, favorites, addToHistory } = useAppContext();

  const meyi = meyis.find(m => m.id === id);
  const children = childSigns.filter(c => c.parent_main_sign_id === id);

  useEffect(() => {
    if (meyi) {
      addToHistory(meyi.id);
    }
  }, [id, meyi, addToHistory]);

  if (!meyi) return <div className="page-padding">Signo no encontrado</div>;

  const isFav = favorites.includes(meyi.id);

  return (
    <div className="page-wrapper" style={{paddingBottom: '80px'}}>
      <Header title={meyi.title} showBack />
      
      <div className="page-padding">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
          <h2 style={{margin: 0, color: 'var(--accent-earth)', fontSize: '1.8rem'}}>{meyi.title}</h2>
          <button onClick={() => toggleFavorite(meyi.id)} style={{color: isFav ? 'var(--accent-gold)' : 'var(--text-secondary)'}}>
            <Heart fill={isFav ? "var(--accent-gold)" : "none"} size={28} />
          </button>
        </div>

        <section style={{marginBottom: '24px'}}>
          <p style={{fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-primary)'}}>
            {meyi.short_description}
          </p>
          <div style={{marginTop: '16px', padding: '16px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', lineHeight: '1.6'}}>
            {meyi.long_description}
          </div>
        </section>

        <section>
          <h3 style={{color: 'var(--accent-earth)', marginBottom: '16px'}}>Los 16 Omoluos (Hijos de {meyi.title})</h3>
          <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            {children.map(child => (
              <div 
                key={child.id} 
                onClick={() => navigate(`/signos/child/${child.id}`)}
                style={{
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '16px', 
                  backgroundColor: 'var(--card-bg)', 
                  borderRadius: '12px',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer'
                }}
              >
                <div style={{fontWeight: '600', fontSize: '1.05rem'}}>{child.title}</div>
                <ChevronRight size={20} color="var(--text-secondary)" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
