import React from 'react';
import { useBlog } from '../context/BlogContext';
import BlogForm from './BlogForm';
import BlogList from './BlogList';

const PageRouter = () => {
  const { currentPage } = useBlog();

  switch (currentPage) {
    case 'create':
      return <BlogForm />;
    case 'home':
    default:
      return <BlogList />;
  }
};

export default PageRouter;
