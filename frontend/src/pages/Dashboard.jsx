import React, { useEffect, useState } from 'react';
import { statsAPI, exportAPI } from '../services/api';
import SolvedVsUnsolvedChart from '../charts/SolvedVsUnsolvedChart';
import TopicDistributionChart from '../charts/TopicDistributionChart';
import WeeklyStreakChart from '../charts/WeeklyStreakChart';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await statsAPI.get();
        setStats(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div>Loading stats...</div>;

  return (
    <div>
      <h1 className="text-2xl mb-4">Dashboard</h1>
      <div className="mb-4 flex gap-2">
        <button
          onClick={async () => {
            try {
              const res = await exportAPI.csv();
              const url = window.URL.createObjectURL(new Blob([res.data]));
              const link = document.createElement('a');
              link.href = url;
              link.setAttribute('download', `algovault_problems_${Date.now()}.csv`);
              document.body.appendChild(link);
              link.click();
              link.parentNode.removeChild(link);
            } catch (err) {
              console.error(err);
              alert('Failed to export CSV');
            }
          }}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          Export CSV
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="mb-2">Totals</h3>
          <p>Total problems: {stats.totalProblems}</p>
          <p>Solved: {stats.solvedCount}</p>
          <p>Unsolved: {stats.unsolvedCount}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <SolvedVsUnsolvedChart solvedCount={stats.solvedCount} unsolvedCount={stats.unsolvedCount} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <TopicDistributionChart topicDistribution={stats.topicDistribution || []} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <WeeklyStreakChart weeklyStreak={stats.weeklyStreak || []} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
