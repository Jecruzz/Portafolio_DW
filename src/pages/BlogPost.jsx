import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import '../styles/Blog.css';

/**
 * Página de detalle de un post individual
 * Carga el contenido completo del post por ID
 */
const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get(`/posts/${id}`);
        setPost(response.data);
      } catch (err) {
        console.error('Error cargando post:', err);
        setError('Post no encontrado');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando post...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="error-container">
        <h2>⚠️ Post no encontrado</h2>
        <p>{error || 'El post que buscas no existe'}</p>
        <Link to="/posts" className="back-link">← Volver al blog</Link>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <nav className="breadcrumb">
        <Link to="/posts">← Volver al blog</Link>
      </nav>

      <article className="post-detail">
        <header className="post-header">
          <time className="post-date-large">{formatDate(post.date)}</time>
          <h1 className="post-title">{post.title}</h1>
          
          <div className="post-meta">
            <span className="meta-item">📚 Lectura: {estimateReadingTime(post.content)} min</span>
            <span className="meta-item">✍️ Por Alejandro Rodríguez</span>
          </div>
        </header>

        <div 
          className="post-body"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <footer className="post-footer">
          <div className="post-navigation">
            <button 
              onClick={() => navigate('/posts')}
              className="nav-button"
            >
              ← Todos los posts
            </button>
          </div>

          <div className="post-share">
            <p className="share-label">Compartir:</p>
            <div className="share-buttons">
              <button 
                onClick={() => shareOnTwitter(post)}
                className="share-btn twitter"
                aria-label="Compartir en Twitter"
              >
                🐦 Twitter
              </button>
              <button 
                onClick={() => shareOnLinkedIn(post)}
                className="share-btn linkedin"
                aria-label="Compartir en LinkedIn"
              >
                💼 LinkedIn
              </button>
              <button 
                onClick={() => copyToClipboard()}
                className="share-btn copy"
                aria-label="Copiar enlace"
              >
                🔗 Copiar link
              </button>
            </div>
          </div>
        </footer>
      </article>
    </div>
  );
};

/**
 * Formatea la fecha
 */
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('es-ES', options);
};

/**
 * Estima el tiempo de lectura basado en palabras
 * Promedio: 200 palabras por minuto
 */
const estimateReadingTime = (content) => {
  const text = content.replace(/<[^>]*>/g, ''); // Elimina HTML
  const words = text.split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return minutes;
};

/**
 * Compartir en Twitter
 */
const shareOnTwitter = (post) => {
  const url = window.location.href;
  const text = `${post.title} por @alejandro_dev`;
  window.open(
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    '_blank'
  );
};

/**
 * Compartir en LinkedIn
 */
const shareOnLinkedIn = (post) => {
  const url = window.location.href;
  window.open(
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    '_blank'
  );
};

/**
 * Copiar link al portapapeles
 */
const copyToClipboard = () => {
  navigator.clipboard.writeText(window.location.href);
  alert('¡Enlace copiado al portapapeles!');
};

export default BlogPost;
