import './App.css'
import { useStudentManagement, useSeatManagement, useSessionManagement, useUIState, type SeatGrid as SeatGridType } from './hooks'
import { Controls } from './Controls'
import { StudentList } from './StudentList'
import { SeatGrid } from './SeatGrid'
import { SeatAssignmentService } from './SeatAssignmentService'

function App() {
  const grid: SeatGridType = {
    rows: 5,
    cols: 4,
    totalSeats: 20
  }

  // Use custom hooks for separation of concerns
  const sessionManager = useSessionManagement()
  const uiState = useUIState()
  const { unassignedStudents, setUnassignedStudents } = useStudentManagement(
    sessionManager.currentSessionStudents,
    sessionManager.session,
    uiState.searchFilter,
    uiState.departmentFilter,
    grid.totalSeats
  )
  const seatManager = useSeatManagement(grid, sessionManager.session)
  const remainingCapacity = seatManager.seats.flat().filter(seat => !seat.occupied).length

  const handleSeatClick = (r: number, c: number) => {
    const result = SeatAssignmentService.assignSeat(
      seatManager.seats,
      unassignedStudents,
      uiState.selectedSeat,
      uiState.selectedStudent,
      seatManager.confirmedSeats,
      r,
      c
    )

    // Update all state based on the result
    seatManager.setSeats(result.seats)
    setUnassignedStudents(result.unassignedStudents)
    uiState.setSelectedSeat(result.selectedSeat)
    uiState.setSelectedStudent(result.selectedStudent)
    uiState.setErrorMessage(result.errorMessage)
  }

  const handleStudentSelect = (student: any) => {
    uiState.setSelectedStudent(student)
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h1>SeatSync</h1>
        <div className="nav-buttons">
          <button onClick={seatManager.resetSeats}>Reset Seats</button>
          <button onClick={seatManager.confirmSeats}>Confirm Seats</button>
        </div>
      </nav>
      <div className="main-content">
        <div className="left-panel">
          <Controls
            session={sessionManager.session}
            setSession={sessionManager.setSession}
            currentSessionStudents={sessionManager.currentSessionStudents}
            updateSessionStudents={sessionManager.updateSessionStudents}
            dailyTotalStudents={sessionManager.dailyTotalStudents}
            remainingCapacity={remainingCapacity}
            searchFilter={uiState.searchFilter}
            setSearchFilter={uiState.setSearchFilter}
            departmentFilter={uiState.departmentFilter}
            setDepartmentFilter={uiState.setDepartmentFilter}
          />
          <StudentList
            unassignedStudents={unassignedStudents}
            selectedStudent={uiState.selectedStudent}
            onStudentSelect={handleStudentSelect}
          />
        </div>
        <SeatGrid
          seats={seatManager.seats}
          confirmedSeats={seatManager.confirmedSeats}
          selectedSeat={uiState.selectedSeat}
          errorMessage={uiState.errorMessage}
          onSeatClick={handleSeatClick}
        />
      </div>
    </div>
  )
}

export default App
