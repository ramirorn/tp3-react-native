const NotaItem = ({ nota, onEditar, onEliminar }) => {
  const fecha = new Date(nota.createdAt).toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="nota-item">
      <p className="nota-item-fecha">{fecha}</p>
      <h3>{nota.titulo}</h3>
      <p>{nota.contenido}</p>
      <div className="nota-item-actions">
        <button
          id={`btn-editar-${nota._id}`}
          className="btn btn-edit"
          onClick={() => onEditar(nota)}
        >
          Editar
        </button>
        <button
          id={`btn-eliminar-${nota._id}`}
          className="btn btn-danger"
          onClick={() => onEliminar(nota._id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default NotaItem;
