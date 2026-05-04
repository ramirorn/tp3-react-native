import { useNotaContext } from "../context/NotaContext";

const FiltroNotas = () => {
  const { busqueda, cambiarBusqueda } = useNotaContext();

  return (
    <div className="search-bar">
      <input
        id="input-busqueda"
        type="text"
        placeholder="Buscar por título o contenido..."
        value={busqueda}
        onChange={(e) => cambiarBusqueda(e.target.value)}
      />
    </div>
  );
};

export default FiltroNotas;
