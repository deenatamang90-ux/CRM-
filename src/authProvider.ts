import { AuthProvider } from 'react-admin';

export const authProvider: AuthProvider = {
  // Called when the user attempts to log in
  login: async ({ username }: { username: string }) => {
    const role = username === 'admin' ? 'admin' : 'staff';
    localStorage.setItem('auth', JSON.stringify({ username, role }));
    return Promise.resolve();
  },

  // Called when the user logs out
  logout: async () => {
    localStorage.removeItem('auth');
    return Promise.resolve();
  },

  // Checks if the user is authenticated
  checkAuth: async () =>
    localStorage.getItem('auth') ? Promise.resolve() : Promise.reject(),

  // Called when the API returns an error (like 401 / 403)
  checkError: async (error: any) => {
    const status = error.status;
    if (status === 401 || status === 403) {
      localStorage.removeItem('auth');
      return Promise.reject();
    }
    return Promise.resolve();
  },

  // Returns the user permissions / role
  getPermissions: async () => {
    const auth = JSON.parse(localStorage.getItem('auth') || '{}');
    return auth.role;
  },
};
