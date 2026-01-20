# Lombard Lending Calculator – Frontend (Angular)

This repository contains the **Angular frontend** for the *Lombard Lending Calculator* application.  
The application allows users to calculate Loan-to-Value (LTV), view loan risk status, and check the history of recent calculations by consuming a **Java Spring Boot backend**.

The project is built with a **clean, enterprise-style approach**, keeping all business logic strictly in the backend and using Angular only for UI and API interaction.

---

## What This Application Does

- Takes **Portfolio Value** and **Loan Amount** as input
- Sends data to backend for LTV calculation
- Displays:
  - LTV percentage
  - Loan status (SAFE / WARNING / MARGIN_CALL)
  - Maximum allowed loan amount
- Allows users to fetch **last 5 loan calculations**
- Handles validation, loading states, and errors properly
- Shows only valid and latest results (no stale data)

---

## Tech Stack

### Frontend
- Angular (Reactive Forms)
- TypeScript
- SCSS
- Angular HTTP Client
- HTTP Interceptors for logging and error handling

### Backend (separate repository)
- Java Spring Boot
- REST APIs
- DTO-based responses using `ApiResponse<T>`

---

## Architecture Overview

Angular UI
↓
REST API Calls
↓
Spring Boot Backend
↓
Business Logic & Validation
↓
ApiResponse<T>


- **Frontend**: UI, validation, API calls, data display
- **Backend**: All calculations, rules, and audit logic

No financial or business calculations are done in the frontend.

---

## Backend APIs Used

| Method | Endpoint | Description |
|------|---------|-------------|
| POST | `/api/loans/calculate` | Calculate LTV and loan status |
| GET  | `/api/loans/history`   | Fetch last 5 calculations |
| GET  | `/api/loans/health`    | Health check |

Backend is expected to run on:
http://localhost:8081


---

## How to Run This Project Locally

### Prerequisites
- Node.js (LTS version)
- Angular CLI
- Backend service running

---

### Install Dependencies

```bash
npm install
Start Angular Application
ng serve
Open browser and access:

http://localhost:4200

Project Structure (Simplified)
src/
 ├── app/
 │   ├── components/
 │   │   ├── loan-calculator-form
 │   │   ├── loan-result
 │   │   └── calculation-history
 │   ├── services/
 │   ├── models/
 │   ├── interceptors/
 │   └── app.component.*
 └── styles.scss

Design & Coding Approach
Clean separation of concerns
Backend-driven business logic
Strong typing using interfaces
Reusable components

Future Enhancements
Angular routing (separate pages)
Authentication and authorization
Pagination for history
Unit and integration tests

Environment-based configuration
Production build optimizations

Author
Amol Gadkari
Java & Full Stack Developer
