import React from 'react'

interface ControlsProps {
  session: string
  setSession: (session: string) => void
  currentSessionStudents: number
  updateSessionStudents: (count: number) => void
  dailyTotalStudents: number
  remainingCapacity: number
  searchFilter: string
  setSearchFilter: (filter: string) => void
  departmentFilter: string
  setDepartmentFilter: (filter: string) => void
}

export const Controls: React.FC<ControlsProps> = ({
  session,
  setSession,
  currentSessionStudents,
  updateSessionStudents,
  dailyTotalStudents,
  remainingCapacity,
  searchFilter,
  setSearchFilter,
  departmentFilter,
  setDepartmentFilter
}) => {
  return (
    <div className="controls">
      <div className="daily-info">
        <p><strong>Daily Total:</strong> {dailyTotalStudents}/60 students</p>
        <p><strong>Remaining Capacity:</strong> {remainingCapacity} seats</p>
      </div>
      <label>
        Students for {session.charAt(0).toUpperCase() + session.slice(1)} Session:
        <input
          type="number"
          value={currentSessionStudents}
          onChange={(e) => {
            const newValue = Math.max(20, Math.min(20, parseInt(e.target.value) || 20))
            updateSessionStudents(newValue)
          }}
          min="20"
          max="20"
        />
      </label>
      <label>
        Search Students:
        <input
          type="text"
          value={searchFilter}
          onChange={(e) => setSearchFilter(e.target.value)}
          placeholder="Search by name, email, or ID..."
        />
      </label>
      <label>
        Department Filter:
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="">All Departments</option>
          <option value="Division 1">Division 1</option>
          <option value="Division 2">Division 2</option>
          <option value="Division 3">Division 3</option>
        </select>
      </label>
      <label>
        Session:
        <select
          value={session}
          onChange={(e) => setSession(e.target.value)}
        >
          <option value="morning">Morning</option>
          <option value="midday">Midday</option>
          <option value="afternoon">Afternoon</option>
        </select>
      </label>
    </div>
  )
}