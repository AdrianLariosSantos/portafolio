import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig(() => {
  const repository = process.env.GITHUB_REPOSITORY
  const repositoryName = repository ? repository.split('/')[1] : ''

  return {
    plugins: [vue()],
    // In GitHub Actions, use /repo-name/ so assets resolve correctly in Pages.
    base: process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : '/',
  }
})
