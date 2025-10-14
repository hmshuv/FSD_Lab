import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI } from '../services/api';
import PostCard from './PostCard';
import LoadingSpinner from './LoadingSpinner';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await postsAPI.getAllPosts();
      setPosts(response.data);
    } catch (err) {
      setError('Failed to fetch posts. Please try again.');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = (deletedPostId) => {
    setPosts(posts.filter(post => post._id !== deletedPostId));
  };

  if (loading) {
    return <LoadingSpinner message="Loading posts..." />;
  }

  if (error) {
    return (
      <div className="alert alert-error">
        {error}
        <button onClick={fetchPosts} className="btn btn-primary" style={{ marginLeft: '1rem' }}>
          Try Again
        </button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📝</div>
        <h2 className="empty-state-title">No posts yet</h2>
        <p className="empty-state-description">
          Get started by creating your first blog post!
        </p>
        <Link to="/posts/new" className="btn btn-primary">
          Create First Post
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700', color: '#1f2937' }}>
          All Posts ({posts.length})
        </h1>
        <Link to="/posts/new" className="btn btn-primary">
          + New Post
        </Link>
      </div>
      
      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            onDelete={handleDeletePost}
          />
        ))}
      </div>
    </div>
  );
};

export default PostList;
