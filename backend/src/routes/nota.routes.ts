import { Router } from "express";
import { createNota, getNotas, getNotaById, updateNota, deleteNota } from "../controllers/nota.controllers.js";

const router = Router();
router.get('/', getNotas);
router.get('/:id', getNotaById);
router.post('/', createNota);
router.put('/:id', updateNota);
router.delete('/:id', deleteNota);

export default router;