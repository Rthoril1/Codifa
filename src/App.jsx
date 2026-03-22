import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import AppLayout from './layouts/AppLayout';

// Pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ForgotPassword from './pages/Auth/ForgotPassword';
import Dashboard from './pages/Dashboard/Dashboard';
import SignosList from './pages/Signos/SignosList';
import Favorites from './pages/Favorites/Favorites';
import Profile from './pages/Profile/Profile';
import MeyiDetail from './pages/Signos/MeyiDetail';
import ChildSignDetail from './pages/Signos/ChildSignDetail';

function PrivateRoute({ children }) {
  const { user } = useAppContext();
  if (!user) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          <Route path="/" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="signos">
              <Route index element={<SignosList />} />
              <Route path=":id" element={<MeyiDetail />} />
              <Route path="child/:id" element={<ChildSignDetail />} />
            </Route>
            <Route path="favorites" element={<Favorites />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
