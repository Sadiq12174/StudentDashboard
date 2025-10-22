export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  googleDriveLink?: string;
  status: 'pending' | 'submitted';
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
}

export interface Submission {
  id: string;
  studentId: string;
  assignmentId: string;
  submittedAt?: string;
  status: 'pending' | 'submitted';
}

export const mockAssignments: Assignment[] = [
  {
    id: '1',
    title: 'React Fundamentals Assignment',
    description: 'Create a simple React application with hooks and state management',
    dueDate: '2024-12-25',
    status: 'pending',
    createdAt: '2024-12-01'
  },
  {
    id: '2',
    title: 'Tailwind CSS Project',
    description: 'Build a responsive dashboard using Tailwind CSS components',
    dueDate: '2024-12-28',
    status: 'pending',
    createdAt: '2024-12-02'
  },
  {
    id: '3',
    title: 'Node.js Backend API',
    description: 'Create RESTful API with Express and database integration',
    dueDate: '2024-12-30',
    status: 'pending',
    createdAt: '2024-12-03'
  }
];

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'student'
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'student'
  },
  {
    id: '3',
    name: 'Dr. Professor',
    email: 'professor@example.com',
    role: 'admin'
  }
];

export const mockSubmissions: Submission[] = [
  {
    id: '1',
    studentId: '1',
    assignmentId: '1',
    status: 'pending'
  },
  {
    id: '2',
    studentId: '1',
    assignmentId: '2',
    status: 'submitted',
    submittedAt: '2024-12-20'
  },
  {
    id: '3',
    studentId: '2',
    assignmentId: '1',
    status: 'pending'
  },
  {
    id: '4',
    studentId: '2',
    assignmentId: '2',
    status: 'pending'
  },
  {
    id: '5',
    studentId: '1',
    assignmentId: '3',
    status: 'submitted',
    submittedAt: '2024-12-22'
  }
];