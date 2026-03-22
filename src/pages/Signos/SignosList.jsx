import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { meyis } from '../../data/mockData';
import { Header, Input, Card } from '../../components/UI';
import { Book } from 'lucide-react';

export default function SignosList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filtered = meyis.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page-wrapper" style={{paddingBottom: '20px'}}>
      <Header title="16 Meyis" />
      <div className="page-padding">
        <Input 
          placeholder="Buscar Meyi..." 
          value={search} 
          onChange={e => setSearch(e.target.value)} 
          style={{backgroundColor: 'var(--card-bg)'}}
        />
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px'}}>
          {filtered.map(meyi => (
            <Card key={meyi.id} onClick={() => navigate(`/signos/${meyi.id}`)} style={{textAlign: 'center', margin: 0}}>
              <Book size={32} color="var(--accent-gold)" style={{margin: '0 auto 12px auto'}} />
              <h3 style={{margin: '0 0 8px 0', fontSize: '1rem'}}>{meyi.title}</h3>
              <p style={{margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Ver Odun</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
