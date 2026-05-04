import type { Request, Response } from 'express';
import Nota from '../models/Nota.js';

// GET: Listar datos
export const getNotas = async (req: Request, res: Response) => {
    try {
        const notas = await Nota.find();
        res.status(200).json(notas);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener datos' });
    }
};

// POST: Crear elemento validando campos obligatorios
export const createNota = async (req: Request, res: Response): Promise<void> => {
    try {
        const { titulo, contenido } = req.body;
        if (!titulo || !contenido) {
            res.status(400).json({ mensaje: 'Faltan campos obligatorios' }); // Manejo de error 400
            return;
        }
        const nuevaNota = new Nota({ titulo, contenido });
        await nuevaNota.save();
        res.status(201).json(nuevaNota);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
};

// GET: Obtener un elemento por ID
export const getNotaById = async (req: Request, res: Response): Promise<void> => {
    try {
        const nota = await Nota.findById(req.params.id);
        if (!nota) {
            res.status(404).json({ mensaje: 'Nota no encontrada' });
            return;
        }
        res.status(200).json(nota);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener la nota' });
    }
};

// PUT: Actualizar un elemento
export const updateNota = async (req: Request, res: Response): Promise<void> => {
    try {
        const { titulo, contenido } = req.body;
        if (!titulo || !contenido) {
            res.status(400).json({ mensaje: 'Faltan campos obligatorios' });
            return;
        }
        const nota = await Nota.findByIdAndUpdate(req.params.id, { titulo, contenido }, { new: true });
        if (!nota) {
            res.status(404).json({ mensaje: 'Nota no encontrada' });
            return;
        }
        res.status(200).json(nota);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar la nota' });
    }
};

// DELETE: Eliminar un elemento
export const deleteNota = async (req: Request, res: Response): Promise<void> => {
    try {
        const nota = await Nota.findByIdAndDelete(req.params.id);
        if (!nota) {
            res.status(404).json({ mensaje: 'Nota no encontrada' });
            return;
        }
        res.status(200).json({ mensaje: 'Nota eliminada' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar la nota' });
    }
};