# Socket.IO Integration - Custom Hook Pattern

This document describes the Socket.IO integration added to match your custom hook pattern (without Redux).

## New Files Created

### 1. `src/services/httpGetHook.tsx`
Custom hook for GET requests, following the same pattern as `httpPostHook.tsx`.

**Usage:**
```tsx
const { loading, error, data, httpGet } = HttpGetHook<ResponseType>(
  "http://localhost:3001/api/consignments",
  true // autoFetch
);
```

### 2. `src/services/socketHook.tsx`
Custom hooks for Socket.IO integration:
- `useSocket()` - Manages socket connection
- `useSocketEvent()` - Listens to specific socket events

**Usage:**
```tsx
const { socket, connected, error } = useSocket("http://localhost:3001");

useSocketEvent<Consignment>(socket, "consignment:created", (newConsignment) => {
  // Handle new consignment
});
```

## Updated Files

### 1. `src/pages/view-consignment/index.tsx`
- Fetches consignments using `HttpGetHook`
- Listens for real-time updates via Socket.IO
- Transforms API data to table format
- Shows loading/error states

### 2. `src/pages/create-consignment/index.tsx`
- Fetches locations from API instead of hardcoded
- Uses `HttpPostHook` to submit consignments
- Validates dimensions based on unit (cm/mm)
- Resets form and navigates on success

### 3. `package.json`
- Added `socket.io-client` dependency

## Features

✅ **No Redux** - Uses custom hooks pattern
✅ **Real-time Updates** - Socket.IO broadcasts new consignments
✅ **API Integration** - Fetches locations and consignments from backend
✅ **Error Handling** - Proper error states and retry functionality
✅ **Loading States** - Shows loading indicators during API calls
✅ **Form Validation** - Dimension validation based on unit type

## Installation

```bash
cd fe
npm install
```

## API Endpoints Used

- `GET /api/locations` - Fetch available locations
- `GET /api/consignments` - Fetch all consignments
- `POST /api/consignments` - Create new consignment

## Socket Events

- `consignment:created` - Broadcasted when a new consignment is created

## Pattern Consistency

All hooks follow the same pattern:
- Custom hooks in `src/services/`
- State management with `useState`
- Error handling with try/catch
- Loading states
- Similar return types and structure

