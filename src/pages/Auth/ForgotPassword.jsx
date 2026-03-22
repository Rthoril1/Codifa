import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button, Input, Card } from '../../components/UI';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();
    if (email) {
      setSent(true);
    }
  };

  return (
    <div className="page-padding" style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', backgroundColor: 'var(--bg-secondary)'}}>
      <div style={{textAlign: 'center', marginBottom: '2rem'}}>
        <h1 style={{color: 'var(--accent-earth)', fontSize: '2.5rem', margin: 0}}>Ifá Signos</h1>
      </div>
      
      <Card>
        <h2 style={{marginTop: 0, marginBottom: '1.5rem'}}>Recuperar Contraseña</h2>
        {!sent ? (
          <form onSubmit={handleReset}>
            <p style={{color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem'}}>
              Introduce tu correo y te enviaremos instrucciones para recuperar tu acceso.
            </p>
            <Input 
              label="Correo Electrónico" 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Introduce tu correo"
              required
            />
            <Button type="submit" style={{marginTop: '1rem'}}>Enviar Enlace</Button>
          </form>
        ) : (
          <div style={{textAlign: 'center', padding: '1rem'}}>
            <h3 style={{color: 'var(--accent-gold)'}}>¡Enlace Enviado!</h3>
            <p style={{color: 'var(--text-secondary)'}}>Revisa tu bandeja de entrada para continuar.</p>
            <Button variant="secondary" onClick={() => navigate('/login')} style={{marginTop: '1.5rem'}}>Volver al Login</Button>
          </div>
        )}
      </Card>
      
      <div style={{textAlign: 'center', marginTop: '1.5rem'}}>
        <Link to="/login" style={{color: 'var(--accent-earth)', fontWeight: 'bold'}}>Volver atrás</Link>
      </div>
    </div>
  );
}
