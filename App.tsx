import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import ReportForm from './components/ReportForm';
import Rewards from './components/Rewards';
import ProblemMap from './components/ProblemMap';
import Profile from './components/Profile';
import { INITIAL_REPORTS, INITIAL_REWARDS } from './constants';
import { Report, Reward } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [reports, setReports] = useState<Report[]>(INITIAL_REPORTS);
  const [rewards, setRewards] = useState<Reward[]>(INITIAL_REWARDS);
  const [userPoints, setUserPoints] = useState(120);

  const handleNewReport = (report: Report, pointsEarned: number) => {
    setReports([report, ...reports]);
    setUserPoints(prev => prev + pointsEarned);
    setActiveTab('dashboard');
    // In a real app, we would send this to a backend here.
    alert(`Report Submitted! You earned ${pointsEarned} Impact Points.`);
  };

  const handleRedeemReward = (rewardId: string) => {
    setRewards(rewards.map(r => {
      if (r.id === rewardId && userPoints >= r.cost) {
        setUserPoints(prev => prev - r.cost);
        return { ...r, redeemed: true };
      }
      return r;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} userPoints={userPoints} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard reports={reports} userPoints={userPoints} />
        )}
        {activeTab === 'report' && (
          <ReportForm onSubmit={handleNewReport} />
        )}
        {activeTab === 'map' && (
          <ProblemMap reports={reports} />
        )}
        {activeTab === 'rewards' && (
          <Rewards rewards={rewards} userPoints={userPoints} onRedeem={handleRedeemReward} />
        )}
        {activeTab === 'profile' && (
          <Profile reports={reports} userPoints={userPoints} />
        )}
      </main>
      
      {/* Disclaimer / Footer */}
      <footer className="border-t border-gray-200 bg-white mt-12 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
              <p>&copy; {new Date().getFullYear()} CivicChain. Powered by Gemini AI.</p>
              <p className="mt-2">This is a demonstration of a civic-tech platform. Reports are not actually sent to authorities.</p>
          </div>
      </footer>
    </div>
  );
}

export default App;