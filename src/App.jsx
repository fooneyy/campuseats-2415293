import { lazy, Suspense } from 'react'
import { Routes, Route, Outlet } from 'react-router'
import { useVendors } from './hooks/useVendors.js'

import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import FavouritesPage from './pages/FavouritesPage.jsx'
import HomePage from './pages/HomePage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import RoleRoute from './components/RoleRoute.jsx'
import BecomeVendorPage from './pages/BecomeVendorPage.jsx'
import { Loading } from './components/Status.jsx'

const SeedPage = lazy(() => import('./pages/SeedPage.jsx'))
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'))
const VendorDashboardPage = lazy(() => import('./pages/VendorDashboardPage.jsx'))

function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

function App() {
  const { vendors, loading, error, reload } = useVendors()

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <HomePage
              vendors={vendors}
              loading={loading}
              error={error}
              reload={reload}
            />
          }
        />
        <Route path="vendor/:id" element={<VendorPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        {import.meta.env.DEV && (
          <Route element={<RoleRoute roles={['admin']} />}>
            <Route path="seed" element={<SeedPage />} />
          </Route>
        )}

        <Route element={<ProtectedRoute />}>
          <Route path="cart" element={<CartPage />} />
          <Route path="orders" element={<OrdersPage />} />
        </Route>

        <Route element={<RoleRoute roles={['vendor']} />}>
          <Route path="dashboard" element={<VendorDashboardPage />} />
        </Route>

        <Route element={<RoleRoute roles={['admin']} />}>
          <Route path="admin" element={<AdminPage />} />
        </Route>

        <Route element={<RoleRoute roles={['student']} />}>
          <Route path="become-vendor" element={<BecomeVendorPage />} />
        </Route>

        <Route
          path="favourites"
          element={
            <FavouritesPage
              vendors={vendors}
              loading={loading}
              error={error}
              reload={reload}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App