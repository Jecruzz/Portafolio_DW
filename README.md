# 🚀 Portafolio Personal - Full Stack

Portafolio personal interactivo que integra una hoja de vida digital, blog técnico, API RESTful local y comunicación frontend-backend completa.

## 📋 Descripción del Proyecto

Este proyecto es un portafolio profesional que incluye:

- **Hoja de vida digital interactiva**: Presenta experiencia laboral, educación y habilidades técnicas cargadas dinámicamente desde una API
- **Blog técnico**: Dos posts educativos de alta calidad sobre desarrollo web moderno
- **API RESTful**: Backend simulado con JSON Server para gestión de datos
- **Comunicación HTTP**: Integración completa con Axios para peticiones asíncronas
- **Temas claro/oscuro**: Sistema de temas persistente con Context API y localStorage
- **Diseño responsive**: Interfaz adaptable a todos los dispositivos

## 🎯 Características Principales

### ✨ Frontend
- ⚛️ **React 18** con Vite para desarrollo rápido
- 🛣️ **React Router v6** para navegación entre páginas
- 🎨 **CSS moderno** con variables CSS y animaciones
- 🌓 **Modo claro/oscuro** con ThemeContext
- 📱 **Diseño responsive** Mobile-first
- ♿ **Accesibilidad** con HTML semántico

### 🔧 Backend
- 🗄️ **JSON Server** como API RESTful
- 📡 **Axios** para comunicación HTTP
- 🔍 **Interceptors** para logging y manejo de errores
- 💾 **Persistencia** de datos en JSON

### 📝 Contenido del Blog

#### Post 1: Tutorial Técnico
**"Cómo construir una lista de tareas con React y JSON Server"**
- Guía paso a paso para crear una aplicación CRUD completa
- Implementación de custom hooks (useTodos)
- Integración de React Router
- Mejores prácticas de desarrollo

#### Post 2: Análisis TC39
**"Análisis de la propuesta 'Temporal' en TC39"**
- Análisis profundo de la propuesta Temporal (Stage 3)
- Problemas del objeto Date actual
- Tipos principales de Temporal
- Casos de uso prácticos
- Opinión crítica fundamentada

## 📁 Estructura del Proyecto

```
portfolio-personal/
├── db.json                          # Base de datos JSON Server
├── frontend/
│   ├── index.html                   # HTML principal
│   ├── package.json                 # Dependencias
│   ├── vite.config.js              # Configuración Vite
│   └── src/
│       ├── main.jsx                # Entry point
│       ├── App.jsx                 # Componente raíz
│       ├── api/
│       │   └── client.js           # Cliente Axios configurado
│       ├── context/
│       │   └── ThemeContext.jsx    # Context de temas
│       ├── components/
│       │   └── Navigation.jsx      # Barra de navegación
│       ├── pages/
│       │   ├── Home.jsx            # Hoja de vida
│       │   ├── BlogList.jsx        # Listado de posts
│       │   └── BlogPost.jsx        # Detalle de post
│       └── styles/
│           ├── App.css             # Estilos globales
│           ├── Navigation.css      # Estilos navegación
│           ├── Home.css            # Estilos hoja de vida
│           └── Blog.css            # Estilos blog
└── README.md
```

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js v16 o superior
- npm o yarn

### Paso 1: Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/portfolio-personal.git
cd portfolio-personal
```

### Paso 2: Instalar dependencias

```bash
cd frontend
npm install
```

### Paso 3: Iniciar JSON Server (Backend)

En una terminal, desde la raíz del proyecto:

```bash
cd frontend
npm run server
```

Esto iniciará JSON Server en `http://localhost:3000`

### Paso 4: Iniciar la aplicación React (Frontend)

En otra terminal:

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📡 Endpoints de la API

La API REST está disponible en `http://localhost:3000`:

### Posts del Blog
- `GET /posts` - Obtener todos los posts
- `GET /posts/:id` - Obtener un post específico

### Experiencia Laboral
- `GET /experiencia` - Obtener experiencia laboral

### Educación
- `GET /educacion` - Obtener información educativa

### Habilidades
- `GET /habilidades` - Obtener habilidades técnicas

### Perfil
- `GET /perfil` - Obtener información del perfil

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18.2** - Librería de UI
- **Vite 5.0** - Build tool y dev server
- **React Router 6.20** - Enrutamiento
- **Axios 1.6** - Cliente HTTP
- **CSS3** - Estilos (Variables CSS, Grid, Flexbox, Animaciones)

### Backend
- **JSON Server 0.17** - API RESTful simulada

### DevOps
- **Git** - Control de versiones
- **npm** - Gestor de paquetes

## 🎨 Características de Diseño

### Sistema de Temas
El proyecto implementa un sistema completo de temas con:
- ThemeContext para gestión global del estado
- Persistencia en localStorage
- Transiciones suaves entre temas
- Variables CSS para fácil customización

### Animaciones
- Fade in al cargar páginas
- Slide in para elementos del hero
- Hover effects en tarjetas y botones
- Progress bars animadas en habilidades
- Timeline animada en experiencia laboral

### Responsive Design
- Mobile first approach
- Breakpoints: 480px, 768px, 1200px
- Grid y Flexbox para layouts flexibles
- Imágenes y texto adaptables

## 📊 Gestión de Estado

### Context API
- **ThemeContext**: Maneja el tema actual (claro/oscuro)
- Persiste preferencias en localStorage
- Accesible desde cualquier componente vía `useTheme()`

### Estado Local
- `useState` para datos asíncronos (posts, experiencia, etc.)
- `useEffect` para carga inicial de datos
- Loading states para mejor UX
- Error handling con mensajes descriptivos

## 🔍 Características Destacadas

### Custom Hooks
- Separación de lógica de negocio
- Reutilización de código
- Mejor testing

### Axios Interceptors
```javascript
// Request interceptor para logging
apiClient.interceptors.request.use(config => {
  console.log(`🚀 ${config.method} ${config.url}`);
  return config;
});

// Response interceptor para manejo de errores
apiClient.interceptors.response.use(
  response => response,
  error => {
    console.error('❌ Error:', error.message);
    return Promise.reject(error);
  }
);
```

### Optimizaciones de Performance
- Peticiones paralelas con `Promise.all()`
- Lazy loading de componentes (preparado para escalar)
- CSS optimizado con variables reutilizables
- Animaciones con CSS (mejor performance que JS)

## 🧪 Scripts Disponibles

```bash
# Desarrollo (Frontend)
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Servidor JSON (Backend)
npm run server
```

## 📱 Rutas de la Aplicación

- `/` - Página principal (Hoja de vida)
- `/posts` - Listado de posts del blog
- `/posts/:id` - Detalle de un post específico

## 🤝 Contribución

Este es un proyecto personal de demostración, pero las sugerencias son bienvenidas:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Notas Técnicas

### JSON Server
JSON Server simula una API RESTful completa basada en un archivo JSON. Es perfecto para:
- Prototipado rápido
- Desarrollo frontend sin backend
- Testing y demos
- Aprendizaje

### Axios vs Fetch
Se eligió Axios por:
- Sintaxis más limpia
- Interceptors incorporados
- Transformación automática de JSON
- Mejor manejo de errores
- Cancelación de peticiones
- Timeouts configurables

### Context API vs Redux
Para este proyecto, Context API es suficiente porque:
- Estado simple (solo tema)
- No hay lógica compleja
- Menos boilerplate
- Más ligero

## 🔮 Mejoras Futuras

- [ ] Añadir formulario de contacto funcional
- [ ] Implementar sistema de comentarios en blog
- [ ] Agregar búsqueda y filtros en posts
- [ ] PWA (Progressive Web App)
- [ ] Tests unitarios con Vitest
- [ ] Tests E2E con Playwright
- [ ] CI/CD con GitHub Actions
- [ ] Despliegue en Vercel/Netlify
- [ ] Migrar a TypeScript
- [ ] Añadir i18n (internacionalización)

## 👤 Autor

**Alejandro Rodríguez Mora**
- GitHub: [@alejandro-dev](https://github.com/alejandro-dev)
- LinkedIn: [alejandro-dev](https://linkedin.com/in/alejandro-dev)
- Email: alejandro.dev@email.com

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [JSON Server](https://github.com/typicode/json-server)
- [TC39 Proposals](https://tc39.es/proposals/)
- Comunidad de desarrolladores en Stack Overflow y GitHub

---

⭐️ Si este proyecto te fue útil, considera darle una estrella en GitHub!

**Construido con ❤️ usando React, Vite y JSON Server**
