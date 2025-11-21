# EduFace API Documentation

This document outlines all the API endpoints that the frontend expects from the backend.

## Base URL
```
http://localhost:8000/api
```

Configure this in `.env` file:
```
VITE_API_BASE_URL=http://localhost:8000/api
```

---

## Authentication Endpoints

### 1. Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "user@example.com",
    "role": "admin|security|faculty"
  }
}
```

### 2. Signup
**POST** `/auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123",
  "role": "admin|security|faculty"
}
```

**Response:** Same as Login

---

## Student Management (Admin)

### 1. Get All Students
**GET** `/students`

**Query Parameters:**
- `search` (optional): Search by name or USN
- `department` (optional): Filter by department
- `section` (optional): Filter by section

**Response:**
```json
[
  {
    "_id": "student_id",
    "name": "John Doe",
    "usn": "1CR20CS001",
    "parentPhone": "+91-9876543210",
    "department": "CSE",
    "semester": "5",
    "section": "A",
    "status": "Active",
    "photos": ["url1", "url2", ...]
  }
]
```

### 2. Create Student
**POST** `/students`

**Content-Type:** `multipart/form-data`

**Form Data:**
- `name`: string
- `usn`: string
- `parentPhone`: string
- `department`: string
- `semester`: string
- `section`: string
- `photos`: File[] (minimum 5, maximum 20 images)

**Response:**
```json
{
  "message": "Student created successfully",
  "student": { ...student_object }
}
```

### 3. Update Student
**PUT** `/students/:id`

**Content-Type:** `multipart/form-data`

Same as Create Student

### 4. Delete Student
**DELETE** `/students/:id`

**Response:**
```json
{
  "message": "Student deleted successfully"
}
```

---

## Dashboard Endpoints

### Admin Dashboard

#### 1. Get Admin Stats
**GET** `/dashboard/admin/stats`

**Response:**
```json
{
  "todayAttendance": 856,
  "lateStudents": 23,
  "unknownVisitors": 7,
  "totalStudents": 912
}
```

#### 2. Get Recent Activity
**GET** `/dashboard/admin/recent-activity`

**Response:**
```json
[
  {
    "student": "John Doe",
    "action": "Checked In",
    "time": "08:45 AM",
    "status": "success|warning|error"
  }
]
```

### Security Dashboard

#### 1. Get Security Stats
**GET** `/dashboard/security/stats`

**Response:**
```json
{
  "cameraStatus": "online|offline",
  "unknownFaces": 7,
  "todayVisitors": 156
}
```

#### 2. Get Recent Alerts
**GET** `/dashboard/security/recent-alerts`

**Response:**
```json
[
  {
    "type": "Unknown Face",
    "location": "Main Gate",
    "time": "2 mins ago",
    "severity": "high|medium|low"
  }
]
```

#### 3. Open Door
**POST** `/security/open-door`

**Request Body:**
```json
{
  "location": "main-gate"
}
```

**Response:**
```json
{
  "message": "Door opened successfully"
}
```

### Faculty Dashboard

#### 1. Get Faculty Stats
**GET** `/dashboard/faculty/stats`

**Response:**
```json
{
  "todayAttendance": "94%",
  "presentCount": 205,
  "totalCount": 218,
  "absentStudents": 13,
  "lateArrivals": 7,
  "weeklyAverage": "92%",
  "trend": "Up 2% from last week"
}
```

#### 2. Get Recent Absences
**GET** `/dashboard/faculty/recent-absences`

**Response:**
```json
[
  {
    "student": "John Doe",
    "class": "CSE-5-A",
    "reason": "Sick Leave",
    "date": "Today"
  }
]
```

#### 3. Get Class Performance
**GET** `/dashboard/faculty/class-performance`

**Response:**
```json
[
  {
    "className": "CSE-5-A",
    "attendance": "95%"
  }
]
```

---

## Attendance Endpoints

### 1. Get Attendance Records
**GET** `/attendance`

**Query Parameters:**
- `class` (optional): Filter by class
- `date` (required): Date in YYYY-MM-DD format
- `status` (optional): Filter by status (Present, Absent, Late)

**Response:**
```json
{
  "records": [
    {
      "_id": "record_id",
      "usn": "1CR20CS001",
      "name": "John Doe",
      "status": "Present|Absent|Late",
      "checkInTime": "08:45 AM",
      "method": "Face Recognition"
    }
  ],
  "stats": {
    "present": 42,
    "absent": 3,
    "late": 2,
    "total": 45
  }
}
```

### 2. Export Attendance CSV
**GET** `/attendance/export/csv`

**Query Parameters:**
- `class` (optional)
- `date` (required)

**Response:** CSV file download

---

## Analytics Endpoints

### 1. Get Faculty Analytics
**GET** `/analytics/faculty`

**Query Parameters:**
- `range`: week|month|semester|custom

**Response:**
```json
{
  "classAnalytics": [
    {
      "class": "CSE-5-A",
      "total": 45,
      "avgAttendance": "94%",
      "trend": "up|down",
      "trendValue": "+2%"
    }
  ],
  "topPerformers": [
    {
      "name": "John Doe",
      "class": "CSE-5-A",
      "attendance": "100%",
      "present": 90,
      "total": 90
    }
  ],
  "lowAttendance": [
    {
      "name": "Jane Smith",
      "class": "CSE-5-B",
      "attendance": "65%",
      "present": 59,
      "total": 90
    }
  ]
}
```

### 2. Download Attendance Distribution
**GET** `/analytics/distribution/download`

**Query Parameters:**
- `range`: week|month|semester|custom

**Response:** PDF file download

---

## Reports Endpoints

### 1. Generate Report
**POST** `/reports/generate`

**Request Body:**
```json
{
  "type": "daily|weekly|monthly|custom",
  "class": "CSE-5-A|all",
  "dateRange": {
    "start": "2024-01-01",
    "end": "2024-01-31"
  },
  "format": "pdf|excel|csv",
  "include": {
    "statistics": true,
    "studentBreakdown": true,
    "charts": false,
    "lateArrivalDetails": false
  }
}
```

**Response:** File download (PDF/Excel/CSV)

---

## Unknown Visitors Endpoints

### 1. Get Unknown Visitors
**GET** `/visitors/unknown`

**Query Parameters:**
- `date` (optional)
- `location` (optional)
- `confidence` (optional): high|medium|low

**Response:**
```json
[
  {
    "_id": "visitor_id",
    "timestamp": "2024-01-15 11:42 AM",
    "location": "Main Gate",
    "confidence": "92%",
    "imageUrl": "url_to_image"
  }
]
```

### 2. Approve Visitor
**POST** `/visitors/approve/:id`

**Response:**
```json
{
  "message": "Visitor approved and door opened"
}
```

### 3. Deny Visitor
**POST** `/visitors/deny/:id`

**Response:**
```json
{
  "message": "Visitor denied"
}
```

---

## System Settings Endpoints

### 1. Get Settings
**GET** `/settings`

**Response:**
```json
{
  "apiUrl": "http://localhost:8000/api",
  "confidenceThreshold": 85,
  "autoAttendance": true,
  "whatsappNotifications": true,
  "emailNotifications": false,
  "attendanceStartTime": "08:00",
  "attendanceEndTime": "09:00",
  "lateThreshold": 15
}
```

### 2. Update Settings
**PUT** `/settings`

**Request Body:** Same as Get Settings response

**Response:**
```json
{
  "message": "Settings updated successfully"
}
```

### 3. Get Connected Devices
**GET** `/devices`

**Response:**
```json
[
  {
    "_id": "device_id",
    "name": "Main Gate Camera",
    "status": "online|offline",
    "lastSeen": "2 mins ago",
    "ip": "192.168.1.101"
  }
]
```

---

## Door Control Endpoints

### 1. Get Door Status
**GET** `/doors`

**Response:**
```json
[
  {
    "_id": "door_id",
    "name": "Main Gate",
    "location": "Entrance",
    "status": "open|closed",
    "autoLock": true
  }
]
```

### 2. Toggle Door
**POST** `/doors/:id/toggle`

**Response:**
```json
{
  "message": "Door toggled successfully",
  "newStatus": "open|closed"
}
```

### 3. Open All Doors
**POST** `/doors/open-all`

### 4. Close All Doors
**POST** `/doors/close-all`

---

## Activity Logs Endpoints

### 1. Get Activity Logs
**GET** `/logs/activity`

**Query Parameters:**
- `date` (optional)
- `location` (optional)
- `type` (optional): success|error|warning|info
- `limit` (optional): default 50

**Response:**
```json
[
  {
    "_id": "log_id",
    "timestamp": "2024-01-15 11:45 AM",
    "visitor": "John Doe",
    "action": "Entry Granted",
    "location": "Main Gate",
    "type": "success|error|warning|info"
  }
]
```

---

## Error Response Format

All endpoints should return errors in this format:

```json
{
  "message": "Error message here",
  "error": "Detailed error information (optional)"
}
```

**Common HTTP Status Codes:**
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error

---

## Authentication

All protected endpoints require JWT token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

The token is automatically added by the axios client (`src/utils/axiosClient.js`).

---

## File Uploads

For file uploads (student photos), use `multipart/form-data`:

**Example with Postman:**
1. Set Content-Type to `multipart/form-data`
2. Add form fields as needed
3. Add files with key `photos` (multiple files allowed)

**Requirements for Student Photos:**
- Minimum 5 photos
- Maximum 20 photos
- Accepted formats: JPG, PNG
- Max size per file: 5MB

---

## Notes for Backend Developers

1. All dates should be in ISO 8601 format: `YYYY-MM-DD` or full timestamp
2. All responses should include proper CORS headers
3. Implement rate limiting for security
4. Use proper validation for all inputs
5. Store student photos securely and return URLs (not base64)
6. Implement proper error handling and logging
7. Use MongoDB for database (based on `_id` fields)
8. Implement face recognition model training when photos are uploaded
9. Send WhatsApp notifications for attendance (integrate with WhatsApp Business API)
10. Implement real-time camera feed using WebSocket or similar technology

---

## Environment Variables (Backend)

```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017/eduface
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d
WHATSAPP_API_KEY=your_whatsapp_api_key
WHATSAPP_NUMBER=your_business_number
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
```

