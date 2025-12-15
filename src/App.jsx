import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import BlogList from './pages/BlogList';
import BlogPost from './pages/BlogPost';
import './styles/App.css';

/**
 * Componente principal de la aplicación
 * Configura el enrutamiento y provee el contexto de tema
 */
function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="app">
          <Navigation />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/posts" element={<BlogList />} />
              <Route path="/posts/:id" element={<BlogPost />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

/**
 * Componente de página no encontrada
 */
const NotFound = () => (
  <div className="not-found">
    <h1>404</h1>
    <p>Página no encontrada</p>
    <a href="/">Volver al inicio</a>
  </div>
);

/**
 * Footer de la aplicación
 */
const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <p>© 2025 Alejandro Rodríguez. Construido con React + Vite + JSON Server</p>
      <div className="footer-links">
        <a href="https://github.com/alejandro-dev" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <span>•</span>
        <a href="https://linkedin.com/in/alejandro-dev" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <span>•</span>
        <a href="mailto:alejandro.dev@email.com">
          Email
        </a>
      </div>
    </div>
  </footer>
);

export default App;
