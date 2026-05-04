export const initialNotaState = {
    notas: [],
    cargando: true,
    error: null,
    busqueda: '',
    notaEditar: null,
};

export const notaReducer = (state, action) => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, cargando: action.payload };

        case 'SET_ERROR':
            return { ...state, error: action.payload };

        case 'SET_NOTAS':
            return { ...state, notas: action.payload };

        case 'ADD_NOTA':
            return { ...state, notas: [action.payload, ...state.notas] };

        case 'UPDATE_NOTA':
            return {
                ...state,
                notas: state.notas.map((nota) =>
                    nota._id === action.payload._id ? action.payload : nota
                ),
            };

        case 'DELETE_NOTA':
            return {
                ...state,
                notas: state.notas.filter((nota) => nota._id !== action.payload),
            };

        case 'SET_NOTA_EDITAR':
            return { ...state, notaEditar: action.payload };

        case 'CAMBIAR_BUSQUEDA':
            return { ...state, busqueda: action.payload };

        default:
            return state;
    }
};