import type { Seat, Student } from './hooks'

export interface SeatAssignmentResult {
  seats: Seat[][]
  unassignedStudents: Student[]
  selectedSeat: { r: number; c: number } | null
  selectedStudent: Student | null
  errorMessage: string
}

export class SeatAssignmentService {
  static assignSeat(
    seats: Seat[][],
    unassignedStudents: Student[],
    selectedSeat: { r: number; c: number } | null,
    selectedStudent: Student | null,
    confirmedSeats: Set<number>,
    r: number,
    c: number
  ): SeatAssignmentResult {
    const seat = seats[r][c]
    let errorMessage = ''

    const divisionLimits: Record<string, number> = {
      'Division 1': 8,
      'Division 2': 6,
      'Division 3': 6
    }

    const assignedCountByDivision = seats.flat().reduce<Record<string, number>>((counts, s) => {
      if (s.occupied && s.student) {
        counts[s.student.department] = (counts[s.student.department] || 0) + 1
      }
      return counts
    }, {})

    // If seat is occupied and confirmed, don't allow changes
    if (seat.occupied && confirmedSeats.has(seat.id)) {
      errorMessage = 'This seat is confirmed and cannot be changed.'
      return {
        seats,
        unassignedStudents,
        selectedSeat,
        selectedStudent,
        errorMessage
      }
    }

    // If seat is occupied but not confirmed, remove the student
    if (seat.occupied && seat.student) {
      const newSeats = seats.map((row, ri) =>
        row.map((s, ci) =>
          ri === r && ci === c ? { ...s, occupied: false, student: undefined } : s
        )
      )
      return {
        seats: newSeats,
        unassignedStudents: [...unassignedStudents, seat.student],
        selectedSeat: null,
        selectedStudent,
        errorMessage: ''
      }
    }

    // If seat is empty and we have a selected student, assign them
    if (!seat.occupied && selectedStudent) {
      const dept = selectedStudent.department
      const currentCount = assignedCountByDivision[dept] || 0
      const maxAllowed = divisionLimits[dept] ?? Infinity

      if (currentCount >= maxAllowed) {
        errorMessage = `${dept} has reached its maximum of ${maxAllowed} seats this session.`
        return {
          seats,
          unassignedStudents,
          selectedSeat,
          selectedStudent,
          errorMessage
        }
      }

      const newSeats = seats.map((row, ri) =>
        row.map((s, ci) =>
          ri === r && ci === c ? { ...s, occupied: true, student: selectedStudent } : s
        )
      )
      return {
        seats: newSeats,
        unassignedStudents: unassignedStudents.filter(s => s !== selectedStudent),
        selectedSeat: { r, c },
        selectedStudent: null,
        errorMessage: ''
      }
    }

    // If seat is occupied and no student is selected, show error
    if (seat.occupied && !selectedStudent) {
      errorMessage = 'This seat is already taken. Select an unassigned student first to reassign.'
    }

    // If seat is empty but no student is selected, show error
    if (!seat.occupied && !selectedStudent) {
      errorMessage = 'Please select a student from the list first.'
    }

    return {
      seats,
      unassignedStudents,
      selectedSeat,
      selectedStudent,
      errorMessage
    }
  }
}