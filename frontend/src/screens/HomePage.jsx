import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import FeatureCard from '../components/FeatureCard';
import { CakeIcon, UsersIcon, SparklesIcon } from '@heroicons/react/24/outline';

const HomePage = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <CakeIcon className="h-8 w-8 text-blue-600" />,
      title: 'Discover Recipes',
      description: 'Explore thousands of recipes from a vibrant community of home cooks and professional chefs.'
    },
    {
      icon: <UsersIcon className="h-8 w-8 text-blue-600" />,
      title: 'Share Your Creations',
      description: 'Easily upload and share your own favorite recipes, complete with photos, ingredients, and instructions.'
    },
    {
      icon: <SparklesIcon className="h-8 w-8 text-blue-600" />,
      title: 'Get Inspired',
      description: 'Find your next meal idea with powerful search and curated collections for any occasion.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <main>
        <section className="relative py-20 lg:py-32 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Find & Share Delicious Recipes
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                Join FoodieApp, the ultimate platform for culinary enthusiasts to discover, create, and share amazing food from around the world.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button href={user ? '/recipes' : '/register'} size="lg">
                  Get Started For Free
                </Button>
                <Button href="#features" variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything You Need to Cook</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">A perfect blend of community and technology for your kitchen.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-blue-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Cooking?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">Create your free account today and join a community that shares your passion for food.</p>
            <div className="flex justify-center">
              <Button href={user ? '/recipes' : '/register'} size="lg" variant="secondary">
                Join the Community
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
