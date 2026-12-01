import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
    root: "client",           // React code is inside the client folder
    publicDir: "../public",   // output.css stays in the public folder
    build: {
        outDir: "../dist",    // "npm run build" puts the final React app here
        emptyOutDir: true
    },
    server: {
        // while developing, send /api requests to the Express server
        proxy: {
            "/api": "http://localhost:3004"
        }
    },
    plugins: [react()]
})
