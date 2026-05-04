import { createContext, useContext, useEffect, useReducer } from "react";
import * as api from "../services/notaService";
import { initialNotaState, notaReducer } from "../reducers/notaReducer";

const NotaContext = createContext(null);

export const NotaProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notaReducer, initialNotaState);

  useEffect(() => {
    const cargarNotas = async () => {
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });

      try {
        const notas = await api.getNotas();
        dispatch({ type: "SET_NOTAS", payload: notas });
      } catch {
        dispatch({
          type: "SET_ERROR",
          payload: "No se pudieron cargar las notas",
        });
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    cargarNotas();
  }, []);

  const crearNota = async (data) => {
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      const nueva = await api.createNota(data);
      dispatch({ type: "ADD_NOTA", payload: nueva });
    } catch (error) {
      dispatch({
        type: "SET_ERROR",
        payload: error instanceof Error ? error.message : "Error inesperado",
      });
    }
  };

  const actualizarNota = async (id, data) => {
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      const actualizada = await api.updateNota(id, data);
      dispatch({ type: "UPDATE_NOTA", payload: actualizada });
      dispatch({ type: "SET_NOTA_EDITAR", payload: null });
    } catch (error) {
      dispatch({
        type: "SET_ERROR",
        payload: error instanceof Error ? error.message : "Error inesperado",
      });
    }
  };

  const guardarNota = async (data) => {
    if (state.notaEditar) {
      await actualizarNota(state.notaEditar._id, data);
      return;
    }

    await crearNota(data);
  };

  const eliminarNota = async (id) => {
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      await api.deleteNota(id);
      dispatch({ type: "DELETE_NOTA", payload: id });

      if (state.notaEditar?._id === id) {
        dispatch({ type: "SET_NOTA_EDITAR", payload: null });
      }
    } catch {
      dispatch({ type: "SET_ERROR", payload: "Error al eliminar la nota" });
    }
  };

  const editarNota = (nota) => {
    dispatch({ type: "SET_NOTA_EDITAR", payload: nota });
  };

  const cancelarEdicion = () => {
    dispatch({ type: "SET_NOTA_EDITAR", payload: null });
  };

  const cambiarBusqueda = (valor) => {
    dispatch({ type: "CAMBIAR_BUSQUEDA", payload: valor });
  };

  const value = {
    notas: state.notas,
    cargando: state.cargando,
    error: state.error,
    busqueda: state.busqueda,
    notaEditar: state.notaEditar,
    guardarNota,
    eliminarNota,
    editarNota,
    cancelarEdicion,
    cambiarBusqueda,
  };

  return <NotaContext.Provider value={value}>{children}</NotaContext.Provider>;
};

export const useNotaContext = () => {
  const context = useContext(NotaContext);

  if (!context) {
    throw new Error("useNotaContext debe usarse dentro de NotaProvider");
  }

  return context;
};
