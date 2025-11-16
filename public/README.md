# Gym Schedule Manager

A comprehensive web-based application for managing personalized workout schedules, tracking fitness progress, and visualizing performance metrics.

**Author:** K.K.S.Viraj - 23IT0542

---

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Implementation Details](#implementation-details)
- [Pages Overview](#pages-overview)
- [JavaScript Modules](#javascript-modules)
- [Technologies Used](#technologies-used)

---

## ✨ Features

### 1. **User Authentication & Authorization**
   - User login system with localStorage-based session management
   - Protected pages that require user authentication
   - Secure logout functionality with confirmation dialog

### 2. **Personalized Workout Plan Generation**
   - Form-based workout plan generator with multiple parameters:
     - Age and gender information
     - Fitness goals (Muscle Gain, Fat Loss, Strength, Endurance)
     - Available days per week (1-7 days)
     - Session duration (30-120 minutes)
     - Experience level (Beginner, Intermediate, Advanced)
   - Dynamic goal descriptions that update based on selection
   - Form validation before submission
   - Real-time loading states and user feedback

### 3. **Workout Schedule Management**
   - Display personalized weekly training schedule
   - Detailed exercise information including:
     - Exercise names
     - Number of sets and reps
     - Rest periods between sets
   - Organized by training day with goal-specific badges
   - Day-specific notes and training focus areas

### 4. **Progress Tracking**
   - Comprehensive progress logging system with:
     - Date tracking
     - Weight monitoring (kg)
     - Strength tracking for key lifts:
       - Squat
       - Bench Press
       - Deadlift
       - Overhead Press
     - Personal notes and observations
   - Progress history display showing recent 10 entries
   - Real-time form feedback and success/error messages

### 5. **Progress Analytics & Visualization**
   - Interactive charts powered by Chart.js:
     - **Weight Progress Chart:** Line chart tracking weight changes over time
     - **Strength Progress Chart:** Multi-line chart tracking multiple lifts simultaneously
   - Statistics summary displaying:
     - Total progress entries
     - Weight change (delta from start to current)
     - Starting weight
     - Current weight
   - Responsive chart design with hover tooltips
   - Empty state handling for users without data

### 6. **User Interface Components**
   - Responsive navigation bar across all pages
   - Consistent styling and layout
   - Error and success alert messages with auto-dismiss
   - Empty state screens with call-to-action buttons
   - Loading indicators for asynchronous operations
   - Mobile-friendly form layouts

---

## 📁 Project Structure

```
Gym Schedule Manager/A.Member 5/
├── public/
│   ├── css/
│   │   └── style.css (referenced, styling for UI)
│   ├── js/
│   │   ├── main.js (common functionality)
│   │   ├── generator.js (workout plan generation)
│   │   └── chart.js (progress visualization)
│   ├── charts.html (progress analytics page)
│   ├── generator.html (plan generator form)
│   ├── plan.html (schedule display)
│   └── progress.html (progress logging)
└── README.md (this file)
```

---

## 🔧 Implementation Details

### Core Features Implementation

#### **1. Authentication & Session Management**
- `main.js` includes `checkAuth()` function that validates user login status
- Protected pages redirect unauthenticated users to login
- User data stored in browser localStorage with key `'user'`
- Logout clears user data and redirects to home page

#### **2. Workout Plan Generator** (`generator.html` & `generator.js`)
- Collects user preferences through form inputs
- Submits data to `/schedules/generate` API endpoint
- Pre-fills form with previously saved user information
- Includes dynamic goal descriptions that update on selection
- Shows loading state during generation
- Redirects to plan page on success

#### **3. Workout Schedule Display** (`plan.html`)
- Fetches user schedules from `/schedules/user/{userId}` API
- Renders schedule organized by training day
- Displays exercises with detailed information:
  - Exercise name
  - Sets and reps
  - Rest period
  - Training goal badge
  - Day-specific notes
- Shows empty state when no schedule exists

#### **4. Progress Logging** (`progress.html`)
- Date picker for entry date (defaults to today)
- Optional weight tracking field
- Structured strength lift tracking with fields for:
  - Squat
  - Bench Press
  - Deadlift
  - Overhead Press
- Optional notes textarea
- Fetches recent history from `/progress/user/{userId}` API
- Posts new entries to `/progress` API endpoint
- Displays last 10 entries in history section

#### **5. Progress Analytics** (`charts.html` & `chart.js`)
- Fetches chart data from `/progress/charts/{userId}` API
- Fetches statistics from `/progress/stats/{userId}` API
- **Weight Chart:**
  - Line chart with filled area under the curve
  - Green color scheme (#4CAF50)
  - Y-axis shows weight in kg with one decimal precision
  - X-axis shows formatted dates (Mon, Day format)
  - Hover tooltips display exact values
  
- **Strength Chart:**
  - Multi-line chart supporting multiple lifts
  - Unique colors for each lift (Blue, Orange, Purple, Red)
  - Displays all tracked lifts simultaneously
  - Legend with exercise names
  - Synchronized tooltip interaction across all datasets
  
- **Statistics Display:**
  - Total logged entries count
  - Weight change calculation (current - starting)
  - Starting weight
  - Current weight
  - Formatted with appropriate units (kg)

---

## 📄 Pages Overview

### **charts.html** - Progress Analytics Page
Displays comprehensive progress visualization with charts and statistics.
- Requires user authentication
- Shows weight progress over time
- Shows strength progress for multiple lifts
- Displays summary statistics
- Handles empty state gracefully

### **generator.html** - Workout Plan Generator
Form-based interface for creating personalized workout plans.
- Collects personal info (age, gender)
- Collects fitness goals and availability
- Collects experience level
- Validates all inputs before submission
- Shows dynamic goal descriptions

### **plan.html** - Workout Schedule Viewer
Displays the user's personalized weekly workout schedule.
- Organized by training day
- Shows detailed exercise information
- Displays training focus for each day
- Shows empty state with generator link

### **progress.html** - Progress Logging Interface
Allows users to track their fitness progress.
- Date selection for log entries
- Optional weight tracking
- Structured lift tracking (Squat, Bench Press, Deadlift, OHP)
- Personal notes field
- Recent progress history display

---

## 🧩 JavaScript Modules

### **main.js** - Core Utilities & Common Functions

**Authentication & Session:**
- `checkAuth()` - Validates user login for protected pages
- `setupLogout()` - Handles logout button functionality
- `getCurrentUser()` - Retrieves user from localStorage
- `updateCurrentUser(userData)` - Updates user in localStorage

**UI Utilities:**
- `showLoading(elementId)` - Display loading indicator
- `hideLoading(elementId)` - Remove loading indicator
- `showError(message, elementId)` - Display error alert (auto-dismisses after 5s)
- `showSuccess(message, elementId)` - Display success alert (auto-dismisses after 5s)

**Date & Number Formatting:**
- `formatDate(dateString)` - Formats date to locale-specific format
- `formatNumber(num)` - Adds thousand separators

**Validation Functions:**
- `isValidEmail(email)` - Email regex validation
- `isStrongPassword(password)` - Minimum 6 characters check

**Fitness Calculations:**
- `calculateBMI(weight, height)` - Calculates BMI (weight in kg, height in cm)
- `getBMICategory(bmi)` - Returns BMI classification (Underweight, Normal, Overweight, Obese)

**API & Helpers:**
- `apiCall(url, options)` - Async fetch wrapper with error handling
- `debounce(func, wait)` - Debounce function for search/filter inputs
- `smoothScroll(elementId)` - Smooth scroll to element

**Exported as window.GymApp object for global access**

### **generator.js** - Workout Plan Generation

**Functionality:**
- Pre-fills form fields from saved user data
- Validates all form inputs before submission
- Collects form data including:
  - User ID, age, gender
  - Fitness goal
  - Available days per week
  - Session duration
  - Experience level
- Submits to `/schedules/generate` endpoint
- Handles success and error responses
- Shows loading state during generation
- Dynamic goal description updates based on selection

### **chart.js** - Progress Visualization

**Chart Implementation:**
- Uses Chart.js library (v3.9.1)
- Creates two main charts: weight and strength

**Weight Chart:**
- Line chart with area fill
- Single dataset: weight progress over time
- Color scheme: Green (#4CAF50)
- Responsive design
- Formatted date labels
- Tooltip shows weight in kg

**Strength Chart:**
- Multi-line chart with up to 4 lifts
- Color-coded datasets (Blue, Orange, Purple, Red)
- Shows squat, bench press, deadlift, overhead press
- Synchronized tooltips across datasets
- Legend with exercise names
- Responsive and interactive

**Statistics Display:**
- Total number of progress entries
- Weight change (delta calculation)
- Starting weight
- Current weight
- All formatted with appropriate units

**Error Handling:**
- Gracefully handles missing data
- Shows empty state when no progress entries exist
- Error messages for failed API calls

---

## 🛠 Technologies Used

- **Frontend Framework:** Vanilla JavaScript (ES6+)
- **Charting Library:** Chart.js 3.9.1
- **Storage:** Browser localStorage API
- **HTTP Client:** Fetch API
- **HTML5:** Semantic markup, form inputs
- **CSS:** Referenced external stylesheet (style.css)
- **Responsive Design:** Mobile-first approach with viewport meta tag

---

## 🔌 API Endpoints

The application expects the following backend endpoints:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/schedules/generate` | Generate personalized workout plan |
| GET | `/schedules/user/{userId}` | Fetch user's workout schedule |
| POST | `/progress` | Log new progress entry |
| GET | `/progress/user/{userId}` | Fetch user's progress history |
| GET | `/progress/charts/{userId}` | Fetch chart data for visualization |
| GET | `/progress/stats/{userId}` | Fetch progress statistics |

---

## 🎯 Key Features Highlights

✅ **Personalized Plans** - Generate custom workout schedules based on multiple parameters

✅ **Progress Tracking** - Comprehensive logging of weight and strength metrics

✅ **Data Visualization** - Interactive charts showing fitness progress over time

✅ **User Authentication** - Secure session management with login protection

✅ **Responsive Design** - Works seamlessly across different screen sizes

✅ **Data Persistence** - Stores user data in browser localStorage

✅ **Real-time Feedback** - Immediate visual feedback for user actions

✅ **Error Handling** - Comprehensive error handling and user messaging

---

## 📝 Notes

- All user data is stored in browser localStorage
- The application requires backend API endpoints to function fully
- Chart.js library is loaded from CDN
- All form submissions use JSON format
- User authentication is performed via localStorage token system

---

**Version:** 1.0.0  
**Author:** K.K.S.Viraj - 23IT0542  
**Last Updated:** November 16, 2025
