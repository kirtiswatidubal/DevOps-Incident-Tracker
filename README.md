# DevOps Incident Tracker
A MERN app to report, assign and resolve service issues.

## Features
- Create, edit and delete incidents
- Status: Open, In Progress, Resolved
- Severity levels, search and filters
- Counts and average resolution time

## Tech Stack
MongoDB, Express.js, React.js, Node.js

## Architecture
React (client) → Express REST API (server) → MongoDB

## Setup
1. `git clone https://github.com/kirtiswatidubal/DevOps-Incident-Tracker`
2. `cd DevOps-Incident-Tracker/server`
3. `npm install`
4. Create a `.env` file in `server` with:
   `MONGO_URI=mongodb+srv://<username>:<password>@<cluster-address>/devops_incident_tracker`
5. `npm run dev`
6. In a new terminal, from the main folder: `cd client && npm install && npm run dev`
7. Open the URL shown in the terminal

## Screenshots
![alt text](<Screenshot 2026-12-31 005506.png>)

![alt text](<Screenshot 2026-12-31 005636.png>)

![alt text](<Screenshot 2026-12-31 005914.png>)

![alt text](<Screenshot 2026-12-31 010009.png>)

![alt text](<Screenshot 2026-12-31 012305.png>)

![alt text](image.png)
## Testing
- Created an incident: it appeared on the dashboard
- Edited an incident: the changes were saved
- Deleted an incident: it was removed

## Known Limitations
- No login, so anyone who opens the app can edit or delete incidents
- Not deployed; it runs only on a local computer

## AI Development Experience (Code0)

### Task 1: Understanding the backend start command
- What I asked: To explain a PowerShell command for starting the backend, without running it
- How it helped: It explained the folder change, the local MongoDB setting (MONGO_URI) and npm run dev
- What I verified myself: I ran the application and the dashboard loaded in the browser
- Outcome: I understood what each part of the start command does

### Task 2: Checking server startup
- What I asked: To explain server/server.js and suggest better error handling
- How it helped: It worked on testing server startup and the health check using local MongoDB, without changing project files or credentials
- What I verified myself: I created an incident and it appeared on the dashboard
- Outcome: The application worked in my local run

### Task 3: Data flow and React code review
- What I asked: To explain the data flow from IncidentForm to MongoDB and point out React bugs
- How it helped: It began tracing the form, API, server and schema, and checking the build and lint
- What I verified myself: I created, edited and deleted an incident
- Outcome: These three actions worked