import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './Button';
import { CakeIcon } from '@heroicons/react/24/solid';

const Header = () => {
  const { user, logout } = useAuth();

  const activeLinkStyle = { 
    color: '#2563EB', // blue-600
    fontWeight: '600'
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-blue-600">
              <CakeIcon className="h-8 w-8" />
              <span>FoodieApp</span>
            </Link>
          </div>
          
          {user && (
             <nav className="hidden md:flex items-center space-x-8">
              <NavLink to="/recipes" style={({isActive}) => isActive ? activeLinkStyle : undefined } className="text-gray-600 hover:text-gray-900 transition-colors">Recipes</NavLink>
              <NavLink to="/dashboard" style={({isActive}) => isActive ? activeLinkStyle : undefined } className="text-gray-600 hover:text-gray-900 transition-colors">My Recipes</NavLink>
            </nav>
          )}
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className='hidden sm:inline text-gray-700'>Welcome, {user.name}!</span>
                <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
              </>
            ) : (
              <>
                <Button href="/login" variant="secondary" size="sm">Sign In</Button>
                <Button href="/register" size="sm">Get Started</Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
