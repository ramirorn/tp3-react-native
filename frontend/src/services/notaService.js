const API_URL = 'http://localhost:3000/api/notas';

export const getNotas = async () => {
    const res = await fetch(API_URL);

    if (!res.ok) {
        throw new Error('Error al obtener las notas');
    }

    return res.json();
};

export const createNota = async (data) => {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.mensaje || 'Error al crear la nota');
    }

    return res.json();
};

export const updateNota = async (id, data) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.mensaje || 'Error al actualizar la nota');
    }

    return res.json();
};

export const deleteNota = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

    if (!res.ok) {
        throw new Error('Error al eliminar la nota');
    }
};