import { createContext, useContext, ReactNode } from 'react'

interface EditorInstanceContextType {
  setEditorInstance: (editor: any) => void
  getEditorInstance: () => any
}

const EditorInstanceContext = createContext<EditorInstanceContextType | undefined>(undefined)

let editorInstance: any = null

export function EditorInstanceProvider({ children }: { children: ReactNode }) {
  const setEditorInstance = (editor: any) => {
    editorInstance = editor
  }

  const getEditorInstance = () => {
    return editorInstance
  }

  return (
    <EditorInstanceContext.Provider value={{ setEditorInstance, getEditorInstance }}>
      {children}
    </EditorInstanceContext.Provider>
  )
}

export function useEditorInstance() {
  const context = useContext(EditorInstanceContext)
  if (!context) {
    throw new Error('useEditorInstance must be used within EditorInstanceProvider')
  }
  return context
}

