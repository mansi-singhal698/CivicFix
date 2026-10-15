import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { NotificationProvider } from './context/NotificationContext.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { Footer } from './components/Footer.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
// Pages
import { LandingPage } from './pages/LandingPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { RegisterPage } from './pages/RegisterPage.jsx';
import { CitizenDashboard } from './pages/CitizenDashboard.jsx';
import { ReportIssuePage } from './pages/ReportIssuePage.jsx';
import { MyComplaintsPage } from './pages/MyComplaintsPage.jsx';
import { ComplaintDetailsPage } from './pages/ComplaintDetailsPage.jsx';
import { ProfilePage } from './pages/ProfilePage.jsx';
import { NotificationsPage } from './pages/NotificationsPage.jsx';
import { AdminDashboard } from './pages/AdminDashboard.jsx';
import { AdminComplaintsPage } from './pages/AdminComplaintsPage.jsx';
import { AdminUsersPage } from './pages/AdminUsersPage.jsx';
const MainLayout = () => {
    const { isAuthenticated } = useAuth();
    const location = useLocation();
    const isPublicPage = ['/', '/about', '/contact', '/login', '/register'].includes(location.pathname);
    return (<div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-200">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 gap-6">
        {/* Render Sidebar on authenticated dashboard views */}
        {isAuthenticated && !isPublicPage && (<aside className="w-64 hidden lg:block shrink-0">
            <Sidebar />
          </aside>)}

        <main className="flex-1 min-w-0">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />}/>
            <Route path="/about" element={<AboutPage />}/>
            <Route path="/contact" element={<ContactPage />}/>
            <Route path="/login" element={<LoginPage />}/>
            <Route path="/register" element={<RegisterPage />}/>

            {/* Citizen Protected Routes */}
            <Route path="/citizen/dashboard" element={<ProtectedRoute>
                  <CitizenDashboard />
                </ProtectedRoute>}/>
            <Route path="/citizen/report" element={<ProtectedRoute>
                  <ReportIssuePage />
                </ProtectedRoute>}/>
            <Route path="/citizen/my-complaints" element={<ProtectedRoute>
                  <MyComplaintsPage />
                </ProtectedRoute>}/>
            <Route path="/complaint/:id" element={<ProtectedRoute>
                  <ComplaintDetailsPage />
                </ProtectedRoute>}/>
            <Route path="/profile" element={<ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>}/>
            <Route path="/notifications" element={<ProtectedRoute>
                  <NotificationsPage />
                </ProtectedRoute>}/>

            {/* Admin Protected Routes */}
            <Route path="/admin/dashboard" element={<ProtectedRoute requireAdmin={true}>
                  <AdminDashboard />
                </ProtectedRoute>}/>
            <Route path="/admin/complaints" element={<ProtectedRoute requireAdmin={true}>
                  <AdminComplaintsPage />
                </ProtectedRoute>}/>
            <Route path="/admin/users" element={<ProtectedRoute requireAdmin={true}>
                  <AdminUsersPage />
                </ProtectedRoute>}/>

            {/* Fallback Catch-all */}
            <Route path="*" element={<Navigate to="/" replace/>}/>
          </Routes>
        </main>
      </div>

      <Footer />
    </div>);
};
export function App() {
    return (<ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <BrowserRouter>
            <MainLayout />
          </BrowserRouter>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>);
}
export default App;
