import React from 'react';
import { Report, ReportStatus, ReportCategory } from '../types';
import { CheckCircle2, Clock, AlertTriangle, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface DashboardProps {
  reports: Report[];
  userPoints: number;
}

const Dashboard: React.FC<DashboardProps> = ({ reports, userPoints }) => {
  const stats = {
    total: reports.length,
    resolved: reports.filter(r => r.status === ReportStatus.RESOLVED).length,
    pending: reports.filter(r => r.status === ReportStatus.PENDING || r.status === ReportStatus.IN_PROGRESS).length,
    verified: reports.filter(r => r.status === ReportStatus.VERIFIED).length
  };

  // Prepare chart data
  const categoryData = Object.values(ReportCategory).map(cat => ({
    name: cat.split(' ')[0], // Short name
    value: reports.filter(r => r.category === cat).length
  })).filter(d => d.value > 0);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">City Overview</h1>
        <p className="text-gray-500">Track the pulse of your city's infrastructure.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 rounded-full text-blue-600">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Reports</p>
            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-green-100 rounded-full text-green-600">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Resolved</p>
            <p className="text-2xl font-bold text-gray-900">{stats.resolved}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-yellow-100 rounded-full text-yellow-600">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">In Progress</p>
            <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-purple-100 rounded-full text-purple-600">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">High Severity</p>
            <p className="text-2xl font-bold text-gray-900">{reports.filter(r => r.severity > 7).length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Reports List */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Recent Community Reports</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>
          <div className="divide-y divide-gray-100">
            {reports.map((report) => (
              <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0 pr-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${report.status === ReportStatus.RESOLVED ? 'bg-green-100 text-green-800' : 
                          report.status === ReportStatus.VERIFIED ? 'bg-blue-100 text-blue-800' :
                          report.status === ReportStatus.IN_PROGRESS ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'}`}>
                        {report.status}
                      </span>
                      <span className="text-xs text-gray-500">{new Date(report.timestamp).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 truncate">{report.title}</h3>
                    <p className="mt-1 text-sm text-gray-600 line-clamp-2">{report.description}</p>
                    <div className="mt-2 flex items-center text-xs text-gray-500 space-x-4">
                       <span>📍 {report.location}</span>
                       <span>🏢 {report.department}</span>
                    </div>
                  </div>
                  {report.imageUrl && (
                    <img src={report.imageUrl} alt={report.title} className="w-20 h-20 rounded-lg object-cover bg-gray-200 flex-shrink-0" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts / Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Problem Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6">
             <h3 className="text-sm font-medium text-gray-700 mb-2">Top Issues</h3>
             <ul className="space-y-3">
               {categoryData.sort((a,b) => b.value - a.value).map((item, idx) => (
                 <li key={idx} className="flex justify-between items-center text-sm">
                   <span className="text-gray-600">{item.name}</span>
                   <span className="font-semibold text-gray-900">{item.value} reports</span>
                 </li>
               ))}
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
