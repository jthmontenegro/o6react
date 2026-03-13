import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Formularios.css";

function Register({ onRegistrar }) {
  const navigate = useNavigate()
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const nuevoUsuario = { nombre, email, password };
    
    onRegistrar(nuevoUsuario);
    setMensaje(`Usuario ${nombre} registrado`);
    
    setNombre("");
    setEmail("");
    setPassword("");
    
    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <div className="form-container">
      <h2>Registro de Usuario</h2>
      {mensaje && <div className="mensaje-exito">{mensaje}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn">Registrarse</button>
      </form>
    </div>
  );
}

export default Register;