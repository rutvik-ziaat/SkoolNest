import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const FeesCollection = () => {
  const data = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    datasets: [
      {
        label: "Collected Fee",
        data: [50, 75, 100, 125, 150, 100, 75, 125, 150, 100, 75, 125],
        backgroundColor: "#003366",
      },
      {
        label: "Total Fee",
        data: [100, 125, 150, 175, 200, 150, 125, 175, 200, 150, 125, 175],
        backgroundColor: "#E8F0FE",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          color: "#F2F2F2",
        },
      },
    },
  };

  return (
    <div className="w-[773px] h-[354px] bg-white shadow rounded-lg ">
      <h2 className="text-lg font-bold ">Fees Collection</h2>
      <Bar data={data} options={options} />
    </div>
  );
};

export default FeesCollection;
