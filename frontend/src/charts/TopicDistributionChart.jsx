import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const TopicDistributionChart = ({ topicDistribution = [] }) => {
  const labels = topicDistribution.map(t => t._id || 'Unknown');
  const data = topicDistribution.map(t => t.count || 0);

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: labels.map((_, i) => `hsl(${(i * 60) % 360} 70% 50%)`),
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
      title: {
        display: true,
        text: 'Topic Distribution'
      }
    }
  };

  return <Pie data={chartData} options={options} />;
};

export default TopicDistributionChart;