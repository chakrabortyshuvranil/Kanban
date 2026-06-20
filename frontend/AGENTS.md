# Frontend Architecture and Components

## Overview

The frontend is a Next.js 16 application with React 19, using TypeScript and TailwindCSS 4. It currently implements a fully functional Kanban board UI with drag-and-drop capabilities, styled according to the project's color scheme.

The app is a demo/MVP frontend with client-side only state management (no backend integration yet). It serves as the foundation for integrating with the FastAPI backend.

## Project Structure

```
frontend/
├── public/                # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css   # Global styles and CSS variables
│   │   ├── layout.tsx    # Root layout component
│   │   └── page.tsx      # Home page (entry point)
│   ├── components/        # React components
│   │   ├── KanbanBoard.tsx              # Main board container with state management
│   │   ├── KanbanBoard.test.tsx         # Board unit tests
│   │   ├── KanbanColumn.tsx             # Column component with rename/add card
│   │   ├── KanbanCard.tsx               # Individual card component
│   │   ├── KanbanCardPreview.tsx        # Card preview during drag
│   │   └── NewCardForm.tsx              # New card input form
│   ├── lib/
│   │   ├── kanban.ts     # Kanban data types and utilities
│   │   └── kanban.test.ts # Kanban utilities tests
│   └── test/
│       ├── setup.ts      # Vitest setup configuration
│       └── vitest.d.ts   # Vitest type definitions
├── tests/
│   └── kanban.spec.ts    # Playwright end-to-end tests
├── eslint.config.mjs     # ESLint configuration
├── next.config.ts        # Next.js configuration
├── playwright.config.ts  # Playwright configuration
├── postcss.config.mjs    # PostCSS/TailwindCSS configuration
├── tsconfig.json         # TypeScript configuration
├── vitest.config.ts      # Vitest configuration
└── package.json          # Dependencies and scripts
```

## Key Components

### KanbanBoard.tsx
**Purpose**: Main container component managing the entire Kanban board state and drag-and-drop orchestration.

**State**:
- `board`: BoardData containing columns and cards
- `activeCardId`: ID of card currently being dragged

**Key Handlers**:
- `handleDragStart`: Tracks which card is being dragged
- `handleDragEnd`: Updates board state when card is dropped
- `handleRenameColumn`: Renames a column
- `handleAddCard`: Creates a new card in a column
- `handleDeleteCard`: Removes a card from a column

**Dependencies**: Uses @dnd-kit/core for drag-and-drop functionality

**Current Limitation**: State is client-side only; no persistence to backend

### KanbanColumn.tsx
**Purpose**: Renders a single column with its cards and controls.

**Props**:
- `column`: Column object (id, title, cardIds)
- `cards`: Array of Card objects in this column
- `onRename`: Callback to rename column
- `onAddCard`: Callback to add new card
- `onDeleteCard`: Callback to delete card

**Features**:
- Column title with inline rename capability
- Droppable area for cards
- "Add Card" button triggering NewCardForm

### KanbanCard.tsx
**Purpose**: Individual card component with edit/delete capabilities.

**Props**:
- `card`: Card object (id, title, details)
- `columnId`: Parent column ID
- `onDelete`: Delete callback

**Features**:
- Card title display
- Card details preview
- Delete button
- Draggable via @dnd-kit/core

### KanbanCardPreview.tsx
**Purpose**: Visual preview of card during drag operations.

**Props**:
- `card`: Card being dragged

**Purpose**: Improves drag-and-drop UX with visual feedback

### NewCardForm.tsx
**Purpose**: Input form for creating new cards.

**Props**:
- `columnId`: Column to add card to
- `onAdd`: Callback with (title, details)
- `onCancel`: Cancel callback

**Features**:
- Title input field
- Details textarea
- Submit and cancel buttons

## Data Model

### Card Type
```typescript
type Card = {
  id: string;           // Unique card identifier
  title: string;        // Card title
  details: string;      // Card description/details
};
```

### Column Type
```typescript
type Column = {
  id: string;           // Unique column identifier
  title: string;        // Column name (e.g., "Backlog", "Done")
  cardIds: string[];    // Array of card IDs in this column
};
```

### BoardData Type
```typescript
type BoardData = {
  columns: Column[];              // Fixed 5 columns
  cards: Record<string, Card>;    // Cards indexed by ID
};
```

## Styling

### CSS Variables (defined in globals.css)
- `--accent-yellow`: #ecad0a
- `--primary-blue`: #209dd7
- `--secondary-purple`: #753991
- `--navy-dark`: #032147
- `--gray-text`: #888888
- `--stroke`: Border color
- `--surface`: Background surfaces
- `--shadow`: Shadow styling

### Tailwind + Custom CSS
- Uses TailwindCSS 4 for utility classes
- Custom CSS for gradient backgrounds and shadows
- Responsive grid layout (5 columns on large screens)
- Smooth transitions and animations

## Testing

### Unit Tests (Vitest)
- **KanbanBoard.test.tsx**: Tests board state management and handlers
- **kanban.test.ts**: Tests moveCard utility and data transformations

### E2E Tests (Playwright)
- **kanban.spec.ts**: Integration tests for full user workflows

**Current Test Coverage**: Basic happy path scenarios

## Utilities

### lib/kanban.ts

#### Helper Functions
- `createId(prefix)`: Generates unique IDs
- `moveCard(columns, activeId, overId)`: Moves card between columns, returns updated columns
- `isColumnId(columns, id)`: Checks if ID is a column
- `findColumnId(columns, id)`: Finds which column contains a card

#### Initial Data
- Provides demo board with 5 columns and 8 sample cards

## Future Integration Points

### Authentication (Part 4)
- Create LoginPage component
- Add session context for auth state
- Redirect unauthenticated users

### Backend Integration (Part 7)
- Create API client module (lib/api.ts)
- Replace initialData with API fetch calls
- Add loading/error states during API operations
- Sync local state with backend

### AI Chat (Part 10)
- Create ChatSidebar component
- Implement chat message display
- Call /api/ai/chat endpoint
- Handle real-time board updates from AI

## Scripts

```json
"dev": "next dev",              # Start dev server (port 3000)
"build": "next build",          # Build to .next folder
"start": "next start",          # Start production server
"lint": "eslint",               # Run ESLint
"test": "vitest run",           # Run unit tests
"test:unit": "vitest run",      # Run unit tests
"test:unit:watch": "vitest",    # Run unit tests in watch mode
"test:e2e": "playwright test",  # Run Playwright tests
"test:all": "npm run test:unit && npm run test:e2e"  # All tests
```

## Environment & Configuration

- **Next.js Version**: 16.1.6
- **React Version**: 19.2.3
- **TypeScript**: Strict mode
- **ESLint**: NextJS recommended config
- **Testing Framework**: Vitest for unit, Playwright for E2E
- **Static Export**: Configured for `next export` to generate static HTML/JS

## Dependencies

### Core
- `next`: 16.1.6
- `react`: 19.2.3
- `react-dom`: 19.2.3

### Drag and Drop
- `@dnd-kit/core`: 6.3.1
- `@dnd-kit/sortable`: 10.0.0
- `@dnd-kit/utilities`: 3.2.2

### Styling
- `tailwindcss`: 4
- `@tailwindcss/postcss`: 4

### Utilities
- `clsx`: 2.1.1 (conditional classNames)

### Dev Dependencies
- Testing: `vitest`, `playwright`, `@testing-library/react`
- Tooling: `typescript`, `eslint`, `postcss`

## Known Limitations

1. **No Backend**: All data is client-side; no persistence across sessions
2. **No Authentication**: Anyone can access the board
3. **No AI Chat**: No sidebar or AI integration yet
4. **No Multi-User**: Single board for all users (demo only)
5. **No Styling Polish**: Design is functional but will need refinement for production

## Next Steps

1. **Part 4**: Add login page and auth state management
2. **Part 7**: Integrate with backend API for data persistence
3. **Part 10**: Add chat sidebar with AI integration
