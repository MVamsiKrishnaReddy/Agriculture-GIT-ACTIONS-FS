import AdminNavBar from './admin/AdminNavBar';
import CustomerNavBar from './customer/CustomerNavBar';
import FarmerNavBar from './farmer/FarmerNavBar';
import MainNavBar from './main/MainNavBar';
import { BrowserRouter } from 'react-router-dom';
import { useAuth, AuthProvider } from './contextapi/AuthContext';

function AppContent() {
  const { isAdminLoggedIn, isCustomerLoggedIn, isFarmerLoggedIn } = useAuth();

  return (
    <BrowserRouter>
      {isAdminLoggedIn ? (
        <AdminNavBar />
      ) : isCustomerLoggedIn ? (
        <CustomerNavBar />
      ) : isFarmerLoggedIn ? (
        <FarmerNavBar />
      ) : (
        <MainNavBar />
      )}
      {/* <CustomerNavBar/> */}
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
