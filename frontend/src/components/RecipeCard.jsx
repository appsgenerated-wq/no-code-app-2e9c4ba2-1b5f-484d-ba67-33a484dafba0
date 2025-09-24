import React from 'react';
import { Link } from 'react-router-dom';
import { ClockIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import config from '../constants';

const RecipeCard = ({ recipe }) => {
  const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);
  const imageUrl = recipe.imageUrl ? `${config.BACKEND_URL}${recipe.imageUrl}` : 'https://via.placeholder.com/400x300.png?text=No+Image';

  return (
    <Link to={`/recipes/${recipe.id}`} className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      <div className="relative">
        <img src={imageUrl} alt={recipe.title} className="w-full h-48 object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2 truncate">{recipe.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{recipe.description || 'No description available.'}</p>
        <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-4">
          <div className="flex items-center">
            <UserCircleIcon className="h-5 w-5 mr-1.5" />
            <span>By Author</span>
          </div>
          {totalTime > 0 && (
            <div className="flex items-center">
              <ClockIcon className="h-5 w-5 mr-1.5" />
              <span>{totalTime} min</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
