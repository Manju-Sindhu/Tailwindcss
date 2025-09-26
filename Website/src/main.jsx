import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./Component/Home.jsx";
import About from "./Component/About.jsx";
import Service from "./Component/Service.jsx";
import Portfolio from "./Component/Portfolio.jsx";
import Contact from "./Component/Contact.jsx";
import GetButton from "./GetButton.jsx";
import GitHub from "./Component/GitHub.jsx";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App/>}>
      <Route index element={<Home/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Service" element={<Service/>}/>
        <Route path="/Portfolio" element={< Portfolio/>}/>
          <Route path="/GitHub" element={<GitHub/>}/>
          <Route path="/Contact" element={<Contact/>}/>
      </Route>
       <Route path="/GetButton" element={<GetButton/>}/>
    </Routes>
  </BrowserRouter>
);
