import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';
import { ROLES } from '../utils/constants';

// Public Pages
import Home from '../pages/public/Home';
import ProductList from '../pages/public/ProductList';
import ProductDetail from '../pages/public/ProductDetail';
import Login from '../pages/public/Login';
import Register from '../pages/public/Register';
import NotFound from '../pages/public/NotFound';

// Customer Pages
import Cart from '../pages/user/Cart';
import Wishlist from '../pages/user/Wishlist';
import Checkout from '../pages/user/Checkout';
import OrderSuccess from '../pages/user/OrderSuccess';
import Orders from '../pages/user/Orders';
import OrderDetail from '../pages/user/OrderDetail';
import Returns from '../pages/user/Returns';
import Profile from '../pages/user/Profile';

// Seller Portal Pages
import SellerDashboard from '../pages/seller/SellerDashboard';
import MyProducts from '../pages/seller/MyProducts';
import ProductForm from '../pages/seller/ProductForm';
import SellerOrders from '../pages/seller/SellerOrders';
import SellerReturns from '../pages/seller/SellerReturns';

// Admin Console Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageUsers from '../pages/admin/ManageUsers';
import ManageSellers from '../pages/admin/ManageSellers';
import ManageProducts from '../pages/admin/ManageProducts';
import ManageCategories from '../pages/admin/ManageCategories';
import ManageBrands from '../pages/admin/ManageBrands';
import ManageBanners from '../pages/admin/ManageBanners';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/c/:categorySlug" element={<ProductList />} />
      <Route path="/product/:slug" element={<ProductDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Authenticated User Protected Routes */}
      <Route
        path="/cart"
        element={<Cart />}
      />
      <Route
        path="/wishlist"
        element={
          <ProtectedRoute>
            <Wishlist />
          </ProtectedRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />
      <Route
        path="/order-success/:id"
        element={
          <ProtectedRoute>
            <OrderSuccess />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders/:id"
        element={
          <ProtectedRoute>
            <OrderDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/returns"
        element={
          <ProtectedRoute>
            <Returns />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Seller Portal Routes (RBAC: SELLER or ADMIN) */}
      <Route
        path="/seller"
        element={
          <RoleRoute allowedRoles={[ROLES.SELLER, ROLES.ADMIN]}>
            <SellerDashboard />
          </RoleRoute>
        }
      />
      <Route
        path="/seller/products"
        element={
          <RoleRoute allowedRoles={[ROLES.SELLER, ROLES.ADMIN]}>
            <MyProducts />
          </RoleRoute>
        }
      />
      <Route
        path="/seller/products/new"
        element={
          <RoleRoute allowedRoles={[ROLES.SELLER, ROLES.ADMIN]}>
            <ProductForm />
          </RoleRoute>
        }
      />
      <Route
        path="/seller/products/edit/:id"
        element={
          <RoleRoute allowedRoles={[ROLES.SELLER, ROLES.ADMIN]}>
            <ProductForm />
          </RoleRoute>
        }
      />
      <Route
        path="/seller/orders"
        element={
          <RoleRoute allowedRoles={[ROLES.SELLER, ROLES.ADMIN]}>
            <SellerOrders />
          </RoleRoute>
        }
      />
      <Route
        path="/seller/returns"
        element={
          <RoleRoute allowedRoles={[ROLES.SELLER, ROLES.ADMIN]}>
            <SellerReturns />
          </RoleRoute>
        }
      />

      {/* Admin Console Routes (RBAC: ADMIN) */}
      <Route
        path="/admin"
        element={
          <RoleRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminDashboard />
          </RoleRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <RoleRoute allowedRoles={[ROLES.ADMIN]}>
            <ManageUsers />
          </RoleRoute>
        }
      />
      <Route
        path="/admin/sellers"
        element={
          <RoleRoute allowedRoles={[ROLES.ADMIN]}>
            <ManageSellers />
          </RoleRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <RoleRoute allowedRoles={[ROLES.ADMIN]}>
            <ManageProducts />
          </RoleRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <RoleRoute allowedRoles={[ROLES.ADMIN]}>
            <ManageCategories />
          </RoleRoute>
        }
      />
      <Route
        path="/admin/brands"
        element={
          <RoleRoute allowedRoles={[ROLES.ADMIN]}>
            <ManageBrands />
          </RoleRoute>
        }
      />
      <Route
        path="/admin/banners"
        element={
          <RoleRoute allowedRoles={[ROLES.ADMIN]}>
            <ManageBanners />
          </RoleRoute>
        }
      />

      {/* 404 Catch-All */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
