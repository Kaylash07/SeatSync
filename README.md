# SeatSync - Smart Seat Allocation System

A front-end application for automatically assigning seats to students in an exam venue.

## Features

- Input the number of students
- Visual grid representation of the exam hall (5x5 seats)
- Automatic random seat assignment
- Black, white, and blue color scheme

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

## Usage

1. Enter the number of students in the input field (max 25 for 5x5 grid)
2. Click "Assign Seats" to randomly assign students to seats
3. View the updated seat grid with student names

## Technologies Used

- React
- TypeScript
- Vite
- CSS
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
