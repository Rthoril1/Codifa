import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, BookOpen, Star, Clock } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { meyis, childSigns } from '../../data/mockData';
import { Card, Header, Input } from '../../components/UI';

export default function Dashboard() {
  const { user, favorites, history } = useAppContext();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Helper to find a sign by ID (could be meyi or child)
  const getSignDetails = (id) => {
    let sign = meyis.find(m => m.id === id);
    if (!sign) sign = childSigns.find(c => c.id === id);
    return sign;
  };

  const recentReads = history.map(id => getSignDetails(id)).filter(Boolean).slice(0, 3);
  const favoriteReads = favorites.map(id => getSignDetails(id)).filter(Boolean).slice(0, 3);
  const featured = meyis[0]; // Ejiogbe

  return (
    <div className="dashboard-page">
      <Header title="Inicio" />
      
      <div className="page-padding">
        <h2 style={{marginTop: 0, color: 'var(--text-primary)'}}>
          Iboru Iboya, {user?.fullName?.split(' ')[0] || 'Viajero'}
        </h2>
        
        <div style={{marginBottom: '24px'}}>
          <Input 
            placeholder="Buscar signos, historias, consejos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{backgroundColor: 'var(--card-bg)'}}
          />
        </div>

        {/* Featured Content */}
        <section style={{marginBottom: '24px'}}>
          <h3 style={{fontSize: '1.1rem', color: 'var(--accent-earth)', display: 'flex', alignItems: 'center', gap: '8px'}}>
            <Star size={18} /> Signo Destacado
          </h3>
          <Card onClick={() => navigate(`/signos/${featured.id}`)}>
            <h4 style={{margin: '0 0 8px 0', fontSize: '1.2rem'}}>{featured.title}</h4>
            <p style={{margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.4'}}>
              {featured.short_description}
            </p>
          </Card>
        </section>

        {/* Continue Reading */}
        {recentReads.length > 0 && (
          <section style={{marginBottom: '24px'}}>
            <h3 style={{fontSize: '1.1rem', color: 'var(--accent-earth)', display: 'flex', alignItems: 'center', gap: '8px'}}>
              <Clock size={18} /> Continuar Leyendo
            </h3>
            <div className="horizontal-scroll" style={{display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px', margin: '0 -20px', padding: '0 20px'}}>
              {recentReads.map(sign => (
                <div 
                  key={sign.id} 
                  onClick={() => navigate(`/signos/${sign.id}`)}
                  style={{
                    minWidth: '160px', 
                    padding: '16px', 
                    backgroundColor: 'var(--card-bg)', 
                    borderRadius: '12px',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer'
                  }}
                >
                  <h4 style={{margin: '0 0 4px 0', fontSize: '1rem'}}>{sign.title}</h4>
                  <span style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Retomar lectura</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quick Access */}
        <section style={{marginBottom: '24px'}}>
          <h3 style={{fontSize: '1.1rem', color: 'var(--accent-earth)', display: 'flex', alignItems: 'center', gap: '8px'}}>
             <BookOpen size={18} /> Acceso Rápido
          </h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
            <Card onClick={() => navigate('/signos')} className="click-card" style={{textAlign: 'center', marginBottom: 0}}>
              <BookOpen size={24} color="var(--accent-gold)" style={{margin: '0 auto 8px auto'}} />
              <div style={{fontWeight: 'bold', fontSize: '0.9rem'}}>16 Meyis</div>
            </Card>
            <Card onClick={() => navigate('/favorites')} className="click-card" style={{textAlign: 'center', marginBottom: 0}}>
              <Star size={24} color="var(--accent-gold)" style={{margin: '0 auto 8px auto'}} />
              <div style={{fontWeight: 'bold', fontSize: '0.9rem'}}>Guardados</div>
            </Card>
          </div>
        </section>

      </div>
    </div>
  );
}
