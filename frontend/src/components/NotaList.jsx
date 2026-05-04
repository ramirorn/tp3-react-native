import { useNotaContext } from "../context/NotaContext";
import NotaItem from "./NotaItem";

const NotaList = ({ notas }) => {
  const { editarNota, eliminarNota } = useNotaContext();

  if (notas.length === 0) {
    return <p className="lista-vacia">No se encontraron notas 📝</p>;
  }

  return (
    <div className="notas-list">
      {notas.map((nota) => (
        <NotaItem
          key={nota._id}
          nota={nota}
          onEditar={editarNota}
          onEliminar={eliminarNota}
        />
      ))}
    </div>
  );
};

export default NotaList;
