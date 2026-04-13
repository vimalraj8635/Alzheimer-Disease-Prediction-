import React from "react";
import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";
import { PieChart, TrendingUp, TrendingDown } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend);

const Chart = ({ positivity, score }) => {
    const confidence = (score * 100).toFixed(2);
    const remaining = (100 - confidence).toFixed(2);

    const isNegative = positivity === 'Negative';
    const primaryColor = isNegative ? "#10B981" : "#EF4444"; // Green for Negative, Red for Positive
    const primaryHover = isNegative ? "#059669" : "#DC2626";

    const data = {
        labels: ["Confidence", "Other"],
        datasets: [
            {
                data: [confidence, remaining],
                backgroundColor: [primaryColor, "#E5E7EB"], // Gray for remaining
                hoverBackgroundColor: [primaryHover, "#D1D5DB"],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "bottom",
            },
        },
        animation: {
            duration: 2000,
            easing: 'easeInOutQuart',
        },
    };

    return (
        <div className="mt-6 p-6 bg-white rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-center gap-2 mb-4">
                <PieChart className="w-6 h-6 text-indigo-600 animate-pulse" />
                <h3 className="text-xl font-semibold text-gray-800">
                    Prediction Confidence Chart
                </h3>
            </div>
            
            <div className="h-64 w-full">
                <Pie data={data} options={options} />
            </div>
            
            <div className="mt-6 grid grid-cols-2 gap-4">
                <div className={`p-4 rounded-lg transform transition-all duration-300 hover:-translate-y-1 ${isNegative ? 'bg-green-100' : 'bg-red-100'}`}>
                    <div className="flex items-center justify-between">
                        <span className="font-medium">
                            {positivity} Identification
                        </span>
                        {isNegative ? (
                            <TrendingDown className="w-5 h-5 text-green-600 animate-bounce" />
                        ) : (
                            <TrendingUp className="w-5 h-5 text-red-600 animate-bounce" />
                        )}
                    </div>
                    <p className="text-2xl font-bold mt-2">
                        {confidence}%
                    </p>
                </div>
                
                <div className="p-4 rounded-lg bg-gray-100 transform transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                        <span className="font-medium">
                            Other Categories
                        </span>
                    </div>
                    <p className="text-2xl font-bold mt-2">
                        {remaining}%
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Chart;