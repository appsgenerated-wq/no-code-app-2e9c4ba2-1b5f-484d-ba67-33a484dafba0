import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import recipeService from '../services/recipeService';
import Button from '../components/Button';
import Header from '../components/Header';
import RecipeCard from '../components/RecipeCard';
import { PlusIcon } from '@heroicons/react/24/solid';

const DashboardPage = () => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMyRecipes = async () => {
      if (!user) return;
      try {
        setLoading(true);
        // Manifest doesn't have a built-in endpoint for this, 
        // so we fetch all and filter client-side.
        // A custom endpoint would be better for performance.
        const allRecipes = await recipeService.getAll();
        const myRecipes = allRecipes.filter(recipe => recipe.authorId === user.id);
        setRecipes(myRecipes);
      } catch (err) {
        setError('Failed to fetch your recipes.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyRecipes();
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-6">
              <h1 className="text-3xl font-bold text-gray-900">My Recipes</h1>
              <Button href="/recipes/new">
                <PlusIcon className="h-5 w-5 mr-2" />
                Add Recipe
              </Button>
            </div>

            {loading && <p>Loading your recipes...</p>}
            {error && <p className="text-red-500">{error}</p>}

            {!loading && recipes.length === 0 && (
              <div className="text-center py-10 px-6 bg-white rounded-lg shadow-sm">
                 <h3 className="text-lg font-medium text-gray-900">No recipes yet!</h3>
                 <p className="mt-1 text-sm text-gray-500">Get started by creating your first recipe.</p>
                 <div className="mt-6">
                   <Button href="/recipes/new">Create Recipe</Button>
                 </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
