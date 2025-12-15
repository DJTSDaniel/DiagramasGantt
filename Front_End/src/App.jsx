import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './componentes/navegacion/Layout.jsx';
import HomePage from './componentes/pagina/HomePage.jsx';
import LoginPage from './componentes/pagina/LoginPage.jsx';
import DashboardPage from './componentes/pagina/DashboardPage.jsx';
import ProjectsPage from './componentes/pagina/ProjectsPage.jsx';
import EditorPage from './componentes/pagina/EditorPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/login" element={<Layout><LoginPage /></Layout>} />
        <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
        <Route path="/projects" element={<Layout><ProjectsPage /></Layout>} />
        <Route path="/editor" element={<Layout><EditorPage /></Layout>} />
        <Route path="/editor/:id" element={<Layout><EditorPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;