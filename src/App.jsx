import React from 'react';
import { BlogProvider } from './context/BlogContext';
import Navigation from './components/Navigation';
import PageRouter from './components/PageRouter';
import BlogDetail from './components/BlogDetail';
import './App.css';

const App = () => {
  return (
    <BlogProvider>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <PageRouter />
        <BlogDetail />
      </div>
    </BlogProvider>
  );
};

export default App;