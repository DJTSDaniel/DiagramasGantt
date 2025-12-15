import React from 'react';
import { useParams } from 'react-router-dom';

function EditorPage() {
  const { id } = useParams();
  const isNew = !id;

  return (
    <div className="container mt-4">
      <h1 className="mb-4">
        {isNew ? 'Nuevo Diagrama de Gantt' : `Editando Proyecto #${id}`}
      </h1>
      
      <div className="alert alert-warning">
        <strong>⚠️ Editor en construcción</strong>
        <p className="mb-0">
          Esta sección mostrará el editor completo de diagramas de Gantt.
          Se integrará con la librería <code>react-gantt</code>.
        </p>
      </div>
      
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Funcionalidades planeadas:</h5>
          <ul>
            <li>Creación de tareas con fechas</li>
            <li>Diagrama de Gantt interactivo</li>
            <li>Subida de archivos multimedia</li>
            <li>Guardado automático</li>
            <li>Dependencias entre tareas</li>
          </ul>
        </div>
      </div>
      
      <div className="mt-4">
        <button className="btn btn-primary me-2" disabled>
          Guardar Proyecto
        </button>
        <button className="btn btn-secondary" disabled>
          Previsualizar
        </button>
      </div>
    </div>
  );
}

export default EditorPage;