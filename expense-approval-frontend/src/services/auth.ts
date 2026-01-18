export type UserRole = 'EMPLOYEE' | 'MANAGER' | 'SENIOR_MANAGER';

export interface AuthState {
  role: UserRole;
  username: string;
}

const STORAGE_KEY = 'expense-approval-auth';

const roleCredentials: Record<UserRole, { username: string; password: string }> = {
  EMPLOYEE: { username: 'employee', password: 'employee123' },
  MANAGER: { username: 'manager', password: 'manager123' },
  SENIOR_MANAGER: { username: 'senior', password: 'senior123' }
};

export const login = (role: UserRole): AuthState => {
  const credentials = roleCredentials[role];
  const state: AuthState = { role, username: credentials.username };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  return state;
};

export const logout = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getAuth = (): AuthState | null => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AuthState;
  } catch {
    return null;
  }
};

export const getCredentials = (role: UserRole) => roleCredentials[role];
