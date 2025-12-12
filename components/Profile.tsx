import React from 'react';
import { Report, ReportStatus } from '../types';
import { User, Award, CheckCircle, FileText, TrendingUp, MapPin } from 'lucide-react';

interface ProfileProps {
  reports: Report[];
  userPoints: number;
}

const Profile: React.FC<ProfileProps> = ({ reports, userPoints }) => {
  // Calculate stats
  const totalReports = reports.length;
  const resolvedReports = reports.filter(r => r.status === ReportStatus.RESOLVED).length;
  const successRate = totalReports > 0 ? Math.round((resolvedReports / totalReports) * 100) : 0;
  
  // Calculate top category
  const categories = reports.map(r => r.category);
  const mode = categories.sort((a,b) =>
        categories.filter(v => v===a).length - categories.filter(v => v===b).length
  ).pop();

  // Determine Level based on points
  const level = userPoints > 1000 ? 'City Champion' : userPoints > 500 ? 'Community Guardian' : 'Active Citizen';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 border-4 border-white shadow-md flex-shrink-0">
           <User size={48} />
        </div>
        <div className="flex-1 text-center md:text-left">
           <h1 className="text-2xl font-bold text-gray-900">Citizen One</h1>
           <p className="text-gray-500">Member since 2024 • {level}</p>
           <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-3">
             <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
                <Award className="w-4 h-4 mr-2" />
                {userPoints} Impact Points
             </span>
             <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-50 text-green-700">
                <CheckCircle className="w-4 h-4 mr-2" />
                {successRate}% Resolution Rate
             </span>
           </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600"><FileText size={20} /></div>
                <h3 className="font-semibold text-gray-700">Total Reports</h3>
             </div>
             <p className="text-3xl font-bold text-gray-900">{totalReports}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg text-green-600"><CheckCircle size={20} /></div>
                <h3 className="font-semibold text-gray-700">Issues Solved</h3>
             </div>
             <p className="text-3xl font-bold text-gray-900">{resolvedReports}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-purple-100 rounded-lg text-purple-600"><TrendingUp size={20} /></div>
                <h3 className="font-semibold text-gray-700">Top Focus Area</h3>
             </div>
             <p className="text-lg font-bold text-gray-900 truncate">{mode || 'N/A'}</p>
          </div>
      </div>

      {/* Reports History List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900">Report History & Analysis</h2>
         </div>
         <div className="divide-y divide-gray-100">
            {reports.map((report) => (
                <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col md:flex-row gap-6">
                        {/* Image Thumb */}
                         <div className="w-full md:w-32 h-32 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden border border-gray-200">
                            {report.imageUrl ? (
                                <img src={report.imageUrl} alt={report.title} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                                    <MapPin size={24} />
                                </div>
                            )}
                         </div>
                         
                         {/* Content */}
                         <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                                    <div className="flex items-center text-sm text-gray-500 mt-1 space-x-3">
                                        <span className="flex items-center"><MapPin size={14} className="mr-1"/> {report.location}</span>
                                        <span>•</span>
                                        <span>{new Date(report.timestamp).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                     ${report.status === ReportStatus.RESOLVED ? 'bg-green-100 text-green-800' : 
                                       report.status === ReportStatus.VERIFIED ? 'bg-blue-100 text-blue-800' :
                                       report.status === ReportStatus.IN_PROGRESS ? 'bg-yellow-100 text-yellow-800' :
                                       'bg-gray-100 text-gray-800'}`}>
                                    {report.status}
                                </span>
                            </div>

                            <p className="text-gray-600 text-sm mb-4">{report.description}</p>

                            {/* AI Analysis Block */}
                            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                <h4 className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center">
                                    <TrendingUp size={12} className="mr-1" /> AI Analysis Report
                                </h4>
                                <p className="text-sm text-slate-800 mb-3 leading-relaxed">
                                    {report.aiAnalysis || "Analysis pending..."}
                                </p>
                                <div className="flex flex-wrap items-center gap-4 text-xs pt-2 border-t border-slate-200">
                                    <div className="flex items-center text-gray-600">
                                        <span className="font-semibold mr-2">Severity:</span>
                                        <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                            <div className={`h-full ${report.severity > 7 ? 'bg-red-500' : 'bg-blue-500'}`} style={{width: `${report.severity * 10}%`}}></div>
                                        </div>
                                        <span className="ml-2 font-mono">{report.severity}/10</span>
                                    </div>
                                    <div className="text-gray-600 bg-white px-2 py-1 rounded border border-gray-200">
                                        <span className="font-semibold">Department:</span> {report.department}
                                    </div>
                                     <div className="text-gray-600 bg-white px-2 py-1 rounded border border-gray-200">
                                        <span className="font-semibold">Category:</span> {report.category}
                                    </div>
                                </div>
                            </div>
                         </div>
                    </div>
                </div>
            ))}
            {reports.length === 0 && (
                <div className="p-12 text-center text-gray-500">
                    <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
                        <FileText size={32} className="text-gray-400" />
                    </div>
                    <p className="text-lg font-medium">No reports yet</p>
                    <p className="text-sm">Start by reporting an issue in your community.</p>
                </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default Profile;