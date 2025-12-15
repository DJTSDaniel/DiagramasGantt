import React from 'react';
import { Link } from 'react-router-dom';

function ProjectsPage() {
  // Datos de ejemplo
  const projects = [
    { id: 1, name: 'Proyecto Web', date: '2024-01-15', tasks: 5 },
    { id: 2, name: 'Tesis Universitaria', date: '2024-02-20', tasks: 8 },
    { id: 3, name: 'Planificación Anual', date: '2024-03-10', tasks: 12 }
  ];

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Proyectos Guardados</h1>
      
      <div className="mb-4">
        <Link to="/editor" className="btn btn-primary">
          + Nuevo Proyecto
        </Link>
      </div>
      
      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Fecha</th>
              <th>Tareas</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(project => (
              <tr key={project.id}>
                <td>{project.name}</td>
                <td>{project.date}</td>
                <td>{project.tasks}</td>
                <td>
                  <Link 
                    to={`/editor/${project.id}`} 
                    className="btn btn-sm btn-outline-primary me-2"
                  >
                    Abrir
                  </Link>
                  <button className="btn btn-sm btn-outline-danger">
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="alert alert-info">
        <strong>Nota:</strong> Estos son proyectos de demostración. La funcionalidad completa se implementará con el backend.
      </div>
    </div>
  );
}

export default ProjectsPage;