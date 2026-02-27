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

    const data = {
        labels: ["Positive Probability", "Negative Probability"],
        datasets: [
            {
                data: positivity === "Positive" ? [confidence, remaining] : [remaining, confidence],
                backgroundColor: ["#EF4444", "#10B981"],
                hoverBackgroundColor: ["#DC2626", "#059669"],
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
                <div className={`p-4 rounded-lg ${positivity === "Positive" ? "bg-red-100" : "bg-green-100"} transform transition-all duration-300 hover:-translate-y-1`}>
                    <div className="flex items-center justify-between">
                        <span className="font-medium">
                            {positivity === "Positive" ? "Positive" : "Negative"} Probability
                        </span>
                        {positivity === "Positive" ? (
                            <TrendingUp className="w-5 h-5 text-red-600 animate-bounce" />
                        ) : (
                            <TrendingDown className="w-5 h-5 text-green-600 animate-bounce" />
                        )}
                    </div>
                    <p className="text-2xl font-bold mt-2">
                        {confidence}%
                    </p>
                </div>
                
                <div className={`p-4 rounded-lg ${positivity === "Positive" ? "bg-green-100" : "bg-red-100"} transform transition-all duration-300 hover:-translate-y-1`}>
                    <div className="flex items-center justify-between">
                        <span className="font-medium">
                            {positivity === "Positive" ? "Negative" : "Positive"} Probability
                        </span>
                        {positivity === "Positive" ? (
                            <TrendingDown className="w-5 h-5 text-green-600 animate-bounce" />
                        ) : (
                            <TrendingUp className="w-5 h-5 text-red-600 animate-bounce" />
                        )}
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