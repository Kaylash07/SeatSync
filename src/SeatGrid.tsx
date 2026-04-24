import React from 'react'
import type { Seat } from './hooks'

interface SeatGridProps {
  seats: Seat[][]
  confirmedSeats: Set<number>
  selectedSeat: { r: number; c: number } | null
  errorMessage: string
  onSeatClick: (r: number, c: number) => void
}

export const SeatGrid: React.FC<SeatGridProps> = ({
  seats,
  confirmedSeats,
  selectedSeat,
  errorMessage,
  onSeatClick
}) => {
  return (
    <div className="venue">
      {errorMessage && (
        <div className="error-message">
          {errorMessage}
        </div>
      )}
      {seats.map((row, r) => (
        <div key={r} className="row">
          {row.map((seat, c) => (
            <div
              key={seat.id}
              className={`seat ${seat.occupied ? 'occupied' : 'available'} ${confirmedSeats.has(seat.id) ? 'confirmed' : ''} ${selectedSeat?.r === r && selectedSeat?.c === c ? 'selected' : ''}`}
              onClick={() => onSeatClick(r, c)}
            >
              {seat.occupied ? seat.student?.name : 'Empty'}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}