import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

// Load registered users from localStorage
function loadUsers() {
  try {
    const raw = localStorage.getItem('coirtex_users');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Load currently logged-in user from sessionStorage (persists across page refreshes, clears on tab close)
function loadCurrentUser() {
  try {
    const raw = sessionStorage.getItem('coirtex_current_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers);
  const [currentUser, setCurrentUser] = useState(loadCurrentUser);

  // Register a new user — saves to localStorage so they can log in later
  const signup = useCallback((userData) => {
    // Check if email already exists
    const exists = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (exists) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    // Build the user profile object with a join date
    const now = new Date();
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const newUser = {
      name: userData.name,
      email: userData.email,
      mobile: userData.mobile,
      address: userData.address,
      password: userData.password, // In a real app this would be hashed
      memberSince: `${monthNames[now.getMonth()]} ${now.getFullYear()}`,
    };

    const updated = [...users, newUser];
    setUsers(updated);
    localStorage.setItem('coirtex_users', JSON.stringify(updated));

    return { success: true };
  }, [users]);

  // Login — validates email + password against registered users
  const login = useCallback((email, password) => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      return { success: false, error: 'No account found. Please sign up first.' };
    }
    if (user.password !== password) {
      return { success: false, error: 'Incorrect password. Please try again.' };
    }

    // Set the logged-in user (exclude password from session)
    const sessionUser = { ...user };
    delete sessionUser.password;
    setCurrentUser(sessionUser);
    sessionStorage.setItem('coirtex_current_user', JSON.stringify(sessionUser));

    return { success: true };
  }, [users]);

  // Logout — clears current session
  const logout = useCallback(() => {
    setCurrentUser(null);
    sessionStorage.removeItem('coirtex_current_user');
  }, []);

  // Update the current user's profile (also persists to registered users list)
  const updateProfile = useCallback((updatedFields) => {
    if (!currentUser) return;

    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    sessionStorage.setItem('coirtex_current_user', JSON.stringify(updatedUser));

    // Also update in the registered users list
    setUsers(prev => {
      const updated = prev.map(u =>
        u.email.toLowerCase() === currentUser.email.toLowerCase()
          ? { ...u, ...updatedFields }
          : u
      );
      localStorage.setItem('coirtex_users', JSON.stringify(updated));
      return updated;
    });
  }, [currentUser]);

  // Helper: is a user currently logged in?
  const isLoggedIn = !!currentUser;

  return (
    <AuthContext.Provider value={{ currentUser, isLoggedIn, signup, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}
