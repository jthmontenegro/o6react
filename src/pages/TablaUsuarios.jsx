import "./Tabla.css";

function TablaUsuarios({ usuarios }) {
  return (
    <div>
      <h2>Usuarios Registrados</h2>
      {usuarios.length === 0 ? (
        <div className="sin-usuarios">
          <p>No hay usuarios registrados</p>
        </div>
      ) : (
        <table className="tabla">
          <thead>
            <tr>
              <th>ID</th>
             <th>Nombre</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.id}</td>
                <td>{usuario.nombre}</td>
                <td>{usuario.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TablaUsuarios;