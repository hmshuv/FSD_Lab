import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI } from '../services/api';
import ConfirmationModal from './ConfirmationModal';

const PostCard = ({ post, onDelete }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await postsAPI.deletePost(post._id);
      onDelete(post._id);
      setShowDeleteModal(false);
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="card post-card">
        <div className="card-body">
          <h3 className="post-title">{post.title}</h3>
          
          <div className="post-meta">
            <span className="post-author">By {post.author}</span>
            <span className="post-date">{formatDate(post.createdAt)}</span>
          </div>
          
          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">
              {post.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
          
          <p className="post-content">{post.content}</p>
        </div>
        
        <div className="card-footer">
          <div className="post-actions">
            <Link to={`/posts/${post._id}`} className="btn btn-sm btn-secondary">
              View
            </Link>
            <Link to={`/posts/${post._id}/edit`} className="btn btn-sm btn-primary">
              Edit
            </Link>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="btn btn-sm btn-danger"
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Post"
        message="Are you sure you want to delete this post? This action cannot be undone."
        confirmText="Delete"
        confirmButtonClass="btn-danger"
        isLoading={isDeleting}
      />
    </>
  );
};

export default PostCard;
