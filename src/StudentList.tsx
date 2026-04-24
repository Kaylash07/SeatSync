import React from 'react'
import type { Student } from './hooks'

interface StudentListProps {
  unassignedStudents: Student[]
  selectedStudent: Student | null
  onStudentSelect: (student: Student) => void
}

export const StudentList: React.FC<StudentListProps> = ({
  unassignedStudents,
  selectedStudent,
  onStudentSelect
}) => {
  if (unassignedStudents.length === 0) {
    return null
  }

  return (
    <div className="unassigned">
      <h2>Unassigned Students: {selectedStudent ? `(${selectedStudent.name} selected)` : '(Click to select)'}</h2>
      <ul>
        {unassignedStudents.map((student, i) => (
          <li
            key={i}
            onClick={() => onStudentSelect(student)}
            className={selectedStudent?.name === student.name ? 'selected-student' : ''}
          >
            <strong>ID {student.id}: {student.name}</strong> | {student.email} | {student.department}
          </li>
        ))}
      </ul>
    </div>
  )
}