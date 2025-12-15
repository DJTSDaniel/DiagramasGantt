import React from 'react';
import Navbar from './Navbar.jsx';

function Layout({ children }) {
  return (
    <div className="app-container">
      <Navbar />
      <main className="container-fluid p-0">
        {children}
      </main>
      <footer className="bg-light text-center p-3 mt-5">
        <p className="mb-0 text-muted">
          © {new Date().getFullYear()} Escuela Superior de Computo - Todos los derechos reservados
        </p>
      </footer>
    </div>
  );
}

export default Layout;