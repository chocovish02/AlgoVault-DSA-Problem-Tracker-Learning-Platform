import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const SolvedVsUnsolvedChart = ({ solvedCount = 0, unsolvedCount = 0 }) => {
  const data = {
    labels: ['Solved', 'Unsolved'],
    datasets: [
      {
        label: 'Problems',
        data: [solvedCount, unsolvedCount],
        backgroundColor: ['#10b981', '#ef4444'],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Problem Status Distribution'
      }
    }
  };

  return <Bar data={data} options={options} />;
};

export default SolvedVsUnsolvedChart;
