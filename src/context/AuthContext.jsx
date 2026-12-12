import React, { createContext, useContext, useEffect, useState } from 'react';

const USERS_STORAGE_KEY = 'rp-demo-users';
const SESSION_STORAGE_KEY = 'rp-demo-session';
const REMEMBER_EMAIL_KEY = 'rp-remember-email';

// Deterministic non-plaintext digest for demo credential matching only (not real cryptographic auth)
function demoHash(input) {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `demo_${(hash >>> 0).toString(16)}`;
}

function getInitials(name) {
  const parts = String(name || 'RP')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'RP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const DEFAULT_DEMO_USER = {
  id: 'demo-user-1',
  fullName: 'Alex Rivera',
  email: 'demo@reviewpilot.dev',
  credentialDigest: demoHash('demo@reviewpilot.dev:ReviewPilot2026!'),
  workspace: 'acme-corp',
  role: 'Staff Engineer',
  createdAt: '2026-12-01T09:00:00Z',
};

function readStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([DEFAULT_DEMO_USER]));
      return [DEFAULT_DEMO_USER];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [DEFAULT_DEMO_USER];
    }
    const hasSeed = parsed.some(
      (u) => u.email?.toLowerCase() === DEFAULT_DEMO_USER.email.toLowerCase()
    );
    return hasSeed ? parsed : [DEFAULT_DEMO_USER, ...parsed];
  } catch {
    return [DEFAULT_DEMO_USER];
  }
}

function writeStoredUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage errors
  }
}

function readStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.email && parsed.fullName) {
      return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  isDemoAuth: true,
  rememberedEmail: '',
  login: async () => {},
  signup: async () => {},
  logout: () => {},
  updateProfile: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredSession);
  const [rememberedEmail, setRememberedEmail] = useState(() => {
    try {
      return localStorage.getItem(REMEMBER_EMAIL_KEY) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    readStoredUsers();
  }, []);

  const persistSession = (account) => {
    const sessionUser = {
      id: account.id,
      fullName: account.fullName,
      firstName: account.fullName.trim().split(/\s+/)[0] || account.fullName,
      initials: getInitials(account.fullName),
      email: account.email,
      workspace: account.workspace || 'acme-corp',
      role: account.role || 'Developer',
      isDemo: true,
    };
    setUser(sessionUser);
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
    } catch {
      // Ignore storage errors
    }
    return sessionUser;
  };

  const login = async ({ email, password, rememberMe }) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const users = readStoredUsers();
    const match = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!match || match.credentialDigest !== demoHash(`${normalizedEmail}:${password}`)) {
      throw new Error('Invalid email or password. Use your registered demo account or fill the demo credentials below.');
    }

    try {
      if (rememberMe) {
        localStorage.setItem(REMEMBER_EMAIL_KEY, normalizedEmail);
        setRememberedEmail(normalizedEmail);
      } else {
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
        setRememberedEmail('');
      }
    } catch {
      // Ignore storage errors
    }

    return persistSession(match);
  };

  const signup = async ({ fullName, email, password }) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(fullName || '').trim();
    const users = readStoredUsers();

    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      throw new Error('An account with this email already exists in the local demo directory.');
    }

    const newAccount = {
      id: `demo-user-${Date.now()}`,
      fullName: cleanName,
      email: normalizedEmail,
      credentialDigest: demoHash(`${normalizedEmail}:${password}`),
      workspace: 'acme-corp',
      role: 'Developer',
      createdAt: new Date().toISOString(),
    };

    writeStoredUsers([...users, newAccount]);
    return persistSession(newAccount);
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const updateProfile = ({ fullName, email }) => {
    if (!user) return;
    const cleanName = String(fullName || user.fullName).trim();
    const cleanEmail = String(email || user.email).trim().toLowerCase();
    const updatedSession = {
      ...user,
      fullName: cleanName,
      firstName: cleanName.split(/\s+/)[0] || cleanName,
      initials: getInitials(cleanName),
      email: cleanEmail,
    };
    setUser(updatedSession);
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updatedSession));
      const users = readStoredUsers().map((u) =>
        u.id === user.id ? { ...u, fullName: cleanName, email: cleanEmail } : u
      );
      writeStoredUsers(users);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isDemoAuth: true,
        rememberedEmail,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
