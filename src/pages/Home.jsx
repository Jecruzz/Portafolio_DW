import { useState, useEffect } from 'react';
import apiClient from '../api/client';
import '../styles/Home.css';

/**
 * Página principal - Hoja de Vida Digital
 * Carga datos desde la API: perfil, experiencia, educación y habilidades
 */
const Home = () => {
  const [perfil, setPerfil] = useState(null);
  const [experiencia, setExperiencia] = useState([]);
  const [educacion, setEducacion] = useState([]);
  const [habilidades, setHabilidades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Peticiones paralelas para optimizar carga
        const [perfilRes, expRes, eduRes, skillsRes] = await Promise.all([
          apiClient.get('/perfil'),
          apiClient.get('/experiencia?tipo=experiencia'),
          apiClient.get('/educacion'),
          apiClient.get('/habilidades')
        ]);

        setPerfil(perfilRes.data);
        setExperiencia(expRes.data);
        setEducacion(eduRes.data);
        setHabilidades(skillsRes.data);
        
      } catch (err) {
        console.error('Error cargando datos:', err);
        setError('Error al cargar los datos. Asegúrate de que JSON Server esté corriendo.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando portafolio...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>⚠️ Error</h2>
        <p>{error}</p>
        <p className="error-help">
          Ejecuta: <code>npm run server</code> en la raíz del proyecto
        </p>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hola, soy <span className="highlight">{perfil?.nombre?.split(' ')[0]}</span>
            </h1>
            <p className="hero-subtitle">{perfil?.titulo}</p>
            <p className="hero-description">{perfil?.resumen}</p>
            
            <div className="hero-contact">
              <a href={`mailto:${perfil?.email}`} className="contact-btn primary">
                📧 Contactar
              </a>
              <a href={`https://${perfil?.github}`} target="_blank" rel="noopener noreferrer" className="contact-btn secondary">
                💻 GitHub
              </a>
              <a href={`https://${perfil?.linkedin}`} target="_blank" rel="noopener noreferrer" className="contact-btn secondary">
                👔 LinkedIn
              </a>
            </div>
          </div>
          
          <div className="hero-avatar">
            <div className="avatar-circle">
              <span className="avatar-initials">
                {perfil?.nombre?.split(' ').map(n => n[0]).join('') || 'AR'}
              </span>
            </div>
          </div>
        </div>

        <div className="hero-info">
          <div className="info-item">
            <span className="info-icon">📍</span>
            <span>{perfil?.ubicacion}</span>
          </div>
          <div className="info-item">
            <span className="info-icon">📞</span>
            <span>{perfil?.telefono}</span>
          </div>
          <div className="info-item">
            <span className="info-icon">✉️</span>
            <span>{perfil?.email}</span>
          </div>
        </div>
      </section>

      {/* Experiencia Laboral */}
      <section className="section">
        <h2 className="section-title">
          <span className="title-icon">💼</span>
          Experiencia Laboral
        </h2>
        <div className="timeline">
          {experiencia.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>{exp.puesto}</h3>
                  <span className="timeline-period">{exp.periodo}</span>
                </div>
                <p className="timeline-company">{exp.empresa}</p>
                <p className="timeline-description">{exp.descripcion}</p>
                {exp.logros && (
                  <ul className="timeline-achievements">
                    {exp.logros.map((logro, idx) => (
                      <li key={idx}>{logro}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Educación */}
      <section className="section">
        <h2 className="section-title">
          <span className="title-icon">🎓</span>
          Educación
        </h2>
        <div className="education-grid">
          {educacion.map((edu) => (
            <div key={edu.id} className="education-card">
              <h3>{edu.titulo}</h3>
              <p className="education-institution">{edu.institucion}</p>
              <p className="education-period">{edu.periodo}</p>
              <p className="education-description">{edu.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Habilidades */}
      <section className="section">
        <h2 className="section-title">
          <span className="title-icon">🚀</span>
          Habilidades Técnicas
        </h2>
        <div className="skills-container">
          {habilidades.map((categoria) => (
            <div key={categoria.id} className="skill-category">
              <h3 className="skill-category-title">{categoria.categoria}</h3>
              <div className="skills-list">
                {categoria.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.nombre}</span>
                      <span className="skill-level">{skill.nivel}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.nivel}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <h2>¿Interesado en trabajar juntos?</h2>
        <p>Siempre estoy abierto a discutir nuevos proyectos, ideas creativas u oportunidades.</p>
        <a href={`mailto:${perfil?.email}`} className="cta-button">
          Enviar mensaje
        </a>
      </section>
    </div>
  );
};

export default Home;
