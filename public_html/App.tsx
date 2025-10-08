
import React from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Pricing from './components/Pricing';
import Courses from './components/Courses';
import Login from './components/Login';
import Register from './components/Register';
import ThreatAnalyzer from './components/ThreatAnalyzer';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Projects from './components/Projects';
import Subscriptions from './components/Subscriptions';
import ProjectDetail from './components/ProjectDetail';
import CourseDetail from './components/CourseDetail';
import Playground from './components/Playground';

const HomePage = () => (
  <>
    <Hero />
    <Services />
    <About />
    <WhyChooseUs />
    <Projects />
    <Pricing />
    <Testimonials />
    <FAQ />
  </>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-[#0a0b1e] text-gray-200 min-h-screen">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/course/:courseId" element={<CourseDetail />} />
            <Route path="/threat-analyzer" element={<ThreatAnalyzer />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/project/:projectId" element={<ProjectDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
