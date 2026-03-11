# Student Registration Portal

## How to Run

1. Install dependencies:
```
npm install
```

2. Start MongoDB:
```
mongosh
```

3. Start the server:
```
node server.js
```

4. Open http://localhost:3000

## Check Database

Open a terminal and run:
```
mongosh
use UniversityDB
db.students.find().pretty()
```

## API Routes

- `POST /api/register` - Register a student
- `GET /api/students` - Get all students
