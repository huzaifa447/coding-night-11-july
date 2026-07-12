# Maintain IQ - TODO

## Step 1: Bootstrap repo
- [x] Create `client/` (React + Tailwind + Redux Toolkit + React Router)
- [x] Create `server/` (Node + Express + MongoDB + Mongoose + Socket.IO)

## Step 2: Backend core
- [x] Add JWT auth (signup/login/logout)
- [x] Add role-based middleware (User/Admin/Technician)
- [x] Add Models: User, Device, Complaint
- [x] Add Routes + Controllers for devices and complaints
- [x] Add Socket.IO real-time events + targeted notifications

## Step 3: QR flow
- [x] Implement device QR generation
- [x] Implement scanning/prefill by QR payload
- [x] Auto-fill complaint form fields from scanned device

## Step 4: Frontend core
- [x] Auth pages + protected routes
- [x] Dashboards for User/Admin/Technician
- [x] Complaint creation + complaint tracking UI

## Step 5: Status transitions
- [x] Admin assignment: Pending -> Assigned
- [x] Technician lifecycle: Assigned -> Accepted -> In Progress -> Completed
- [x] User sees live updates via notifications

## Step 6: Polish
- [x] Reusable components, loading states, toast notifications, error handling
- [x] Responsive UI + sidebar/topbar layout
- [x] Basic report/summary section in Admin

## Step 7: Validation
- [x] Manual end-to-end test checklist (signup/login → device QR scan → submit complaint → assign → accept/start/complete)
- [x] Update README with run instructions

