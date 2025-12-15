import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css'; // Crearemos este archivo después

function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section - Parte principal */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                <span className="text-primary">Diagramas de Gantt</span> Interactivos
              </h1>
              <p className="lead mb-4">
                Crea, visualiza y gestiona tus proyectos con diagramas de Gantt avanzados. 
                Colabora en tiempo real con tu equipo.
              </p>
    
            </div>
            <div className="col-lg-6">
              <div className="hero-image mt-5 mt-lg-0">
                <img 
                  src="/imgDG.png" 
                  alt="Diagrama de Gantt" 
                  className="img-fluid w-80 rounded shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de características */}
      <section className="features-section py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Características Principales</h2>
            <p className="text-muted">Todo lo que necesitas para gestionar tus proyectos</p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="feature-card card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="feature-icon mb-3">
                    <i className="bi bi-bar-chart-fill text-primary fs-1"></i>
                  </div>
                  <h3 className="h5 card-title">Diagramas Interactivos</h3>
                  <p className="card-text text-muted">
                    Crea y edita diagramas de Gantt de forma intuitiva con arrastrar y soltar.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="feature-card card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="feature-icon mb-3">
                    <i className="bi bi-file-earmark-music-fill text-success fs-1"></i>
                  </div>
                  <h3 className="h5 card-title">Multimedia Integrada</h3>
                  <p className="card-text text-muted">
                    Asocia audio, video e imágenes a tus tareas para documentación completa.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="feature-card card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="feature-icon mb-3">
                    <i className="bi bi-cloud-arrow-up-fill text-info fs-1"></i>
                  </div>
                  <h3 className="h5 card-title">Guardado en la Nube</h3>
                  <p className="card-text text-muted">
                    Tus proyectos se guardan automáticamente y están disponibles desde cualquier lugar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: ¿Qué es un Diagrama de Gantt? */}
      <section className="what-is-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <img 
                src="/imgDG2.png" 
                alt="Explicación Gantt" 
                className="img-fluid rounded"
              />
            </div>
            <div className="col-lg-6">
              <h2 className="mb-4">¿Qué es un Diagrama de Gantt?</h2>
              <p className="mb-3">
                Un <strong>diagrama de Gantt</strong> es una herramienta gráfica que muestra el cronograma de un proyecto. 
                Fue desarrollado por Henry Gantt a principios del siglo XX y se ha convertido en el estándar 
                para la gestión de proyectos.
              </p>
              <p className="mb-3">
                Permite visualizar:
              </p>
              <ul className="list-unstyled">
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i> Tareas y actividades del proyecto</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i> Duración de cada tarea</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i> Dependencias entre tareas</li>
                <li className="mb-2"><i className="bi bi-check-circle-fill text-success me-2"></i> Progreso actual del proyecto</li>
              </ul>
              <Link to="/dashboard" className="btn btn-outline-primary mt-3">
                <i className="bi bi-play me-2"></i>
                Comenzar a Crear
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de testimoniales o ejemplos */}
      <section className="examples-section py-5 bg-dark text-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Ideal Para</h2>
          </div>
          <div className="row text-center">
            <div className="col-md-3">
              <div className="p-3">
                <i className="bi bi-briefcase-fill fs-1 mb-3"></i>
                <h4>Gerentes de Proyecto</h4>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <i className="bi bi-mortarboard-fill fs-1 mb-3"></i>
                <h4>Estudiantes</h4>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <i className="bi bi-building-fill fs-1 mb-3"></i>
                <h4>Empresas</h4>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <i className="bi bi-people-fill fs-1 mb-3"></i>
                <h4>Equipos</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer de la página de inicio */}
      <footer className="home-footer py-4 border-top">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5>Diagramas de Gantt</h5>
              <p className="text-muted mb-0">
                Tecnologías para el desarrollo de aplicaciones Web
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              
              <p className="text-muted">
                <small>Versión 1.0.0</small>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;