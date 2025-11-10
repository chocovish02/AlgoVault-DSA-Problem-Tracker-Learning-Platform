import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const WeeklyStreakChart = ({ weeklyStreak = [] }) => {
  const labels = weeklyStreak.map(w => w.date);
  const dataPoints = weeklyStreak.map(w => w.count || 0);

  const data = {
    labels,
    datasets: [
      {
        label: 'Problems Solved',
        data: dataPoints,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37,99,235,0.2)',
        fill: true,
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
        text: 'Weekly Progress'
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Date'
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Problems Solved'
        }
      }
    }
  };

  return <Line data={data} options={options} />;
};

export default WeeklyStreakChart;