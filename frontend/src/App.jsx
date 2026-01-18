import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useContext } from "react";
import HomePage from "./pages/Home";
import ProductPage from "./pages/Product";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import MainLayout from "./layout/MainLayout";
import AuthLayout from "./layout/AuthLayout";
import CartPage from "./pages/Cart";
import Toast from "./components/Toast";
import { CartContext } from "./context/CartContext";
import CheckoutPage from "./pages/Checkout";
import OrderSuccessPage from "./pages/OrderSuccess";
import OrderDetailsPage from "./pages/OrderDetail";
import OrderHistoryPage from "./pages/OrderHistory";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const { toast } = useContext(CartContext);

  return (
    <Router>
      <ScrollToTop />
      {toast && <Toast {...toast} />}
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <HomePage />
            </MainLayout>
          }
        />

        <Route
          path="/product/:id"
          element={
            <MainLayout>
              <ProductPage />
            </MainLayout>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <MainLayout>
                <CartPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/login"
          element={
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          }
        />

        <Route
          path="/register"
          element={
            <AuthLayout>
              <RegisterPage />
            </AuthLayout>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <AuthLayout>
                <CheckoutPage />
              </AuthLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/order/success"
          element={
            <ProtectedRoute>
              <MainLayout>
                <OrderSuccessPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/order"
          element={
            <ProtectedRoute>
              <MainLayout>
                <OrderHistoryPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/order/:id"
          element={
            <ProtectedRoute>
              <MainLayout>
                <OrderDetailsPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
