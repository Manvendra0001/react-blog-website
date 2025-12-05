import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

const BlogCard = ({ post }) => {
  const { setSelectedPost, setEditingPost, setCurrentPage, deletePost } = useBlog();
  const snippet = post.content.substring(0, 100) + (post.content.length > 100 ? '...' : '');
  const date = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleEdit = (e) => {
    e.stopPropagation();
    setEditingPost(post);
    setCurrentPage('create');
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(post.id);
    }
  };

  return (
    <div
      onClick={() => setSelectedPost(post)}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer p-6 border border-gray-100"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-800 flex-1">{post.title}</h3>
        <div className="flex gap-2 ml-2">
          <button
            onClick={handleEdit}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit post"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete post"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-3">{snippet}</p>

      <div className="flex justify-between items-center text-sm text-gray-500">
        <span className="font-medium">By {post.author}</span>
        <span>{date}</span>
      </div>
    </div>
  );
};

export default BlogCard;
