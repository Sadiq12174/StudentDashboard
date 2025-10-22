# Student Assignment Dashboard

A comprehensive React.js frontend application built with Next.js 15 and Tailwind CSS for managing student assignments with dual roles (Student and Admin/Professor).

## 🚀 Features

### Student Features
- View all assignments with title, description, and due dates
- Track assignment completion with visual progress bars
- Double-confirmation flow for marking assignments as submitted
- Overdue assignment highlighting
- Personal progress tracking

### Admin Features
- Create new assignments with title, description, due date, and Google Drive links
- View all assignments with submission statistics
- Monitor individual student progress
- Class-wide completion analytics
- Real-time submission tracking

### General Features
- Role switching between Student and Admin views
- Fully responsive design (mobile + desktop)
- LocalStorage persistence for data
- Clean, modern UI with Tailwind CSS
- Component-based architecture
- Dark mode support

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (New York style)
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: LocalStorage

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Main dashboard page
│   ├── layout.tsx              # Root layout
│   ├── globals.css            # Global styles
│   └── api/                   # API routes (if needed)
├── components/
│   ├── DashboardLayout.tsx     # Main layout with sidebar
│   ├── StudentDashboard.tsx   # Student-specific components
│   ├── AdminDashboard.tsx     # Admin-specific components
│   └── ui/                    # shadcn/ui components
├── data/
│   └── mockData.ts           # Mock data structure
├── hooks/                     # Custom React hooks
└── lib/                       # Utility functions
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-assignment-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## 📊 Data Structure

### Assignment Interface
```typescript
interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  googleDriveLink?: string;
  status: 'pending' | 'submitted';
  createdAt: string;
}
```

### Student Interface
```typescript
interface Student {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
}
```

### Submission Interface
```typescript
interface Submission {
  id: string;
  studentId: string;
  assignmentId: string;
  submittedAt?: string;
  status: 'pending' | 'submitted';
}
```

## 🎯 Usage Guide

### For Students
1. **View Assignments**: See all your assignments with their details
2. **Track Progress**: Monitor your completion percentage with visual progress bars
3. **Submit Assignments**: Click "Mark as Submitted" and complete the double-confirmation flow
4. **Check Due Dates**: Overdue assignments are highlighted in red

### For Admins
1. **Create Assignments**: Click "Create New Assignment" to add assignments
2. **Monitor Progress**: View submission statistics for each assignment
3. **Track Students**: See individual student progress and completion rates
4. **Manage Materials**: Add Google Drive links for assignment materials

### Role Switching
- Use the role switcher in the sidebar to toggle between Student and Admin views
- Your current role and data are persisted in LocalStorage

## 🎨 Design Decisions

### Component Architecture
- **DashboardLayout**: Main layout component with sidebar navigation
- **StudentDashboard**: Dedicated student view with assignment management
- **AdminDashboard**: Comprehensive admin panel with creation and monitoring tools
- **Modular Components**: Reusable UI components from shadcn/ui

### Responsive Design
- **Mobile-First**: Designed for mobile devices, enhanced for desktop
- **Flexible Grid**: Uses Tailwind's responsive grid system
- **Touch-Friendly**: Minimum 44px touch targets for interactive elements

### User Experience
- **Double-Confirmation**: Prevents accidental submissions with two-step confirmation
- **Visual Feedback**: Progress bars, badges, and status indicators
- **Intuitive Navigation**: Clear role switching and organized layout
- **Accessibility**: Semantic HTML and proper ARIA labels

## 🔧 Customization

### Styling
- Modify `tailwind.config.ts` for custom themes
- Update colors in `globals.css` for consistent branding
- Customize component styling using Tailwind classes

### Data Management
- Replace mock data with real API calls
- Extend interfaces for additional fields
- Implement advanced filtering and sorting

### Features
- Add authentication system
- Implement real-time updates with WebSockets
- Add email notifications for deadlines
- Export data to various formats

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1024px (two column layout)
- **Desktop**: > 1024px (sidebar + main content)

## 🚀 Deployment

### Netlify
1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `out`
4. Environment variables: `NODE_ENV=production`

### Vercel
1. Connect your GitHub repository
2. Framework preset: Next.js
3. Build command: `npm run build`
4. Output directory: `.next`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the existing issues
2. Create a new issue with detailed description
3. Include steps to reproduce any bugs

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS