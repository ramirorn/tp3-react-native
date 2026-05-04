import { useEffect, useState } from "react";
import { useNotaContext } from "../context/NotaContext";

const NotaForm = () => {
  const { notaEditar, guardarNota, cancelarEdicion } = useNotaContext();
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    setTitulo(notaEditar?.titulo || "");
    setContenido(notaEditar?.contenido || "");
  }, [notaEditar]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!titulo.trim() || !contenido.trim()) {
      return;
    }

    setEnviando(true);

    try {
      await guardarNota({ titulo: titulo.trim(), contenido: contenido.trim() });

      if (!notaEditar) {
        setTitulo("");
        setContenido("");
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="nota-form" onSubmit={handleSubmit}>
      <input
        id="input-titulo"
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <textarea
        id="input-contenido"
        placeholder="Contenido"
        rows={3}
        value={contenido}
        onChange={(e) => setContenido(e.target.value)}
      />
      <div className="form-actions">
        <button
          id="btn-submit"
          type="submit"
          className="btn btn-primary"
          disabled={enviando || !titulo.trim() || !contenido.trim()}
        >
          {enviando ? "Guardando..." : notaEditar ? "Actualizar" : "Crear Nota"}
        </button>
        {notaEditar && (
          <button
            id="btn-cancelar"
            type="button"
            className="btn btn-secondary"
            onClick={cancelarEdicion}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default NotaForm;
