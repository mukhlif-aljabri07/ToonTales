import React from 'react';
import AuthForm from './AuthForm';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (formData) => {
    const result = await login(formData.email, formData.password);
    if (result.success) {
      navigate('/');
    } else {
      alert(result.error);
    }
  };

  return (
    <AuthForm 
      type="login" 
      onSwitch={() => navigate('/register')}
      onSubmit={handleLogin}
    />
  );
};

export default Login;