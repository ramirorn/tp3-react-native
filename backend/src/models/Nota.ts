import { Schema, model, Document } from 'mongoose';

export interface INota extends Document {
    titulo: string;
    contenido: string;
}

const notaSchema = new Schema<INota>({
    titulo: { type: String, required: true },
    contenido: { type: String, required: true }
}, { timestamps: true });

export default model<INota>('Nota', notaSchema);