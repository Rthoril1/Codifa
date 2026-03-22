import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Share2, Headphones } from 'lucide-react';
import { childSigns, meyis } from '../../data/mockData';
import { useAppContext } from '../../context/AppContext';
import { Header, Button } from '../../components/UI';

export default function ChildSignDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, toggleFavorite, favorites, addToHistory } = useAppContext();

  const sign = childSigns.find(c => c.id === id);
  const parentMeyi = sign ? meyis.find(m => m.id === sign.parent_main_sign_id) : null;

  useEffect(() => {
    if (sign) {
      addToHistory(sign.id);
    }
  }, [id, sign, addToHistory]);

  if (!sign) return <div className="page-padding">Signo no encontrado</div>;

  const isFav = favorites.includes(sign.id);

  return (
    <div className="page-wrapper" style={{paddingBottom: '80px'}}>
      <Header title={sign.title} showBack />
      
      <div className="page-padding">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px'}}>
          <h2 style={{margin: 0, color: 'var(--accent-earth)', fontSize: '1.8rem'}}>{sign.title}</h2>
          <div style={{display: 'flex', gap: '16px'}}>
            <button><Share2 size={24} color="var(--text-secondary)" /></button>
            <button onClick={() => toggleFavorite(sign.id)}>
              <Heart fill={isFav ? "var(--accent-gold)" : "none"} color={isFav ? "var(--accent-gold)" : "var(--text-secondary)"} size={24} />
            </button>
          </div>
        </div>
        
        <div style={{color: 'var(--accent-gold)', fontWeight: 'bold', marginBottom: '24px'}} onClick={() => navigate(`/signos/${parentMeyi.id}`)}>
          Hijo de {parentMeyi?.title}
        </div>

        <div style={{display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap'}}>
          {sign.tags.map(tag => (
            <span key={tag} style={{padding: '4px 12px', backgroundColor: 'var(--bg-secondary)', borderRadius: '16px', fontSize: '0.8rem', color: 'var(--text-secondary)'}}>
              {tag}
            </span>
          ))}
        </div>

        <section style={{marginBottom: '24px'}}>
          <h3 style={{fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '12px'}}>Resumen</h3>
          <p style={{fontSize: '1.05rem', lineHeight: '1.6', color: 'var(--text-secondary)'}}>
            {sign.summary}
          </p>
        </section>

        <section>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
            <h3 style={{fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0}}>Texto Completo</h3>
            <button style={{display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-gold)', fontSize: '0.9rem'}}>
              <Headphones size={18} /> Escuchar Audio
            </button>
          </div>
          <div style={{padding: '20px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-color)', whiteSpace: 'pre-wrap', lineHeight: '1.8', color: 'var(--text-primary)'}}>
            {sign.full_text}
          </div>
          
          <div style={{marginTop: '24px'}}>
            <h4 style={{color: 'var(--accent-earth)'}}>Mis Notas</h4>
            <textarea 
              placeholder="Añade tus reflexiones sobre este signo..." 
              style={{width: '100%', minHeight: '100px', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', fontFamily: 'inherit', resize: 'vertical'}}
            />
            <Button style={{marginTop: '12px', padding: '10px 16px', width: 'auto'}}>Guardar Nota</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
