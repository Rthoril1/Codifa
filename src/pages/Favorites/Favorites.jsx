import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { meyis, childSigns } from '../../data/mockData';
import { Header, Card } from '../../components/UI';
import { Book, Star } from 'lucide-react';

export default function Favorites() {
  const { favorites } = useAppContext();
  const navigate = useNavigate();

  const getSignDetails = (id) => {
    let sign = meyis.find(m => m.id === id);
    if (!sign) sign = childSigns.find(c => c.id === id);
    return sign;
  };

  const favoriteSigns = favorites.map(id => getSignDetails(id)).filter(Boolean);

  return (
    <div className="page-wrapper" style={{paddingBottom: '20px'}}>
      <Header title="Guardados" />
      <div className="page-padding">
        {favoriteSigns.length === 0 ? (
          <div style={{textAlign: 'center', marginTop: '40px', color: 'var(--text-secondary)'}}>
            <Star size={48} color="var(--border-color)" style={{margin: '0 auto 16px auto'}} />
            <p>Aún no has guardado ningún signo favorito.</p>
          </div>
        ) : (
          <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            {favoriteSigns.map(sign => {
               const isChild = sign.id.startsWith('child-');
               const path = isChild ? `/signos/child/${sign.id}` : `/signos/${sign.id}`;
               return (
                 <Card key={sign.id} onClick={() => navigate(path)} style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                   <Book size={24} color="var(--accent-gold)" />
                   <div>
                     <h3 style={{margin: '0 0 4px 0', fontSize: '1.1rem'}}>{sign.title}</h3>
                     <p style={{margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                       {isChild ? 'Signo Omoluo' : 'Signo Meyi'}
                     </p>
                   </div>
                 </Card>
               );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
