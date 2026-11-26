
import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import "./App.css";

import { checkAuth } from "./store/authslice";
import CheckAuth from "./components/common/CheckAuth";
import ShoppingLayout from "./components/shoppingview/ShoppingLayout";
import AuthLayout from "./components/auth/AuthLayout";
import AdminLayout from "./components/adminview/AdminLayout";
import { Skeleton } from "@/components/ui/skeleton";

// Lazy-loaded pages
const Authlogin = lazy(() => import("./pages/auth/login"));
const AuthRegister = lazy(() => import("./pages/auth/register"));

const AdminDashboard = lazy(() => import("./pages/adminview/dashboard"));
const AdminOrders = lazy(() => import("./pages/adminview/orders"));
const AdminFeatures = lazy(() => import("./pages/adminview/features"));
const AdminProducts = lazy(() => import("./pages/adminview/products"));

const ShoppingHome = lazy(() => import("./pages/shoppingview/home"));
const ShoppingList = lazy(() => import("./pages/shoppingview/listing"));
const ShoppingCheckout = lazy(() => import("./pages/shoppingview/checkout"));
const ShoppingAccount = lazy(() => import("./pages/shoppingview/account"));
const ShoppingPayment = lazy(() => import("./pages/shoppingview/ShoppingPayment"));
const MyOrders = lazy(() => import("./pages/shoppingview/MyOrders"));

const NotFound = lazy(() => import("./pages/notfound/NotFound"));
const UnAuthPage = lazy(() => import("./pages/UnAuthPage/UnAuthPage"));

const PageLoading = () => (
  <div className="flex min-h-[50vh] items-center justify-center bg-white">
    <Skeleton className="h-10 w-10 rounded-full" />
  </div>
);

function App() {
  const { isAuthenticated, user, isCheckingAuth } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  return (
    <div className="flex flex-col overflow-hidden bg-white">
      <Suspense fallback={<PageLoading />}>
        <Routes>
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/shop/home" replace />} />

          {/* Shopping Layout */}
          <Route path="/shop" element={<ShoppingLayout />}>
            {/* Public Routes */}
            <Route path="home" element={<ShoppingHome />} />
            <Route path="listing" element={<ShoppingList />} />

            {/* Protected Routes */}
            <Route
              path="checkout"
              element={
                isCheckingAuth ? (
                  <PageLoading />
                ) : (
                  <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                    <ShoppingCheckout />
                  </CheckAuth>
                )
              }
            />

            <Route
              path="account"
              element={
                isCheckingAuth ? (
                  <PageLoading />
                ) : (
                  <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                    <ShoppingAccount />
                  </CheckAuth>
                )
              }
            />

            <Route
              path="payment"
              element={
                isCheckingAuth ? (
                  <PageLoading />
                ) : (
                  <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                    <ShoppingPayment />
                  </CheckAuth>
                )
              }
            />

            <Route
              path="myorders"
              element={
                isCheckingAuth ? (
                  <PageLoading />
                ) : (
                  <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                    <MyOrders />
                  </CheckAuth>
                )
              }
            />
          </Route>

          {/* Authentication Routes */}
          <Route path="/auth" element={<AuthLayout />}>
            <Route
              path="login"
              element={
                isCheckingAuth ? (
                  <PageLoading />
                ) : isAuthenticated ? (
                  user?.role === "admin" ? (
                    <Navigate to="/admin/dashboard" replace />
                  ) : (
                    <Navigate to="/shop/home" replace />
                  )
                ) : (
                  <Authlogin />
                )
              }
            />

            <Route
              path="register"
              element={
                isCheckingAuth ? (
                  <PageLoading />
                ) : isAuthenticated ? (
                  user?.role === "admin" ? (
                    <Navigate to="/admin/dashboard" replace />
                  ) : (
                    <Navigate to="/shop/home" replace />
                  )
                ) : (
                  <AuthRegister />
                )
              }
            />
          </Route>

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              isCheckingAuth ? (
                <PageLoading />
              ) : (
                <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                  <div />
                </CheckAuth>
              )
            }
          />

          <Route
            path="/admin/*"
            element={
              isCheckingAuth ? (
                <PageLoading />
              ) : (
                <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                  <AdminLayout />
                </CheckAuth>
              )
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="features" element={<AdminFeatures />} />
            <Route path="products" element={<AdminProducts />} />
          </Route>

          {/* Other Routes */}
          <Route path="/unauthPage" element={<UnAuthPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
