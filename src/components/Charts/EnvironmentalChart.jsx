import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const EnvironmentalChart = ({ data, metric }) => {
  if (!data || !data.forecast) {
    return <div className="text-center p-8">No forecast data available</div>;
  }

  const labels = data.forecast.list.map(function(item) {
    return new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
  }).slice(0, 7);

  let values;
  let labelText;
  if (metric === 'temperature') {
    values = data.forecast.list.map(function(item) { return item.main.temp; }).slice(0, 7);
    labelText = 'Temperature (°C)';
  } else if (metric === 'humidity') {
    values = data.forecast.list.map(function(item) { return item.main.humidity; }).slice(0, 7);
    labelText = 'Humidity (%)';
  } else {
    values = [65, 72, 68, 70, 75, 62, 58];
    labelText = 'Air Quality Index (mock)';
  }

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: labelText,
        data: values,
        borderColor: '#2D6A4F',
        backgroundColor: 'rgba(45, 106, 79, 0.2)',
        borderWidth: 2,
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: '7-Day Forecast' },
    },
  };

  return (
    <div className="w-full h-96">
      <Line data={chartData} options={options} />
    </div>
  );
};

export default EnvironmentalChart;