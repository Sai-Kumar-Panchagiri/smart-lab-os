"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { createAuthService, type AuthService, type AuthState } from "@smart-lab-os/api-client";
import { getWebBrowserSupabaseClient } from "./client";
import { getWebSupabaseConfigStatus } from "./env";

interface WebAuthContextValue extends AuthState {
  readonly loading: boolean;
  readonly configured: boolean;
  readonly auth: AuthService | null;
}

const WebAuthContext = createContext<WebAuthContextValue>({
  session: null,
  user: null,
  loading: true,
  configured: false,
  auth: null
});

export function WebAuthProvider({ children }: { readonly children: ReactNode }) {
  const { configured } = getWebSupabaseConfigStatus();
  const [state, setState] = useState<AuthState>({ session: null, user: null });
  const [loading, setLoading] = useState<boolean>(configured);

  const auth = useMemo(() => {
    if (!configured) return null;
    return createAuthService(getWebBrowserSupabaseClient());
  }, [configured]);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    let mounted = true;
    auth
      .getSession()
      .then((session) => {
        if (!mounted) return;
        setState({ session, user: session?.user ?? null });
        setLoading(false);
      })
      .catch(() => {
        if (!mounted) return;
        setLoading(false);
      });

    const unsubscribe = auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setState({ session, user: session?.user ?? null });
    });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, [auth]);

  const value = useMemo<WebAuthContextValue>(
    () => ({ ...state, loading, configured, auth }),
    [state, loading, configured, auth]
  );

  return <WebAuthContext.Provider value={value}>{children}</WebAuthContext.Provider>;
}

export function useWebAuth(): WebAuthContextValue {
  return useContext(WebAuthContext);
}
