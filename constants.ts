import { Report, ReportCategory, ReportStatus, Reward } from './types';

export const INITIAL_REPORTS: Report[] = [
  {
    id: '1',
    title: 'Large Pothole on Main St',
    description: 'A deep pothole is causing traffic slowdowns and potential vehicle damage near the central market.',
    location: 'Main St & 5th Ave',
    category: ReportCategory.ROADS,
    status: ReportStatus.IN_PROGRESS,
    severity: 8,
    department: 'Dept. of Public Works',
    timestamp: new Date(Date.now() - 86400000 * 2), // 2 days ago
    upvotes: 45,
    imageUrl: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: '2',
    title: 'Broken Streetlight',
    description: 'Streetlight flickering and completely out at night, creating a safety hazard.',
    location: 'Residential Zone B',
    category: ReportCategory.ELECTRICITY,
    status: ReportStatus.VERIFIED,
    severity: 5,
    department: 'City Lighting Bureau',
    timestamp: new Date(Date.now() - 86400000 * 5),
    upvotes: 12,
    imageUrl: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: '3',
    title: 'Overflowing Garbage Bin',
    description: 'Waste has not been collected for a week.',
    location: 'Community Park Entrance',
    category: ReportCategory.WASTE,
    status: ReportStatus.RESOLVED,
    severity: 6,
    department: 'Sanitation Dept',
    timestamp: new Date(Date.now() - 86400000 * 10),
    upvotes: 89,
    imageUrl: 'https://picsum.photos/400/300?random=3'
  }
];

export const INITIAL_REWARDS: Reward[] = [
  {
    id: 'r1',
    title: 'Free Bus Pass',
    cost: 500,
    description: 'One week of unlimited city bus travel.',
    icon: '🚌',
    redeemed: false
  },
  {
    id: 'r2',
    title: 'City Tax Credit',
    cost: 1000,
    description: '$50 credit towards municipal services.',
    icon: '🏛️',
    redeemed: false
  },
  {
    id: 'r3',
    title: 'Local Cafe Coupon',
    cost: 200,
    description: 'Get a free coffee at participating local cafes.',
    icon: '☕',
    redeemed: false
  },
  {
    id: 'r4',
    title: 'Tree Planting Donation',
    cost: 300,
    description: 'We plant a tree in your name in the city park.',
    icon: '🌳',
    redeemed: false
  }
];
