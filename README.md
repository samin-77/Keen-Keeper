# KeenKeeper

A modern React application for managing and maintaining friendships with interactive timeline tracking and analytics.

## Description

KeenKeeper helps you stay connected with friends by tracking contact intervals, providing visual analytics, and maintaining a timeline of interactions. Never lose touch with the people who matter most.

## Technologies Used

- **React 19** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Recharts** - Chart library for data visualization
- **Lucide React** - Beautiful icon library

## Features

### Core Features
- **Friend Management** - Add, view, and manage friend profiles with contact tracking
- **Status Tracking** - Visual indicators for overdue, almost due, and on-track friends
- **Timeline System** - Log and view all interactions (calls, texts, video calls)
- **Analytics Dashboard** - Visual charts showing interaction patterns
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop

### Interactive Features
- **Quick Check-In** - One-click buttons to log calls, texts, and video calls
- **Toast Notifications** - Real-time feedback for user actions
- **Loading Animations** - Smooth loading states for better UX
- **Filter System** - Filter timeline entries by interaction type
- **Navigation** - Clean, intuitive navigation with active state indicators

### Design Features
- **Modern UI** - Clean, minimalist design following Figma specifications
- **Color-Coded Status** - Visual status indicators (green for on-track, yellow for almost due, red for overdue)
- **Card-Based Layout** - Organized information in easy-to-scan cards
- **Social Links** - Integrated social media links in footer

## Project Structure

```
src/
|-- components/
|   |-- Navbar.jsx      # Navigation component
|   |-- Footer.jsx      # Footer component
|-- pages/
|   |-- Home.jsx        # Main dashboard with friends list
|   |-- FriendDetails.jsx # Individual friend view
|   |-- Timeline.jsx    # Interaction history
|   |-- Stats.jsx       # Analytics dashboard
|   |-- NotFound.jsx    # 404 error page
|-- friends.json        # Mock data for friends
|-- App.jsx             # Main app component with routing
```

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open browser to `http://localhost:5173`

## Building for Production

1. Build the app: `npm run build`
2. Preview production build: `npm run preview`

## Key Features Implemented

- **Complete CRUD Operations** - Full friend management system
- **Data Persistence** - JSON-based data storage with realistic mock data
- **Error Handling** - 404 page and navigation guards
- **Performance** - Optimized components and lazy loading
- **Accessibility** - Semantic HTML and ARIA labels
- **SEO Friendly** - Proper meta tags and structured content

## Challenge Features Completed

- **Friendship Analytics** - Interactive pie chart using Recharts
- **Timeline Filtering** - Filter interactions by type (Call, Text, Video)
- **Professional README** - Comprehensive documentation

## Future Enhancements

- Real-time data synchronization
- Export/import functionality
- Advanced analytics and insights
- Push notifications for friend reminders
- Social media integration
