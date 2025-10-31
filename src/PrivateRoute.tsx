import React, { JSX } from "react";
import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  element: JSX.Element;
  token: string | null;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ element, token }) => {
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return element;
};

export default PrivateRoute;
