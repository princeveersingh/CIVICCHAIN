import React, { useState, useRef } from 'react';
import { Camera, MapPin, Upload, Loader2, CheckCircle, AlertOctagon } from 'lucide-react';
import { analyzeReportImage } from '../services/geminiService';
import { Report, ReportCategory, ReportStatus } from '../types';

interface ReportFormProps {
  onSubmit: (report: Report, points: number) => void;
}

const ReportForm: React.FC<ReportFormProps> = ({ onSubmit }) => {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalysis = async () => {
    if (!imageFile || !description) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      reader.onload = async () => {
        const base64String = (reader.result as string).split(',')[1];
        
        const result = await analyzeReportImage(base64String, description);
        setAnalysisResult(result);
        setIsAnalyzing(false);
      };
    } catch (error) {
      console.error("Error analyzing:", error);
      setIsAnalyzing(false);
    }
  };

  const handleFinalSubmit = () => {
    if (!analysisResult) return;

    const newReport: Report = {
      id: Date.now().toString(),
      title: `${analysisResult.category} Issue`,
      description: description,
      location: location || "Unknown Location",
      imageUrl: previewUrl || undefined,
      category: analysisResult.category as ReportCategory,
      status: analysisResult.isValid ? ReportStatus.VERIFIED : ReportStatus.REJECTED,
      severity: analysisResult.severity,
      department: analysisResult.department,
      aiAnalysis: analysisResult.summary,
      timestamp: new Date(),
      upvotes: 0
    };

    onSubmit(newReport, analysisResult.isValid ? analysisResult.estimatedPoints : 0);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in-up">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
        <h2 className="text-2xl font-bold">Report an Infrastructure Issue</h2>
        <p className="mt-2 text-blue-100">Upload a photo, describe the problem, and let Gemini AI handle the rest.</p>
      </div>

      <div className="p-8 space-y-6">
        {/* Step 1: Upload */}
        {!analysisResult && (
          <>
             <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">1. Evidence Photo</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <div className="space-y-1 text-center">
                  {previewUrl ? (
                    <img src={previewUrl} alt="Preview" className="mx-auto h-64 object-cover rounded-md" />
                  ) : (
                    <div className="flex flex-col items-center">
                       <Camera className="mx-auto h-12 w-12 text-gray-400" />
                       <div className="flex text-sm text-gray-600">
                        <span className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500">
                          Upload a file
                        </span>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  )}
                  <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">2. Description</label>
                <textarea
                  rows={3}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border"
                  placeholder="Describe the issue (e.g., Deep pothole on the left lane...)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">3. Location (Optional)</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2 border"
                    placeholder="Enter street address or landmark"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                  <button 
                    onClick={() => {
                        if (navigator.geolocation) {
                            navigator.geolocation.getCurrentPosition((pos) => {
                                setLocation(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
                            });
                        }
                    }}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    Auto-detect
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleAnalysis}
                disabled={!imageFile || !description || isAnalyzing}
                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white 
                  ${(!imageFile || !description) ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}
                  transition-all duration-200`}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                    Analyzing with Gemini AI...
                  </>
                ) : (
                  'Analyze & Verify Report'
                )}
              </button>
            </div>
          </>
        )}

        {/* Step 2: Analysis Result */}
        {analysisResult && (
          <div className="animate-fade-in space-y-6">
            <div className={`p-4 rounded-lg border ${analysisResult.isValid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
              <div className="flex items-center mb-2">
                {analysisResult.isValid ? (
                    <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
                ) : (
                    <AlertOctagon className="h-6 w-6 text-red-600 mr-2" />
                )}
                <h3 className={`text-lg font-bold ${analysisResult.isValid ? 'text-green-800' : 'text-red-800'}`}>
                  {analysisResult.isValid ? 'Issue Verified' : 'Issue Rejected'}
                </h3>
              </div>
              <p className={`text-sm ${analysisResult.isValid ? 'text-green-700' : 'text-red-700'}`}>
                {analysisResult.summary}
              </p>
            </div>

            {analysisResult.isValid && (
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <span className="block text-xs text-gray-500 uppercase tracking-wide">Category</span>
                  <span className="font-semibold text-gray-900">{analysisResult.category}</span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <span className="block text-xs text-gray-500 uppercase tracking-wide">Severity</span>
                  <div className="flex items-center">
                    <span className={`font-bold text-lg mr-2 ${analysisResult.severity > 7 ? 'text-red-600' : 'text-orange-500'}`}>
                        {analysisResult.severity}/10
                    </span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full">
                        <div 
                            className={`h-2 rounded-full ${analysisResult.severity > 7 ? 'bg-red-500' : 'bg-orange-400'}`}
                            style={{ width: `${analysisResult.severity * 10}%` }}
                        />
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <span className="block text-xs text-gray-500 uppercase tracking-wide">Department</span>
                  <span className="font-semibold text-gray-900">{analysisResult.department}</span>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <span className="block text-xs text-blue-500 uppercase tracking-wide">Impact Points</span>
                  <span className="font-bold text-blue-700 text-lg">+{analysisResult.estimatedPoints} pts</span>
                </div>
              </div>
            )}

            <div className="flex space-x-4 pt-4">
              <button
                onClick={() => setAnalysisResult(null)}
                className="flex-1 py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                Back / Edit
              </button>
              {analysisResult.isValid && (
                <button
                    onClick={handleFinalSubmit}
                    className="flex-1 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                >
                    Submit Report
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportForm;
