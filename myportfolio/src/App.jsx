import { useState } from "react";

import "./App.css";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServiceSection";
import ProjectsSection from "./ProjectsSection";
import SkillsShowcase from "./SkillsShowcase";
import ContactSection from "./ContactSection";
import ThanksPage from "./ThanksPage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

function App() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}

export default App;
