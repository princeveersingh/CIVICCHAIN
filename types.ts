export enum ReportStatus {
  PENDING = 'Pending',
  VERIFIED = 'Verified',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
  REJECTED = 'Rejected'
}

export enum ReportCategory {
  ROADS = 'Roads & Traffic',
  WATER = 'Water & Sanitation',
  ELECTRICITY = 'Electricity & Lighting',
  WASTE = 'Waste Management',
  OTHER = 'Other'
}

export interface Report {
  id: string;
  title: string;
  description: string;
  location: string;
  imageUrl?: string;
  category: ReportCategory;
  status: ReportStatus;
  severity: number; // 1-10
  department: string;
  aiAnalysis?: string;
  timestamp: Date;
  upvotes: number;
}

export interface Reward {
  id: string;
  title: string;
  cost: number;
  description: string;
  icon: string;
  redeemed: boolean;
}

export interface UserStats {
  points: number;
  reportsSubmitted: number;
  reportsResolved: number;
}