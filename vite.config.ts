import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // IMPORTANT: Change '/' to your GitHub repository name for deployment.
  // For example, if your repo URL is https://github.com/user/my-quiz-app,
  // set base to '/my-quiz-app/'
  base: '/',
  plugins: [react()],
})
