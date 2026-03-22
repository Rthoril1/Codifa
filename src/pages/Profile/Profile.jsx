import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Settings } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Header, Button, Card } from '../../components/UI';

export default function Profile() {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  if (!user) return null;

  return (
    <div className="page-wrapper" style={{paddingBottom: '20px'}}>
      <Header title="Perfil" />
      <div className="page-padding">
        <div style={{textAlign: 'center', marginBottom: '32px', marginTop: '16px'}}>
          <img 
            src={user.profilePhoto || "https://i.pravatar.cc/150"} 
            alt="Profile" 
            style={{width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--accent-earth)', marginBottom: '16px'}}
          />
          <h2 style={{margin: '0 0 8px 0', color: 'var(--text-primary)'}}>{user.fullName}</h2>
          <p style={{margin: 0, color: 'var(--text-secondary)'}}>{user.email}</p>
        </div>

        <Card style={{display: 'flex', alignItems: 'center', gap: '12px', marginTop: '16px'}}>
          <Settings size={20} color="var(--text-secondary)" />
          <span>Configuración (Próximamente)</span>
        </Card>

        <Button variant="secondary" onClick={handleLogout} style={{marginTop: '32px', color: '#ff4d4d', borderColor: '#ff4d4d'}}>
          <LogOut size={20} style={{marginRight: '8px'}} /> Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}
