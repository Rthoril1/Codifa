import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { Button, Input, Card } from '../../components/UI';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      login(email, password);
      // Ensure replacing history so back button exits app rather than back to login
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="page-padding" style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', backgroundColor: 'var(--bg-secondary)'}}>
      <div style={{textAlign: 'center', marginBottom: '2rem'}}>
        <h1 style={{color: 'var(--accent-earth)', fontSize: '2.5rem', margin: 0}}>Ifá Signos</h1>
        <p style={{color: 'var(--text-secondary)'}}>Sabiduría ancestral en tus manos</p>
      </div>
      
      <Card>
        <h2 style={{marginTop: 0, marginBottom: '1.5rem'}}>Iniciar Sesión</h2>
        <form onSubmit={handleLogin}>
          <Input 
            label="Correo Electrónico" 
            type="email" 
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Introduce tu correo"
            required
          />
          <Input 
            label="Contraseña" 
            type="password" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Introduce tu contraseña"
            required
          />
          <div style={{textAlign: 'right', marginBottom: '1rem'}}>
            <Link to="/forgot-password" style={{color: 'var(--accent-gold)', fontSize: '0.85rem'}}>¿Olvidaste tu contraseña?</Link>
          </div>
          <Button type="submit">Entrar</Button>
        </form>
      </Card>
      
      <div style={{textAlign: 'center', marginTop: '1.5rem'}}>
        <span style={{color: 'var(--text-secondary)'}}>¿No tienes cuenta? </span>
        <Link to="/register" style={{color: 'var(--accent-earth)', fontWeight: 'bold'}}>Regístrate</Link>
      </div>
    </div>
  );
}
