import { useNotaContext } from "./context/NotaContext";
import NotaForm from "./components/NotaForm";
import NotaList from "./components/NotaList";
import FiltroNotas from "./components/FiltroNotas";

const App = () => {
  const { notas, cargando, error, busqueda } = useNotaContext();

  const notasFiltradas = notas.filter(
    (nota) =>
      nota.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      nota.contenido.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <>
      <header className="app-header">
        <h1>📒 Mis Notas</h1>
        <p>CRUD con React + Express + MongoDB</p>
      </header>

      {error && <div className="error-msg">{error}</div>}

      <NotaForm />

      <FiltroNotas />

      {cargando ? (
        <p className="loading">Cargando notas</p>
      ) : (
        <NotaList notas={notasFiltradas} />
      )}
    </>
  );
};

export default App;
