// User & Authentication Types
export interface User {
    id: string
    name: string
    email: string
    phone: string
    role: 'admin' | 'staff' | 'technician' | 'user'
    avatar?: string
    createdAt: string
  }
  
  // Repair Request Types
  export interface RepairRequest {
    id: string
    userId: string
    shipName: string
    shipType: string
    serviceType: string
    description: string
    status: 'pending' | 'approved' | 'in-progress' | 'completed' | 'rejected'
    priority: 'low' | 'medium' | 'high' | 'urgent'
    preferredDate: string
    createdAt: string
    updatedAt: string
    images?: string[]
    assignedTo?: string
    estimatedCost?: number
    notes?: string
  }
  
  // Maintenance Schedule Types
  export interface MaintenanceSchedule {
    id: string
    shipName: string
    serviceType: string
    scheduledDate: string
    status: 'scheduled' | 'completed' | 'cancelled'
    description: string
    technician?: string
    createdAt: string
  }
  
  // Material/Supply Types
  export interface Material {
    id: string
    name: string
    code: string
    category: 'steel' | 'welding' | 'electrical' | 'paint' | 'parts' | 'other'
    unit: string
    quantity: number
    minQuantity: number
    price: number
    supplier: string
    expiryDate?: string
    status: 'available' | 'low' | 'out-of-stock' | 'damaged'
    location?: string
    createdAt: string
    updatedAt: string
  }
  
  // Material Supply/Delivery Types
  export interface MaterialSupply {
    id: string
    projectId: string
    shipName: string
    materials: {
      materialId: string
      materialName: string
      quantity: number
      unit: string
    }[]
    issuedBy: string
    issuedTo: string
    issuedDate: string
    status: 'pending' | 'issued' | 'received'
    pdfUrl?: string
    notes?: string
  }
  
  // Stock Transaction Types
  export interface StockTransaction {
    id: string
    type: 'in' | 'out'
    materialId: string
    materialName: string
    quantity: number
    unit: string
    reason: string
    reference?: string
    performedBy: string
    date: string
    notes?: string
  }
  
  // Project Types
  export interface Project {
    id: string
    name: string
    shipName: string
    shipType: string
    serviceTypes: string[]
    client: string
    status: 'planning' | 'in-progress' | 'on-hold' | 'completed' | 'cancelled'
    progress: number
    startDate: string
    endDate: string
    estimatedCost: number
    actualCost?: number
    assignedTeam: string[]
    description: string
    images?: {
      before: string[]
      after: string[]
    }
    timeline?: {
      date: string
      event: string
      status: string
    }[]
    materialsUsed?: {
      materialId: string
      materialName: string
      quantity: number
    }[]
    createdAt: string
    updatedAt: string
  }
  
  // Notification Types
  export interface Notification {
    id: string
    userId: string
    type: 'info' | 'success' | 'warning' | 'error'
    title: string
    message: string
    read: boolean
    link?: string
    createdAt: string
  }
  
  // News/Blog Types
  export interface News {
    id: string
    title: string
    slug: string
    excerpt: string
    content: string
    coverImage: string
    category: 'company' | 'industry' | 'technology' | 'project'
    tags: string[]
    author: string
    publishedAt: string
    status: 'draft' | 'published'
    views: number
  }
  
  // Dashboard Stats Types
  export interface UserDashboardStats {
    pendingRequests: number
    activeProjects: number
    upcomingMaintenance: number
    materialsReceived: number
  }
  
  export interface AdminDashboardStats {
    totalProjects: number
    activeProjects: number
    totalMaterials: number
    lowStockItems: number
    pendingRequests: number
    todayTransactions: number
    totalRevenue: number
    totalUsers: number
  }
  
  // Chart Data Types
  export interface ChartData {
    labels: string[]
    datasets: {
      label: string
      data: number[]
      backgroundColor?: string | string[]
      borderColor?: string
      borderWidth?: number
    }[]
  }

// User & Authentication Types
export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: 'admin' | 'staff' | 'technician' | 'user'
  avatar?: string
  createdAt: string
}

// Repair Request Types
export interface RepairRequest {
  id: string
  userId: string
  shipName: string
  shipType: string
  serviceType: string
  description: string
  status: 'pending' | 'approved' | 'in-progress' | 'completed' | 'rejected'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  preferredDate: string
  createdAt: string
  updatedAt: string
  images?: string[]
  assignedTo?: string
  estimatedCost?: number
  notes?: string
}

// Maintenance Schedule Types
export interface MaintenanceSchedule {
  id: string
  shipName: string
  serviceType: string
  scheduledDate: string
  status: 'scheduled' | 'completed' | 'cancelled'
  description: string
  technician?: string
  createdAt: string
}

// Material/Supply Types
export interface Material {
  id: string
  name: string
  code: string
  category: 'steel' | 'welding' | 'electrical' | 'paint' | 'parts' | 'other'
  unit: string
  quantity: number
  minQuantity: number
  price: number
  supplier: string
  expiryDate?: string
  status: 'available' | 'low' | 'out-of-stock' | 'damaged'
  location?: string
  createdAt: string
  updatedAt: string
}

// Material Supply/Delivery Types
export interface MaterialSupply {
  id: string
  projectId: string
  shipName: string
  materials: {
    materialId: string
    materialName: string
    quantity: number
    unit: string
  }[]
  issuedBy: string
  issuedTo: string
  issuedDate: string
  status: 'pending' | 'issued' | 'received'
  pdfUrl?: string
  notes?: string
}

// Stock Transaction Types
export interface StockTransaction {
  id: string
  type: 'in' | 'out'
  materialId: string
  materialName: string
  quantity: number
  unit: string
  reason: string
  reference?: string
  performedBy: string
  date: string
  notes?: string
}

// Project Types
export interface Project {
  id: string
  name: string
  shipName: string
  shipType: string
  serviceTypes: string[]
  client: string
  status: 'planning' | 'in-progress' | 'on-hold' | 'completed' | 'cancelled'
  progress: number
  startDate: string
  endDate: string
  estimatedCost: number
  actualCost?: number
  assignedTeam: string[]
  description: string
  images?: {
    before: string[]
    after: string[]
  }
  timeline?: {
    date: string
    event: string
    status: string
  }[]
  materialsUsed?: {
    materialId: string
    materialName: string
    quantity: number
  }[]
  createdAt: string
  updatedAt: string
}

// Notification Types
export interface Notification {
  id: string
  userId: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  read: boolean
  link?: string
  createdAt: string
}

// News/Blog Types
export interface News {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  category: 'company' | 'industry' | 'technology' | 'project'
  tags: string[]
  author: string
  publishedAt: string
  status: 'draft' | 'published'
  views: number
}

// Dashboard Stats Types
export interface UserDashboardStats {
  pendingRequests: number
  activeProjects: number
  upcomingMaintenance: number
  materialsReceived: number
}

export interface AdminDashboardStats {
  totalProjects: number
  activeProjects: number
  totalMaterials: number
  lowStockItems: number
  pendingRequests: number
  todayTransactions: number
  totalRevenue: number
  totalUsers: number
}

// Chart Data Types
export interface ChartData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    backgroundColor?: string | string[]
    borderColor?: string
    borderWidth?: number
  }[]
}