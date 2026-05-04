import { useState } from "react";
import { useNotaContext } from "./context/NotaContext";
import NotaForm from "./components/NotaForm";
import NotaList from "./components/NotaList";
import FiltroNotas from "./components/FiltroNotas";
import PokemonHooksDemo from "./examples/PokemonHooksDemo";

const App = () => {
  const { notas, cargando, error, busqueda } = useNotaContext();
  const [vista, setVista] = useState("notas");

  const notasFiltradas = notas.filter(
    (nota) =>
      nota.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      nota.contenido.toLowerCase().includes(busqueda.toLowerCase()),
  );

  if (vista === "pokemon") {
    return <PokemonHooksDemo onBack={() => setVista("notas")} />;
  }

  return (
    <>
      <header className="app-header">
        <h1>📒 Mis Notas</h1>
        <p>CRUD con React + Express + MongoDB</p>
        <div className="app-nav">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setVista("pokemon")}
          >
            Ir a demo Pokémon
          </button>
        </div>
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
