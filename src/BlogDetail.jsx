import React from 'react';
import { X } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

const BlogDetail = () => {
  const { selectedPost, setSelectedPost } = useBlog();

  if (!selectedPost) return null;

  const date = new Date(selectedPost.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{selectedPost.title}</h2>
            <div className="flex gap-4 text-sm text-gray-600">
              <span className="font-medium">By {selectedPost.author}</span>
              <span>{date}</span>
            </div>
          </div>
          <button
            onClick={() => setSelectedPost(null)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {selectedPost.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;