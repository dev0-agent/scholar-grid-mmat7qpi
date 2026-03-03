import * as React from "react"
import { Subject, StudySession } from "../types"
import { useLocalStorage } from "../hooks/use-local-storage"

interface ScholarContextType {
  subjects: Subject[]
  addSubject: (subject: Omit<Subject, "id">) => void
  updateSubject: (id: string, updates: Partial<Subject>) => void
  deleteSubject: (id: string) => void
  sessions: StudySession[]
  addSession: (session: Omit<StudySession, "id">) => void
  updateSession: (id: string, updates: Partial<StudySession>) => void
  deleteSession: (id: string) => void
}

const ScholarContext = React.createContext<ScholarContextType | undefined>(undefined)

export function ScholarProvider({ children }: { children: React.ReactNode }) {
  const [subjects, setSubjects] = useLocalStorage<Subject[]>("scholar-grid-subjects", [])
  const [sessions, setSessions] = useLocalStorage<StudySession[]>("scholar-grid-sessions", [])

  const addSubject = (subjectData: Omit<Subject, "id">) => {
    const newSubject: Subject = {
      id: crypto.randomUUID(),
      ...subjectData,
    }
    setSubjects((prev) => [...prev, newSubject])
  }

  const updateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects((prev) =>
      prev.map((subject) => (subject.id === id ? { ...subject, ...updates } : subject))
    )
  }

  const deleteSubject = (id: string) => {
    setSubjects((prev) => prev.filter((subject) => subject.id !== id))
    // Optional: Also delete sessions associated with this subject?
    // For now, let's keep it simple as per requirements.
  }

  const addSession = (sessionData: Omit<StudySession, "id">) => {
    const newSession: StudySession = {
      id: crypto.randomUUID(),
      ...sessionData,
    }
    setSessions((prev) => [...prev, newSession])
  }

  const updateSession = (id: string, updates: Partial<StudySession>) => {
    setSessions((prev) =>
      prev.map((session) => (session.id === id ? { ...session, ...updates } : session))
    )
  }

  const deleteSession = (id: string) => {
    setSessions((prev) => prev.filter((session) => session.id !== id))
  }

  const value = {
    subjects,
    addSubject,
    updateSubject,
    deleteSubject,
    sessions,
    addSession,
    updateSession,
    deleteSession,
  }

  return (
    <ScholarContext.Provider value={value}>
      {children}
    </ScholarContext.Provider>
  )
}

export function useScholar() {
  const context = React.useContext(ScholarContext)
  if (context === undefined) {
    throw new Error("useScholar must be used within a ScholarProvider")
  }
  return context
}
