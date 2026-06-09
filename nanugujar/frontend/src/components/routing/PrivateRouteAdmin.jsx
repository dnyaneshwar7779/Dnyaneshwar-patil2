import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

const PrivateRouteAdmin = () => {
  const { admin, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  return admin ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

export default PrivateRouteAdmin;
