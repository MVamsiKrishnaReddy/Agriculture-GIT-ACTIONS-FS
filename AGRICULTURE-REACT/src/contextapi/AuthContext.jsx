import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => localStorage.getItem('isAdminLoggedIn') === 'true');
  const [isCustomerLoggedIn, setIsCustomerLoggedIn] = useState(() => localStorage.getItem('isCustomerLoggedIn') === 'true');
  const [isFarmerLoggedIn, setIsFarmerLoggedIn] = useState(() => localStorage.getItem('isFarmerLoggedIn') === 'true');

  useEffect(() => {
    localStorage.setItem('isAdminLoggedIn', isAdminLoggedIn);
    localStorage.setItem('isCustomerLoggedIn', isCustomerLoggedIn);
    localStorage.setItem('isFarmerLoggedIn', isFarmerLoggedIn);
  }, [isAdminLoggedIn, isCustomerLoggedIn, isFarmerLoggedIn]);

  // Add logout function
  const logout = () => {
    setIsAdminLoggedIn(false);
    setIsCustomerLoggedIn(false);
    setIsFarmerLoggedIn(false);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider
      value={{
        isAdminLoggedIn,
        setIsAdminLoggedIn,
        isCustomerLoggedIn,
        setIsCustomerLoggedIn,
        isFarmerLoggedIn,
        setIsFarmerLoggedIn,
        logout, // expose logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
