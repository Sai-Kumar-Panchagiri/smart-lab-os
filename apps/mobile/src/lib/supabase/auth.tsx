import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AppState } from "react-native";
import { createAuthService, type AuthService, type AuthState } from "@smart-lab-os/api-client";
import { getMobileSupabaseClient } from "./client";
import { getMobileSupabaseConfigStatus } from "./env";

interface MobileAuthContextValue extends AuthState {
  readonly loading: boolean;
  readonly configured: boolean;
  readonly auth: AuthService | null;
}

const MobileAuthContext = createContext<MobileAuthContextValue>({
  session: null,
  user: null,
  loading: true,
  configured: false,
  auth: null
});

export function MobileAuthProvider({ children }: { readonly children: ReactNode }) {
  const { configured } = getMobileSupabaseConfigStatus();
  const [state, setState] = useState<AuthState>({ session: null, user: null });
  const [loading, setLoading] = useState<boolean>(configured);

  const client = useMemo(() => {
    if (!configured) return null;
    return getMobileSupabaseClient();
  }, [configured]);

  const auth = useMemo(() => {
    if (!client) return null;
    return createAuthService(client);
  }, [client]);

  useEffect(() => {
    if (!client || !auth) {
      setLoading(false);
      return;
    }

    let mounted = true;

    const appStateSubscription = AppState.addEventListener("change", (nextState) => {
      if (nextState === "active") {
        client.auth.startAutoRefresh();
      } else {
        client.auth.stopAutoRefresh();
      }
    });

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
      appStateSubscription.remove();
      unsubscribe();
    };
  }, [client, auth]);

  const value = useMemo<MobileAuthContextValue>(
    () => ({ ...state, loading, configured, auth }),
    [state, loading, configured, auth]
  );

  return <MobileAuthContext.Provider value={value}>{children}</MobileAuthContext.Provider>;
}

export function useMobileAuth(): MobileAuthContextValue {
  return useContext(MobileAuthContext);
}
