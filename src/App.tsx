import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { AuthProvider } from './lib/auth'
import { StoreProvider } from './lib/store'
import { HomePage } from './pages/HomePage'
import { MilestonePage } from './pages/MilestonePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ResourcesPage } from './pages/ResourcesPage'
import { GlossaryPage } from './pages/GlossaryPage'
import { ProgressPage } from './pages/ProgressPage'
import { LoginPage } from './pages/LoginPage'
import { AccountPage } from './pages/AccountPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="milestone/:slug" element={<MilestonePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="glossary" element={<GlossaryPage />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="account" element={<AccountPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </StoreProvider>
    </AuthProvider>
  )
}
