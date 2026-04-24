import { useState, useEffect } from 'react'

export interface Student {
  id: number
  name: string
  email: string
  department: string
}

export interface Seat {
  id: number
  occupied: boolean
  student: Student | undefined
}

export interface SeatGrid {
  rows: number
  cols: number
  totalSeats: number
}

// Student management hook
export const useStudentManagement = (currentSessionStudents: number, session: string, searchFilter: string, departmentFilter: string, totalSeats: number) => {
  const [unassignedStudents, setUnassignedStudents] = useState<Student[]>([])

  useEffect(() => {
    const students: Student[] = Array.from({ length: Math.min(currentSessionStudents, totalSeats) }, (_, i) => ({
      id: i + 1,
      name: `Student ${i + 1} (${session})`,
      email: `student${i + 1}@university.edu`,
      department: ['Division 1', 'Division 2', 'Division 3'][i % 3],
    }))

    // Apply filters
    const filtered = students.filter(s => {
      const searchMatch = searchFilter === '' ||
        s.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        s.email.toLowerCase().includes(searchFilter.toLowerCase()) ||
        s.id.toString().includes(searchFilter)
      const deptMatch = departmentFilter === '' || s.department.toLowerCase() === departmentFilter.toLowerCase()
      return searchMatch && deptMatch
    })

    setUnassignedStudents(filtered)
  }, [currentSessionStudents, searchFilter, departmentFilter, session, totalSeats])

  return { unassignedStudents, setUnassignedStudents }
}

// Seat management hook
export const useSeatManagement = (grid: SeatGrid, session: string) => {
  const [seats, setSeats] = useState<Seat[][]>(() =>
    Array.from({ length: grid.rows }, (_, row) =>
      Array.from({ length: grid.cols }, (_, col) => ({
        id: row * grid.cols + col + 1,
        occupied: false,
        student: undefined,
      }))
    )
  )

  const [confirmedSeats, setConfirmedSeats] = useState<Set<number>>(new Set())

  // Reset seats when session changes
  useEffect(() => {
    const newSeats: Seat[][] = Array.from({ length: grid.rows }, (_, row) =>
      Array.from({ length: grid.cols }, (_, col) => ({
        id: row * grid.cols + col + 1,
        occupied: false,
        student: undefined,
      }))
    )
    setSeats(newSeats)
    setConfirmedSeats(new Set())
  }, [session, grid.rows, grid.cols])

  const confirmSeats = () => {
    const confirmed = new Set<number>()
    seats.forEach(row =>
      row.forEach(seat => {
        if (seat.occupied) {
          confirmed.add(seat.id)
        }
      })
    )
    setConfirmedSeats(confirmed)
  }

  const resetSeats = () => {
    const newSeats: Seat[][] = Array.from({ length: grid.rows }, (_, row) =>
      Array.from({ length: grid.cols }, (_, col) => ({
        id: row * grid.cols + col + 1,
        occupied: false,
        student: undefined,
      }))
    )
    setSeats(newSeats)
    setConfirmedSeats(new Set())
  }

  return { seats, setSeats, confirmedSeats, confirmSeats, resetSeats }
}

// Session management hook
export const useSessionManagement = () => {
  const [studentsPerSession, setStudentsPerSession] = useState<{[key: string]: number}>({
    morning: 20,
    midday: 20,
    afternoon: 20
  })

  const [session, setSession] = useState<string>('morning')

  const currentSessionStudents = studentsPerSession[session] || 20
  const dailyTotalStudents = Object.values(studentsPerSession).reduce((sum, count) => sum + count, 0)
  const remainingDailyCapacity = 60 - dailyTotalStudents

  const updateSessionStudents = (newCount: number) => {
    const otherSessionsTotal = dailyTotalStudents - currentSessionStudents
    const maxAllowed = Math.min(20, 60 - otherSessionsTotal)

    if (newCount <= maxAllowed && newCount >= 20) {
      setStudentsPerSession(prev => ({
        ...prev,
        [session]: newCount
      }))
    }
  }

  return {
    studentsPerSession,
    session,
    setSession,
    currentSessionStudents,
    dailyTotalStudents,
    remainingDailyCapacity,
    updateSessionStudents
  }
}

// UI state management hook
export const useUIState = () => {
  const [selectedSeat, setSelectedSeat] = useState<{ r: number; c: number } | null>(null)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [departmentFilter, setDepartmentFilter] = useState<string>('')
  const [errorMessage, setErrorMessage] = useState<string>('')

  // Clear error message after 3 seconds
  useEffect(() => {
    if (errorMessage) {
      const timer = setTimeout(() => setErrorMessage(''), 3000)
      return () => clearTimeout(timer)
    }
  }, [errorMessage])

  return {
    selectedSeat,
    setSelectedSeat,
    selectedStudent,
    setSelectedStudent,
    searchFilter,
    setSearchFilter,
    departmentFilter,
    setDepartmentFilter,
    errorMessage,
    setErrorMessage
  }
}