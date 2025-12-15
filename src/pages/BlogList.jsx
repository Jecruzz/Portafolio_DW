import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/client';
import '../styles/Blog.css';

/**
 * Página de listado de posts del blog
 * Muestra todos los posts disponibles con preview
 */
const BlogList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get('/posts');
        // Ordenar por fecha más reciente
        const sortedPosts = response.data.sort((a, b) => 
          new Date(b.date) - new Date(a.date)
        );
        setPosts(sortedPosts);
      } catch (err) {
        console.error('Error cargando posts:', err);
        setError('Error al cargar los posts del blog');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>⚠️ Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <header className="blog-header">
        <h1 className="blog-title">Blog Técnico</h1>
        <p className="blog-subtitle">
          Tutoriales, análisis y reflexiones sobre desarrollo web moderno
        </p>
      </header>

      <div className="posts-grid">
        {posts.map((post) => (
          <article key={post.id} className="post-card">
            <div className="post-card-header">
              <time className="post-date">{formatDate(post.date)}</time>
            </div>
            
            <h2 className="post-card-title">
              <Link to={`/posts/${post.id}`}>
                {post.title}
              </Link>
            </h2>
            
            <p className="post-card-excerpt">
              {post.excerpt}
            </p>
            
            <Link to={`/posts/${post.id}`} className="post-card-link">
              Leer más →
            </Link>
          </article>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="empty-state">
          <p>No hay posts disponibles aún.</p>
        </div>
      )}
    </div>
  );
};

/**
 * Formatea la fecha en español
 */
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('es-ES', options);
};

export default BlogList;
