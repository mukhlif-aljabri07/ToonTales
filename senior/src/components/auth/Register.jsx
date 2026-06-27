import React from 'react';
import AuthForm from './AuthForm';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (formData) => {
    const result = await register(formData);
    if (result.success) {
      navigate('/');
    } else {
      alert(result.error);
    }
  };

  return (
    <AuthForm 
      type="register" 
      onSwitch={() => navigate('/login')}
      onSubmit={handleRegister}
    />
  );
};

export default Register;