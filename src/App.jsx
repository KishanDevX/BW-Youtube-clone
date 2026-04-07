import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Shorts from "./pages/Shorts";
import Create from "./pages/Create";
import Subs from "./pages/Subs";
import User from "./pages/User";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="view-area">
      <div className="page-area">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shorts" element={<Shorts />} />
          <Route path="/create" element={<Create />} />
          <Route path="/subs" element={<Subs />} />
          <Route path="/user" element={<User />} />
        </Routes>
      </div>
      <Navbar />
    </div>
  );
};

export default App;
