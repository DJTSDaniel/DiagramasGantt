import React from 'react';
import { Link } from 'react-router-dom';

function DashboardPage() {
  return (
    <div className="container mt-4">
      <h1 className="mb-4">Dashboard</h1>
      
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Nuevo Proyecto</h5>
              <p className="card-text">Crea un nuevo diagrama de Gantt desde cero</p>
              <Link to="/editor" className="btn btn-primary">
                Crear Nuevo
              </Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Proyectos Guardados</h5>
              <p className="card-text">Accede a tus proyectos existentes</p>
              <Link to="/projects" className="btn btn-secondary">
                Ver Proyectos
              </Link>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Documentación</h5>
              <p className="card-text">Aprende a usar el sistema</p>
              <button className="btn btn-outline-primary">
                Ver Guía
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;