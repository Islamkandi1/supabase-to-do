import React, { createContext, useEffect, useState } from "react";
import supabase from "../supabase-client";

export const sessionContext = createContext();

const SessionUser = ({children}) => {
  const [session, setSession] = useState(null);

  //  get session and follow session==================================================
  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <sessionContext.Provider value={{ session, setSession }}>
      {children}
    </sessionContext.Provider>
  );
};

export default SessionUser;
