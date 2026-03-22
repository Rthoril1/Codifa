import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { Button, Input, Card } from '../../components/UI';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (email && password && name) {
      // Mock directly logging in after register
      login(email, password);
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="page-padding" style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', backgroundColor: 'var(--bg-secondary)'}}>
      <div style={{textAlign: 'center', marginBottom: '2rem'}}>
        <h1 style={{color: 'var(--accent-earth)', fontSize: '2.5rem', margin: 0}}>Ifá Signos</h1>
        <p style={{color: 'var(--text-secondary)'}}>Crea tu cuenta</p>
      </div>
      
      <Card>
        <h2 style={{marginTop: 0, marginBottom: '1.5rem'}}>Registro</h2>
        <form onSubmit={handleRegister}>
          <Input 
            label="Nombre Completo" 
            type="text" 
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Juan Perez"
            required
          />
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
            placeholder="Crea una contraseña segura"
            required
          />
          <Button type="submit" style={{marginTop: '1rem'}}>Crear Cuenta</Button>
        </form>
      </Card>
      
      <div style={{textAlign: 'center', marginTop: '1.5rem'}}>
        <span style={{color: 'var(--text-secondary)'}}>¿Ya tienes cuenta? </span>
        <Link to="/login" style={{color: 'var(--accent-earth)', fontWeight: 'bold'}}>Inicia Sesión</Link>
      </div>
    </div>
  );
}
