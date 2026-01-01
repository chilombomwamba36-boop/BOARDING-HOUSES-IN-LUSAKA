import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Listings from './pages/Listings';
import ListingDetails from './pages/ListingDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Advertise from './pages/Advertise';
import Universities from './pages/Universities';
import AdminDashboard from './pages/admin/AdminDashboard';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import AddListing from './pages/owner/AddListing';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="advertise" element={<Advertise />} />
          <Route path="universities" element={<Universities />} />
          <Route path="listings" element={<Listings />} />
          <Route path="listings/:id" element={<ListingDetails />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="owner" element={<OwnerDashboard />} />
          <Route path="owner/add-listing" element={<AddListing />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
