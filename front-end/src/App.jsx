import React, { useState } from "react";
import axios from "axios";
import { Upload, Brain, Download, Loader2 } from "lucide-react"; 
import Chart from "./Chart"; // Import the Chart component
import { useAuth } from "./context/AuthContext";
import "./index.css";

function App() {
    const { token } = useAuth();
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState({});
    const [isDownloading, setIsDownloading] = useState(false);
    const [downloadSuccess, setDownloadSuccess] = useState(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(selectedFile);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            console.log("Submitting prediction with token:", token ? "Exists" : "Missing");
            const response = await axios.post("http://127.0.0.1:5000/predict", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    "Authorization": `Bearer ${token}`
                },
            });
            console.log("Prediction response:", response.data);
            setResult(response.data);
        } catch (error) {
            console.error(error);
            setResult({ error: "Error making prediction" });
        }
    };

    const handleDownload = async () => {
        if (!file) return;
    
        const formData = new FormData();
        formData.append("file", file);
    
        try {
            setIsDownloading(true);
            
            const response = await axios.post(
                "http://127.0.0.1:5000/predict?format=pdf",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        "Authorization": `Bearer ${token}`
                    },
                    responseType: 'blob'
                }
            );
    
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'alzheimers_assessment_report.pdf');
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
    
            setDownloadSuccess(true);
            setTimeout(() => setDownloadSuccess(false), 3000);
        } catch (error) {
            console.error(error);
            setResult(prev => ({ ...prev, error: "Error downloading report" }));
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <Brain className="w-16 h-16 mx-auto text-blue-600 mb-4" />
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        Alzheimer's Disease Prediction
                    </h1>
                    <p className="text-lg text-gray-600">
                        Upload an MRI Scan image for analysis
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex flex-col items-center">
                            <label
                                htmlFor="file-upload"
                                className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none"
                            >
                                <div className="flex items-center justify-center w-full">
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                        <span className="mt-2 block text-sm text-gray-600">
                                            {file ? file.name : "Choose a file"}
                                        </span>
                                    </div>
                                </div>
                                <input
                                    id="file-upload"
                                    type="file"
                                    className="sr-only"
                                    onChange={handleFileChange}
                                    accept="image/*"
                                />
                            </label>

                            {preview && (
                                <div className="mt-6 max-w-md">
                                    <img
                                        src={preview}
                                        alt="Preview"
                                        className="rounded-lg shadow-md max-h-64 object-contain"
                                    />
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={!file}
                                className="mt-6 px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Predict
                            </button>
                        </div>
                    </form>
                </div>

                {/* Result Section */}
                {result.positivity && (
                    <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
                        <div className="border-b pb-4">
                            <h2 className="text-2xl font-semibold text-gray-900 flex items-center gap-2">
                                Prediction: 
                                <span className={result.positivity === 'Negative' ? 'text-green-600' : 'text-red-600'}>
                                    {result.positivity}
                                </span>
                            </h2>
                        </div>
                        <div className="space-y-3 text-gray-700">
                            <p className="flex justify-between">
                                <span className="font-medium">Classification:</span>
                                <span className="font-semibold">{result.classification}</span>
                            </p>
                            <p className="flex justify-between">
                                <span className="font-medium">Prediction Score:</span>
                                <span className="font-semibold">{(result.prediction_score * 100).toFixed(2)}%</span>
                            </p>
                            <div className="pt-3 border-t">
                                <p className="font-medium mb-2">Description:</p>
                                <p className="text-gray-600">{result.description}</p>
                            </div>
                        </div>

                        {/* Dynamic Chart */}
                        <Chart positivity={result.positivity} score={result.prediction_score} />

                        <button
                            onClick={handleDownload}
                            disabled={isDownloading}
                            className={`mt-4 px-6 py-3 border border-transparent text-base font-medium rounded-md text-white 
                                ${isDownloading ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'} 
                                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 
                                transition-colors flex items-center justify-center gap-2`}
                        >
                            {isDownloading ? <Loader2 className="animate-spin w-5 h-5" /> : <Download className="w-5 h-5" />}
                            {isDownloading ? "Generating Report..." : "Download Report"}
                        </button>

                        {downloadSuccess && (
                            <div className="mt-2 text-center text-green-600 animate-fadeIn">
                                Report downloaded successfully!
                            </div>
                        )}
                    </div>
                )}

                {result.error && <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md">{result.error}</div>}
            </div>
        </div>
    );
}

export default App;
