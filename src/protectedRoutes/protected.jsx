import React from "react";
import { Navigate } from 'react-router-dom';

const Protected = ({children}) => {
  if (localStorage.getItem("sb-uaofgkqifjdnzeqpfxkn-auth-token") == null) {
    return <Navigate to="/signIn" />;
  }
  return <>{children}</>;
};

export default Protected;
