import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Layout from "./Component/Layout";
import Homepage from "./Component/Homepage/Homepage";
import Education from "./Component/Education/Education";
import About from "./Component/About/About";
import Skills from "./Component/Skills/Skills";
import Experince from "./Component/Experince/Experince";
import Project from "./Component/Project/Project";
import Awards from "./Component/Awards/Awards";
import Feedback from "./Component/Feedback/Feedback";
import Contact from "./Component/Contact/Contact";

// Every route change la top ku scroll agum
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Homepage />} />
          <Route path="about" element={<About />} />
          <Route path="skills" element={<Skills />} />
          <Route path="exp" element={<Experince />} />
          <Route path="projects" element={<Project />} />
          <Route path="awards" element={<Awards />} />
          <Route path="feed-back" element={<Feedback />} />
          <Route path="education" element={<Education />} />
          <Route path="connect" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;