import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
   server: {
    port: 5177,         // ← fix port to 5173
    strictPort: true ,
    historyApiFallback: true 
   }
})
