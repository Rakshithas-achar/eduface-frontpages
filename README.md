# EduFace - Smart Identity System for Educational Campuses

A production-ready frontend application for campus management with face recognition, attendance tracking, and security monitoring. **All data is fetched from a real-time database via API.**

## 🚀 Features

### Landing Page
- Hero section with call-to-action
- Feature showcase
- How It Works section
- Professional footer

### Authentication
- Real authentication with JWT tokens
- Role-based access (Admin, Security, Faculty)
- Protected routes

### Admin Dashboard
- Real-time overview statistics
- **Student Management (CRUD)** with database structure:
  - Name
  - USN (University Serial Number)
  - Parent Phone Number
  - Department
  - Semester
  - Section
  - **Multiple Photo Upload** (5-20 photos for face recognition model training)
- Attendance reports with filters
- Unknown visitors detection
- System settings and device management

### Security Dashboard
- **Single Camera System** (Main Gate Camera)
- **Campus Entry Button** (fully functional to open main gate)
- Unknown visitor approval queue
- Activity logs and monitoring
- Streamlined interface (unnecessary buttons removed)

### Faculty Dashboard
- **Working Quick Action Buttons** that navigate to respective pages
- Attendance viewer with **working Export CSV and Print buttons**
- Analytics with **working Time Range Filter buttons** (Week/Month/Semester/Custom)
- Report generation with **working download functionality**
- **Student-wise Attendance Distribution download button** (working)
- **Alert page removed** (as requested)

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client with interceptors

## 📦 Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Configure API endpoint** in `.env` file:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

3. **Start development server:**
```bash
npm run dev
```

4. **Build for production:**
```bash
npm run build
```

5. **Preview production build:**
```bash
npm run preview
```

## 🔌 Backend Integration

**IMPORTANT:** This frontend requires a backend API to function. See `API_DOCUMENTATION.md` for complete API specifications.

### Key Requirements:
- **No dummy data** - all data must come from database
- **JWT Authentication** - secure token-based auth
- **File Upload** - handle multiple photo uploads for students
- **Face Recognition Model** - train model with uploaded photos
- **Real-time Updates** - WebSocket for camera feeds
- **WhatsApp Integration** - send notifications to parents

### Database Structure for Students:
```javascript
{
  name: String,
  usn: String,           // University Serial Number
  parentPhone: String,   // Parent contact
  department: String,    // CSE, ISE, ECE, etc.
  semester: Number,      // 1-8
  section: String,       // A, B, C
  photos: [String],      // URLs to uploaded photos (min 5, max 20)
  status: String,        // Active/Inactive
  createdAt: Date
}
```

## 📁 Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── Button/
│   ├── DashboardCard/
│   ├── Table/
│   ├── Modal/
│   ├── Navbar/
│   └── Sidebar/
├── pages/             # Page components (all connected to API)
│   ├── landing/
│   ├── auth/
│   ├── admin/
│   ├── security/
│   └── faculty/
├── layouts/           # Layout wrappers
│   ├── AdminLayout.jsx
│   ├── SecurityLayout.jsx
│   └── FacultyLayout.jsx
├── router/            # Routing configuration
│   └── AppRouter.jsx
├── utils/             # Axios client with interceptors
│   └── axiosClient.js
├── App.jsx
├── main.jsx
└── index.css
```

## 🎨 Design System

### Colors
- Primary: Blue (#3B82F6)
- Success: Green
- Warning: Yellow
- Danger: Red
- Neutral: Gray

### Components
All components follow a consistent design:
- Rounded corners
- Shadow on hover
- Smooth transitions
- Responsive layouts

## 🔐 Authentication Flow

1. User logs in with email/password
2. Backend validates and returns JWT token + user object
3. Token stored in localStorage
4. Axios interceptor adds token to all requests
5. If 401 error, redirect to login and clear token

## ✨ Key Changes from Original

### Removed:
- ❌ All demo accounts
- ❌ All dummy/mock data
- ❌ Alert page from Faculty dashboard
- ❌ Unnecessary buttons from Security dashboard

### Added:
- ✅ Real authentication with error handling
- ✅ Proper student management with database fields
- ✅ Multiple photo upload (5-20 images)
- ✅ Working export buttons (CSV, PDF)
- ✅ Working print functionality
- ✅ Working time range filters
- ✅ Working download buttons
- ✅ Working Campus Entry button
- ✅ API client with proper error handling

### Fixed:
- ✅ Quick action buttons now navigate correctly
- ✅ Export CSV/Print buttons fully functional
- ✅ Time range filter buttons work properly
- ✅ Student-wise distribution download works
- ✅ Campus Entry button opens main gate door

## 📱 Responsive Design

Works perfectly on:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Laptop (1024px+)
- 🖥️ Desktop (1920px+)

## 🔧 Configuration

### Environment Variables
```env
VITE_API_BASE_URL=http://your-backend-url/api
```

### Axios Client Features
- Automatic token injection
- Request/response interceptors
- Error handling
- Automatic redirect on 401
- CORS support

## 📊 Data Flow

```
User Action → Frontend Component → Axios Request → Backend API → Database → Response → Update UI
```

All components use `useEffect` and `useState` hooks to:
1. Fetch data on component mount
2. Show loading states
3. Handle errors gracefully
4. Update UI with real data

## 🎯 Admin Features

### Student Management
- Add students with all required fields
- Upload 5-20 photos per student (for face recognition)
- Edit student information
- Delete students
- Search and filter capabilities
- Real-time sync with database

### Attendance Reports
- Filter by date, class, status
- Export to CSV
- Visual charts (placeholder for Chart.js integration)
- Real statistics from database

## 🛡️ Security Features

### Single Camera System
- Main Gate Camera monitoring
- Online/offline status
- Real-time feed (WebSocket integration ready)

### Campus Entry
- One-click door open button
- Confirmation and feedback
- Activity logging

### Unknown Visitor Queue
- Photo grid of unrecognized faces
- Approve/Deny actions
- Real-time updates

## 👨‍🏫 Faculty Features

### Working Quick Actions
- View Attendance → navigates to /faculty/attendance
- View Analytics → navigates to /faculty/analytics
- Generate Report → navigates to /faculty/reports

### Export Functions
- **Export CSV** - Downloads attendance in CSV format
- **Print** - Opens browser print dialog
- All exports include proper formatting

### Analytics
- **Time Range Filters** - Week/Month/Semester/Custom (all functional)
- **Download Distribution** - Downloads PDF of attendance distribution
- Top performers list
- Low attendance alerts

## 🚧 Chart Integration (Placeholder)

Chart placeholders are ready for integration with:
- Chart.js
- Recharts
- D3.js

The data structure is ready - just replace the placeholder divs with actual chart components.

## 🤝 Contributing

Backend requirements are documented in `API_DOCUMENTATION.md`. Please follow:
1. RESTful API conventions
2. JWT authentication
3. Proper error handling
4. Input validation
5. CORS configuration

## 📄 License

MIT License

## 💬 Support

For backend integration support, refer to `API_DOCUMENTATION.md`

---

**Built for real-world campus management with production-grade architecture**
