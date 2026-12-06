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
import SeedPage from './pages/SeedPage.jsx'

function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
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

        {import.meta.env.DEV && <Route path="seed" element={<SeedPage />} />}

        <Route element={<ProtectedRoute />}>
          <Route path="cart" element={<CartPage />} />
          <Route path="orders" element={<OrdersPage />} />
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