import React, { createContext, useContext, useState, useEffect } from 'react';

const BlogContext = createContext();

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within BlogProvider');
  }
  return context;
};

export const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPost, setSelectedPost] = useState(null);
  const [editingPost, setEditingPost] = useState(null);

  // Load posts from memory on mount
  useEffect(() => {
    const savedPosts = [
      {
        id: 1,
        title: 'Getting Started with React',
        content: 'React is a powerful JavaScript library for building user interfaces. It allows you to create reusable components and manage application state efficiently. In this post, we will explore the fundamentals of React and how to get started with your first application.',
        author: 'John Doe',
        date: new Date('2024-01-15').toISOString()
      },
      {
        id: 2,
        title: 'Understanding React Hooks',
        content: 'React Hooks revolutionized the way we write React components. useState and useEffect are the most commonly used hooks that allow functional components to have state and side effects. Learn how to leverage these powerful features in your applications.',
        author: 'Jane Smith',
        date: new Date('2024-01-20').toISOString()
      }
    ];
    setPosts(savedPosts);
  }, []);

  const addPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now(),
      date: new Date().toISOString()
    };
    const updatedPosts = [...posts, newPost];
    setPosts(updatedPosts);
  };

  const updatePost = (id, updatedPost) => {
    const updatedPosts = posts.map(post =>
      post.id === id ? { ...post, ...updatedPost } : post
    );
    setPosts(updatedPosts);
  };

  const deletePost = (id) => {
    const updatedPosts = posts.filter(post => post.id !== id);
    setPosts(updatedPosts);
  };

  return (
    <BlogContext.Provider
      value={{
        posts,
        addPost,
        updatePost,
        deletePost,
        currentPage,
        setCurrentPage,
        selectedPost,
        setSelectedPost,
        editingPost,
        setEditingPost
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};
