import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Espone al client anche le variabili OPENROUTER_* (oltre a VITE_*), così il chatbot le legge con qualunque dei due nomi.
export default defineConfig({ plugins: [react()], envPrefix: ['VITE_', 'OPENROUTER_'] });
