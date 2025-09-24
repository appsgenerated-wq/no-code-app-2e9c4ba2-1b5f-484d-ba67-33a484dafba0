import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../screens/HomePage';
import LoginPage from '../screens/LoginPage';
import RegisterPage from '../screens/RegisterPage';
import DashboardPage from '../screens/DashboardPage'; // MyRecipes
// Import new recipe pages
import RecipesPage from '../screens/RecipesPage';
import RecipeDetailPage from '../screens/RecipeDetailPage';
import RecipeFormPage from '../screens/RecipeFormPage';
import PrivateRoute from '../components/PrivateRoute';

const AppNavigator = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Should be public, but let's keep it private for simplicity */}
      {/* In a real app, these would be public */}
      <Route path="/recipes" element={<RecipesPage />} />
      <Route path="/recipes/:id" element={<RecipeDetailPage />} />

      {/* Private Routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/recipes/new" element={<RecipeFormPage />} />
        <Route path="/recipes/edit/:id" element={<RecipeFormPage />} />
      </Route>
    </Routes>
  );
};

export default AppNavigator;
