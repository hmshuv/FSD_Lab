import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { postsAPI } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import ConfirmationModal from './ConfirmationModal';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await postsAPI.getPost(id);
      setPost(response.data);
    } catch (err) {
      setError('Failed to load post. Please try again.');
      console.error('Error fetching post:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await postsAPI.deletePost(id);
      navigate('/');
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post. Please try again.');
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <LoadingSpinner message="Loading post..." />;
  }

  if (error) {
    return (
      <div className="alert alert-error">
        {error}
        <button onClick={fetchPost} className="btn btn-primary" style={{ marginLeft: '1rem' }}>
          Try Again
        </button>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">❌</div>
        <h2 className="empty-state-title">Post not found</h2>
        <p className="empty-state-description">
          The post you're looking for doesn't exist or has been deleted.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to All Posts
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="post-detail-container">
        <div className="post-detail-header">
          <h1 className="post-detail-title">{post.title}</h1>
          
          <div className="post-detail-meta">
            <div>
              <span className="post-author">By {post.author}</span>
              <br />
              <span className="post-date">
                Created: {formatDate(post.createdAt)}
                {post.updatedAt !== post.createdAt && (
                  <span> • Updated: {formatDate(post.updatedAt)}</span>
                )}
              </span>
            </div>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="post-tags" style={{ marginBottom: '2rem' }}>
              {post.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-body">
            <div className="post-detail-content">
              {post.content}
            </div>
          </div>
        </div>

        <div className="post-detail-actions">
          <Link to="/" className="btn btn-secondary">
            ← Back to All Posts
          </Link>
          <Link to={`/posts/${post._id}/edit`} className="btn btn-primary">
            Edit Post
          </Link>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="btn btn-danger"
            disabled={isDeleting}
          >
            Delete Post
          </button>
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

export default PostDetail;
