import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { EditorProvider } from './hooks/useEditor'
import DashboardLayout from './components/DashboardLayout'
import WorkflowStudio from './components/WorkflowStudio'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/workflow"
          element={
            <EditorProvider>
              <WorkflowStudio />
            </EditorProvider>
          }
        />
        <Route
          path="/*"
          element={
            <EditorProvider>
              <DashboardLayout />
            </EditorProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App

