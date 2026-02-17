import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider }  from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { PrivateRoute, AdminRoute } from './components/PrivateRoute';

import Navbar  from './components/Navbar';
import Footer  from './components/Footer';

// Public pages
import Home         from './pages/Home';
import Animals      from './pages/Animals';
import AnimalDetail from './pages/AnimalDetail';
import Volunteer    from './pages/Volunteer';
import About        from './pages/About';
import Login        from './pages/Login';
import Register     from './pages/Register';

// Admin pages
import AdminLayout    from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminAnimals   from './pages/admin/AdminAnimals';
import AdminAdoptions from './pages/admin/AdminAdoptions';
import AdminVolunteers from './pages/admin/AdminVolunteers';
import AdminUsers     from './pages/admin/AdminUsers';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            {/* Auth pages — no Navbar/Footer */}
            <Route path="/login"    element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin section — protected, own layout */}
            <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
              <Route index                  element={<AdminDashboard />} />
              <Route path="animals"         element={<AdminAnimals />} />
              <Route path="animals/add"     element={<AdminAnimals />} />
              <Route path="adoptions"       element={<AdminAdoptions />} />
              <Route path="volunteers"      element={<AdminVolunteers />} />
              <Route path="users"           element={<AdminUsers />} />
            </Route>

            {/* Public + User pages — with Navbar/Footer */}
            <Route path="/*" element={
              <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/"           element={<Home />} />
                    <Route path="/animals"    element={<PrivateRoute><Animals /></PrivateRoute>} />
                    <Route path="/animals/:id" element={<PrivateRoute><AnimalDetail /></PrivateRoute>} />
                    <Route path="/volunteer"  element={<PrivateRoute><Volunteer /></PrivateRoute>} />
                    <Route path="/about"      element={<About />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            }/>
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
