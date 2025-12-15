import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

/**
 * ThemeProvider - Proveedor de contexto para tema claro/oscuro
 * Persiste la preferencia del usuario en localStorage
 */
export const ThemeProvider = ({ children }) => {
  // Inicializa el tema desde localStorage o usa 'light' por defecto
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  // Efecto para aplicar el tema al DOM y persistir en localStorage
  useEffect(() => {
    // Aplica la clase al documentElement para CSS
    document.documentElement.setAttribute('data-theme', theme);
    
    // Persiste en localStorage
    localStorage.setItem('theme', theme);
    
    console.log(`🎨 Tema aplicado: ${theme}`);
  }, [theme]);

  // Función para alternar entre claro y oscuro
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook personalizado para usar el contexto de tema
 * @returns {Object} - { theme, toggleTheme, isDark }
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme debe usarse dentro de un ThemeProvider');
  }
  return context;
};
