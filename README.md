# Full-Stack Todo Application

A complete full-stack web application scaffold with React, Vite, Spring Boot, and SQLite.

## 📋 Stack

- **Frontend**: React 18 + Vite + Axios
- **Backend**: Java 17 + Spring Boot 3 + Maven
- **Database**: SQLite (stored at `backend/data/app.db`)
- **Build Tools**: Maven for backend, npm for frontend
- **IDE**: VS Code

## 📁 Project Structure

```
├── frontend/                    # React + Vite app
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── TodoForm.jsx    # Form for adding/editing todos
│   │   │   └── TodoItem.jsx    # Todo display component
│   │   ├── pages/
│   │   │   └── TodosPage.jsx   # Main page
│   │   ├── services/
│   │   │   └── api.js          # Axios API client
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js          # Vite config with API proxy
│   ├── .env                    # Environment variables
│   └── package.json
│
├── backend/                     # Spring Boot app
│   ├── src/main/java/com/app/
│   │   ├── TodoApp.java        # Main application class
│   │   ├── controller/
│   │   │   └── TodoController.java
│   │   ├── service/
│   │   │   └── TodoService.java
│   │   ├── repository/
│   │   │   └── TodoRepository.java
│   │   ├── model/
│   │   │   └── Todo.java       # JPA Entity
│   │   └── config/
│   │       └── CorsConfig.java
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── data/                   # SQLite database location
│   ├── pom.xml                 # Maven dependencies
│   ├── mvnw, mvnw.bat          # Maven wrapper (Windows/Unix)
│   └── .mvn/                   # Maven wrapper files
│
├── .vscode/
│   ├── launch.json             # Debug configurations
│   └── extensions.json         # Recommended extensions
│
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- **Java 17+** installed and in PATH
- **Node.js 16+** and npm installed
- VS Code (optional but recommended)

### 1. Start Backend (Terminal 1)

```bash
cd backend
mvnw spring-boot:run
```

Backend will start on `http://localhost:8080`

**Verify**: 
```bash
curl http://localhost:8080/api/todos
# Should return: []
```

### 2. Start Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Frontend will start on `http://localhost:5173`

### 3. Open Application

Navigate to: **http://localhost:5173**

You can now:
- ✅ Add new todos with title and description
- ✅ View all todos in a list
- ✅ Mark todos as complete/incomplete
- ✅ Edit todo details
- ✅ Delete todos
- ✅ See persistence across browser refreshes (SQLite)

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create new todo |
| GET | `/api/todos/{id}` | Get single todo |
| PUT | `/api/todos/{id}` | Update todo |
| PUT | `/api/todos/{id}/toggle` | Toggle completion status |
| DELETE | `/api/todos/{id}` | Delete todo |

### Example API Call

```bash
# Create todo
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk, eggs, bread"}'

# Response:
{
  "id": "uuid-here",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "createdAt": "2024-03-30T15:45:00",
  "updatedAt": "2024-03-30T15:45:00"
}
```

---

## 🗄️ Database

SQLite database is stored at: **`backend/data/app.db`**

- Automatically created on first backend startup
- Tables auto-generated via JPA/Hibernate
- No external database server required
- Add to `.gitignore` (already configured)

### Database Schema

**todos table:**
```sql
CREATE TABLE todos (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT 0,
  created_at DATETIME NOT NULL,
  updated_at DATETIME
);
```

---

## 🛠️ Development

### Frontend Structure

- **TodoForm.jsx**: Add/Edit form with validation
- **TodoItem.jsx**: Individual todo display with actions
- **TodosPage.jsx**: Main page with state management (useEffect, useState)
- **api.js**: Axios client with base URL configuration

### Backend Layers

- **TodoApp.java**: Spring Boot entry point
- **CorsConfig.java**: CORS configuration for development
- **TodoController.java**: REST endpoints with error handling
- **TodoService.java**: Business logic layer
- **TodoRepository.java**: JPA data access
- **Todo.java**: JPA entity with auto-timestamps

### Hot Reload / Auto-Restart

- **Frontend**: Vite HMR (hot module replacement) - changes reflect instantly
- **Backend**: Spring DevTools enabled - rebuild triggers auto-restart

---

## 🐛 Troubleshooting

### CORS Error in Browser Console
**Symptom**: `Access to XMLHttpRequest blocked by CORS`
- **Cause**: Spring Boot CORS config not matching frontend origin
- **Fix**: Verify `CorsConfig.java` allows `http://localhost:5173`

### `Port 8080 already in use` or `Port 5173 already in use`
**Symptom**: Backend/Frontend fails to start
- **Fix**: Kill the process using that port
  - Windows: `netstat -ano | findstr :8080`
  - Unix: `lsof -i :8080`

### `mvnw is not recognized`
**Symptom**: Cannot run Maven wrapper
- **Fix**: Use `mvnw.bat` on Windows, `./mvnw` on Unix
- Or use global Maven: `mvn clean install`

### SQLite Database Locked
**Symptom**: `database is locked` error in logs
- **Cause**: Multiple processes accessing database
- **Fix**: Only run one backend instance. Restart if stuck.

### Vite Proxy Not Working
**Symptom**: GET `/api/todos` returns 404
- **Cause**: Vite proxy misconfigured or backend not running
- **Fix**: 
  1. Check `vite.config.js` has proxy config
  2. Verify backend running on `http://localhost:8080`
  3. Restart Vite dev server

### Database File Not Updated
**Symptom**: Changes made but `app.db` not modified
- **Cause**: New database created but SQLite file is in `.data/` - check path
- **Fix**: Check `application.properties` datasource URL points to correct path

---

## 📦 Dependencies

### Backend (Maven)
- Spring Boot 3.2.0
- Spring Web (REST)
- Spring Data JPA (ORM)
- SQLite JDBC 3.45.1.0
- Lombok (code generation)

### Frontend (npm)
- React 18.2
- Vite 5.0
- Axios 1.6 (HTTP client)

---

## 🎯 Next Steps

### Adding Authentication
Uncomment/implement in `TodoController.java`:
```java
@RequestHeader(name = "Authorization") String authHeader
```

### Adding Database Migrations
- Add Flyway or Liquibase dependency
- Create `src/main/resources/db/migration/` folder

### Adding Testing
- Backend: Add JUnit 5 + Mockito
- Frontend: Add Vitest + React Testing Library

### Deploying
- **Backend**: Build JAR: `mvnw clean package` → `java -jar target/todo-app-1.0.0.jar`
- **Frontend**: Build: `npm run build` → deploy `dist/` folder to CDN

---

## 📝 License

This project is open source and available under the MIT License.

---

## 💡 Tips

1. **VS Code Extension Pack for Java** - Recommended for backend development
2. **Thunder Client** or **REST Client** - Test API endpoints directly in VS Code
3. Use `Ctrl+Shift+P` → "Run Task" to launch servers from VS Code
4. Frontend `package-lock.json` and backend `.mvn/` folder should be committed to git

---

## 🤝 Support

For issues or setup help:
1. Check **Troubleshooting** section above
2. Verify both backend and frontend are running
3. Check browser console and terminal logs
4. Ensure Java 17+ and Node.js 16+ are installed

---

**Happy coding! 🎉**
