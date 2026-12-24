import { BrowserRouter, Routes, Route } from 'react-router-dom';
import IndexPage from './pages/index';
import SobrePage from './pages/sobre';
import ExperienciaPage from './pages/experiencia';
import ServicosPage from './pages/servicos';
import ProjetosPage from './pages/projetos';
import FormacaoPage from './pages/formacao';
import ContactoPage from './pages/contacto';
import I18nManager from './components/I18nManager';
import ScrollAnimations from './components/ScrollAnimations';
import NavbarManager from './components/NavbarManager';
import ModalManager from './components/ModalManager';
import AccordionManager from './components/AccordionManager';
import CarouselManager from './components/CarouselManager';
import ProjectFiltersManager from './components/ProjectFiltersManager';
import ContactFormManager from './components/ContactFormManager';

export default function App() {
  return (
    <BrowserRouter>
      <I18nManager />
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/index.html" element={<IndexPage />} />
        <Route path="/sobre.html" element={<SobrePage />} />
        <Route path="/experiencia.html" element={<ExperienciaPage />} />
        <Route path="/servicos.html" element={<ServicosPage />} />
        <Route path="/projetos.html" element={<ProjetosPage />} />
        <Route path="/formacao.html" element={<FormacaoPage />} />
        <Route path="/contacto.html" element={<ContactoPage />} />
      </Routes>
      <ScrollAnimations />
      <NavbarManager />
      <ModalManager />
      <AccordionManager />
      <CarouselManager />
      <ProjectFiltersManager />
      <ContactFormManager />
    </BrowserRouter>
  );
}
