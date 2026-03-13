import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TablaUsuarios from "./pages/TablaUsuarios";
import "./App.css";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  const agregarUsuario = (nuevoUsuario) => {
    setUsuarios([...usuarios, { id: usuarios.length + 1, ...nuevoUsuario }]);
  };

  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Register onRegistrar={agregarUsuario} />} />
          <Route path="/register" element={<Register onRegistrar={agregarUsuario} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/tabla" element={<TablaUsuarios usuarios={usuarios} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;