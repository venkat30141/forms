import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  base: '/forms/',  // <-- this MUST match your repo name exactly
  plugins: [react()],
});
