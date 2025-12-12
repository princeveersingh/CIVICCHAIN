import React from 'react';
import { Reward } from '../types';
import { Gift, Lock, Check } from 'lucide-react';

interface RewardsProps {
  rewards: Reward[];
  userPoints: number;
  onRedeem: (rewardId: string) => void;
}

const Rewards: React.FC<RewardsProps> = ({ rewards, userPoints, onRedeem }) => {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-teal-500 to-emerald-600 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold">Rewards Shop</h1>
                <p className="mt-2 text-teal-100">Redeem your Impact Points for real-world benefits.</p>
            </div>
            <div className="text-right bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl">
                <span className="block text-sm font-medium text-teal-50">Current Balance</span>
                <span className="text-4xl font-extrabold">{userPoints}</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rewards.map((reward) => {
          const canAfford = userPoints >= reward.cost;
          return (
            <div key={reward.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-4">
                   <div className="text-4xl">{reward.icon}</div>
                   {reward.redeemed ? (
                       <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                           Redeemed
                       </span>
                   ) : (
                       <span className="text-sm font-bold text-gray-400">{reward.cost} pts</span>
                   )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{reward.title}</h3>
                <p className="text-gray-500 text-sm">{reward.description}</p>
              </div>
              
              <div className="p-4 bg-gray-50 border-t border-gray-100">
                <button
                    onClick={() => onRedeem(reward.id)}
                    disabled={reward.redeemed || !canAfford}
                    className={`w-full py-2 px-4 rounded-lg font-medium text-sm flex items-center justify-center
                        ${reward.redeemed 
                            ? 'bg-gray-200 text-gray-500 cursor-default' 
                            : canAfford 
                                ? 'bg-teal-600 text-white hover:bg-teal-700' 
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    {reward.redeemed ? (
                        <>
                            <Check className="w-4 h-4 mr-2" />
                            Purchased
                        </>
                    ) : !canAfford ? (
                        <>
                            <Lock className="w-4 h-4 mr-2" />
                            Need {reward.cost - userPoints} more
                        </>
                    ) : (
                        <>
                            <Gift className="w-4 h-4 mr-2" />
                            Redeem
                        </>
                    )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Rewards;
