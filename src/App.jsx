import React from "react";
import DashBoard from "./pages/DashBoard";
import {Routes,Route} from "react-router-dom"
import Cradiantials from "./pages/Cradiantials";
import LandingPage from "./pages/landingpage/LandingPage";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/dashboard" element={<DashBoard/>}/>
        <Route path="/signup" element={<Cradiantials/>}/>
        <Route path="/" element={<LandingPage/>}/>
      </Routes>
    </div>
  );
};

/* COMPONENTS */

export default App;
