# High level steps for project

## Part 1: Plan

**Objective**: Enrich this document with a detailed breakdown of all 10 parts, create frontend AGENTS.md, and get user approval.

### Substeps
- [ ] Break down each of the 10 parts into detailed substeps
- [ ] Define tests and success criteria for each part
- [ ] Create frontend/AGENTS.md describing existing frontend code
- [ ] Submit plan for user review and approval

### Tests
- Plan document is complete and readable
- Frontend AGENTS.md accurately documents existing code structure
- All parts have clear success criteria

### Success Criteria
- User approves the detailed plan
- All 10 parts have clear substeps and acceptance criteria
- Frontend AGENTS.md is created and reviewed

---

## Part 2: Scaffolding

**Objective**: Set up Docker infrastructure, FastAPI backend, and start/stop scripts with a working "hello world" example.

### Substeps
- [ ] Create Dockerfile with Python base image, install uv
- [ ] Create .env file template with GOOGLE_API_KEY placeholder
- [ ] Create backend/requirements.txt with FastAPI and core dependencies
- [ ] Create FastAPI main application file (backend/main.py)
- [ ] Implement a simple GET / route that serves static HTML "Hello World"
- [ ] Implement a simple GET /api/health route that returns JSON
- [ ] Create start script for Mac (scripts/start.sh)
- [ ] Create start script for Linux (scripts/start.linux.sh)
- [ ] Create start script for Windows (scripts/start.bat)
- [ ] Create stop script for Mac (scripts/stop.sh)
- [ ] Create stop script for Linux (scripts/stop.linux.sh)
- [ ] Create stop script for Windows (scripts/stop.bat)
- [ ] Build Docker image and test locally
- [ ] Verify hello world HTML is served at http://localhost:8000/
- [ ] Verify /api/health returns valid JSON

### Tests
- Docker image builds without errors
- Container starts and responds to requests
- GET / returns HTML with "Hello World"
- GET /api/health returns {"status": "ok"}
- Start scripts execute without errors
- Stop scripts properly terminate the container

### Success Criteria
- Docker container runs locally on port 8000
- Both HTTP routes work and return expected responses
- Start/stop scripts work on all three platforms
- No console errors during startup or API calls

---

## Part 3: Add in Frontend

**Objective**: Build and serve the existing Next.js frontend as static files, displaying the Kanban board at /.

### Substeps
- [ ] Build Next.js frontend to static export (next build && next export)
- [ ] Copy frontend build output to backend static directory
- [ ] Update FastAPI to serve frontend static files as SPA (catch-all route)
- [ ] Update Dockerfile to include build step for frontend
- [ ] Test that Kanban board displays at http://localhost:8000/
- [ ] Run existing frontend unit tests (npm test in frontend/)
- [ ] Run existing frontend integration tests (Playwright)
- [ ] Add backend integration tests for static file serving

### Tests
- Frontend builds successfully to static export
- All existing frontend unit tests pass
- All existing frontend integration tests pass
- Kanban board renders correctly when served from backend
- Static assets (CSS, JS) load correctly
- No 404 errors for static resources

### Success Criteria
- Kanban board UI is fully functional at http://localhost:8000/
- All frontend tests pass
- No console errors or warnings
- CSS styling applied correctly (color scheme visible)

---

## Part 4: Add User Sign In

**Objective**: Require login with dummy credentials ("user"/"password") before accessing Kanban; implement logout functionality.

### Substeps
- [ ] Create login page component (LoginPage.tsx)
- [ ] Implement login form with username and password fields
- [ ] Create session management context/state for auth
- [ ] Implement client-side login validation (dummy credentials check)
- [ ] Create logout button in Kanban UI header
- [ ] Implement logout functionality to clear session
- [ ] Update routing to redirect unauthenticated users to login
- [ ] Add login page styling matching color scheme
- [ ] Create unit tests for LoginPage component
- [ ] Create integration tests for login/logout flow
- [ ] Test that unauthorized access redirects to login

### Tests
- Login with "user"/"password" succeeds
- Login with wrong credentials fails with error message
- After login, Kanban board is visible
- Logout clears session and redirects to login
- Refreshing page while logged in maintains session
- Refreshing page while logged out redirects to login
- All unit and integration tests pass

### Success Criteria
- Login page is required on first access
- Dummy credentials work as expected
- Logout button properly clears session
- Session persists across page refreshes
- No auth bypass vulnerabilities
- User can log in and out multiple times

---

## Part 5: Database Modeling

**Objective**: Design and document the database schema for Kanban board, user accounts, and conversation history.

### Substeps
- [ ] Design schema for users table (id, username, created_at)
- [ ] Design schema for kanban_boards table (id, user_id, name, created_at, updated_at)
- [ ] Design schema for kanban_columns table (id, board_id, name, position, created_at, updated_at)
- [ ] Design schema for kanban_cards table (id, column_id, title, description, position, created_at, updated_at)
- [ ] Design schema for chat_conversations table (id, user_id, created_at, updated_at)
- [ ] Design schema for chat_messages table (id, conversation_id, role, content, created_at)
- [ ] Save schema as docs/database_schema.json
- [ ] Document database approach in docs/DATABASE.md
- [ ] Create ER diagram in docs/ (as ASCII art or description)
- [ ] Submit schema for user review and approval

### Tests
- Schema supports all required features
- No circular dependencies
- Foreign keys properly defined
- Indexes identified for performance queries
- Schema is normalized and efficient

### Success Criteria
- User approves the database schema
- Schema documentation is clear and complete
- ER diagram is included
- Schema can support future multi-user features

---

## Part 6: Backend API - Kanban Operations

**Objective**: Implement API routes for reading and modifying Kanban boards with database persistence.

### Substeps
- [ ] Create database module (backend/db.py) with SQLite connection
- [ ] Implement automatic database creation if not exists
- [ ] Create database models/migrations for all tables from Part 5
- [ ] Implement POST /api/auth/login endpoint
- [ ] Implement POST /api/auth/logout endpoint
- [ ] Implement GET /api/kanban endpoint (read user's board)
- [ ] Implement PUT /api/kanban/columns/{column_id} endpoint (rename column)
- [ ] Implement POST /api/kanban/cards endpoint (create card)
- [ ] Implement PUT /api/kanban/cards/{card_id} endpoint (update card)
- [ ] Implement DELETE /api/kanban/cards/{card_id} endpoint (delete card)
- [ ] Implement PATCH /api/kanban/cards/{card_id}/move endpoint (move card to column)
- [ ] Add session management middleware to track authenticated user
- [ ] Create backend unit tests for each endpoint
- [ ] Test database persistence across restarts
- [ ] Verify database is created automatically on first run

### Tests
- Database is created automatically on startup
- All CRUD operations work correctly
- Session/user context is properly maintained
- Card movements between columns work
- Column renames work
- Card updates preserve all properties
- Delete operations work and clean up data
- API returns appropriate HTTP status codes
- All backend unit tests pass (>90% coverage)

### Success Criteria
- All Kanban operations persist to SQLite database
- User data is isolated (user only sees their own board)
- Database is created automatically if missing
- No data corruption or loss
- API tests have good coverage

---

## Part 7: Frontend + Backend Integration

**Objective**: Replace frontend mock data with real backend API calls; full persistence and testing.

### Substeps
- [ ] Update frontend API client to call real backend endpoints
- [ ] Update KanbanBoard component to fetch data on mount
- [ ] Update KanbanCard drag-and-drop to call move endpoint
- [ ] Update column rename to call rename endpoint
- [ ] Update card creation to call backend endpoint
- [ ] Update card editing to call backend endpoint
- [ ] Update card deletion to call backend endpoint
- [ ] Add loading states during API calls
- [ ] Add error handling and user feedback for API failures
- [ ] Update session to use backend authentication
- [ ] Create integration tests for frontend-backend workflow
- [ ] Create end-to-end tests (login → create → edit → move → logout)
- [ ] Test data persistence across browser refresh
- [ ] Test offline resilience (graceful error messages)

### Tests
- All frontend operations sync with backend
- Data persists across browser refresh
- Data persists across container restart
- Concurrent operations don't cause conflicts
- Error states display appropriate messages
- Loading states show during API calls
- All integration tests pass
- End-to-end tests pass

### Success Criteria
- Kanban fully functional with real backend
- No mock data in frontend
- Full data persistence
- Smooth user experience with loading/error states
- All tests passing

---

## Part 8: AI Connectivity

**Objective**: Implement backend connection to Google Gemini API and verify it works.

### Substeps
- [ ] Add google-generativeai to backend/requirements.txt
- [ ] Create backend/ai.py module for AI interactions
- [ ] Implement function to initialize Gemini client with GOOGLE_API_KEY
- [ ] Implement simple test function: send "2+2" to Gemini and verify response
- [ ] Create POST /api/ai/test endpoint for testing AI connectivity
- [ ] Add error handling for missing GOOGLE_API_KEY
- [ ] Add error handling for API failures
- [ ] Create backend tests for AI module
- [ ] Test locally with real API key
- [ ] Log all AI interactions for debugging

### Tests
- AI client initializes successfully
- "2+2" test returns expected response (4)
- API key validation works
- Error handling for missing API key
- Error handling for network failures
- Test endpoint returns 200 with valid response

### Success Criteria
- Backend can successfully call Google Gemini API
- Test endpoint confirms connectivity
- Response parsing works correctly
- Error messages are clear and helpful

---

## Part 9: AI with Kanban Context

**Objective**: Send Kanban board state and user questions to AI; parse structured responses for board updates.

### Substeps
- [ ] Create structured output schema for AI responses (response text + optional Kanban mutations)
- [ ] Implement chat message storage in database (conversation history)
- [ ] Create POST /api/ai/chat endpoint that accepts user message
- [ ] Implement logic to build Kanban context JSON from database
- [ ] Implement prompt engineering to include board state + conversation history
- [ ] Call Gemini with structured output requirements
- [ ] Parse AI response for text and board mutations
- [ ] Implement mutation execution (create/update/move/delete cards as per AI)
- [ ] Return both AI response text and updated board to frontend
- [ ] Add comprehensive backend tests for various AI scenarios
- [ ] Test conversation history is maintained
- [ ] Test edge cases (invalid mutations, AI errors)

### Tests
- AI receives full Kanban board context
- Conversation history is sent to AI
- Structured outputs are parsed correctly
- Card creation via AI works
- Card updates via AI work
- Card moves via AI work
- Card deletion via AI works
- Invalid mutations are rejected gracefully
- Conversation history persists across calls
- Multiple conversation turns work correctly

### Success Criteria
- AI understands Kanban context
- AI can successfully mutate the board through responses
- Conversation history maintained
- Mutations are valid and persisted
- Error handling is robust

---

## Part 10: AI Chat Sidebar UI

**Objective**: Build beautiful chat sidebar widget with real-time AI updates to Kanban board.

### Substeps
- [ ] Create ChatSidebar component with message display area
- [ ] Implement message input field
- [ ] Create message history display (scrollable)
- [ ] Implement API call to POST /api/ai/chat on message submit
- [ ] Display AI response in message history
- [ ] Update Kanban board in real-time when AI mutates it
- [ ] Add loading indicator while AI is thinking
- [ ] Add error message display for failed AI calls
- [ ] Create styling to match color scheme
- [ ] Add animations for message appearance and board updates
- [ ] Implement markdown rendering for AI responses (if needed)
- [ ] Create unit tests for ChatSidebar component
- [ ] Create integration tests for chat + Kanban updates
- [ ] Test multiple turns of conversation
- [ ] Test board updates trigger UI refresh

### Tests
- Chat sidebar displays correctly
- Message input accepts text and submits
- AI responses display in message history
- Board updates reflect AI mutations immediately
- Loading state shows during AI thinking
- Error states display appropriately
- Multiple turns of conversation work
- Board refresh doesn't lose chat history
- Styling matches color scheme
- All component tests pass

### Success Criteria
- Chat sidebar is beautiful and functional
- AI can successfully update Kanban through chat
- Real-time board updates are smooth
- Conversation history maintained
- Full feature parity with requirements
- All tests passing
- No console errors

---

## Overall Success Criteria
- All 10 parts complete
- Full test coverage across all layers
- Docker container works on all platforms
- No console errors or warnings
- Performance acceptable (fast API responses)
- Code follows simplicity and idiomatic standards
- Complete documentation in docs/
