import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoutesAuth = ({ children }) => {
  if (localStorage.getItem("sb-uaofgkqifjdnzeqpfxkn-auth-token")) {
    return <Navigate to="/" />;
  }
  return <>{children}</>;
};

export default ProtectedRoutesAuth;
