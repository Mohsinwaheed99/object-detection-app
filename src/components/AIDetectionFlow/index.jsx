import React, { useState } from 'react';
import ClassSelectionComponent from '../ClassSelectionComponent';
import AIWebCam from '../AIWebCam';
import { Edit3, RotateCcw, X, Sparkles, Target, Zap } from 'lucide-react';
import SelectCamera from '../SelectCamera';
import ImageObjectDetection from '../ImageObjectDetection';

const AIDetectionFlow = () => {
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [flowStep, setFlowStep] = useState('camera');

  const handleClassesSelected = (classes) => {
    setSelectedClasses(classes);
  };

  const handleNext = (type) => {
    setFlowStep(type);
  };

  const handleBackToSelection = () => {
    setFlowStep('selection');
  };

  const handleReset = () => {
    setSelectedClasses([]);
    setFlowStep('selection');
  };

  const removeClass = (classToRemove) => {
    setSelectedClasses(prev => prev.filter(cls => cls !== classToRemove));
  };

  const classColors = [
    'from-purple-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
    'from-yellow-500 to-amber-500',
    'from-indigo-500 to-purple-500',
    'from-teal-500 to-blue-500',
    'from-rose-500 to-pink-500',
  ];

  const getClassColor = (index) => {
    return classColors[index % classColors.length];
  };

  const handleCamerSelected = ({deviceId,label}) => {
    console.log('deviceId',deviceId,'label',label)
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {
        flowStep === 'detection' && selectedClasses.length > 0 && (
        <div className="sticky top-0 z-50 bg-gradient-to-r from-blue-900/80 to-blue-800/80 backdrop-blur-md border-b border-blue-700/50 px-6 py-4 shadow-2xl">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Target className="w-6 h-6 text-blue-300" />
                </div>
                <div>
                  <p className="text-slate-300 text-sm font-medium flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Active Detection Mode
                  </p>
                  <p className="text-white font-bold text-xl bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">
                    AI Vision Engaged
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleBackToSelection}
                  className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all font-semibold hover:shadow-lg backdrop-blur-sm border border-white/20 hover:border-white/30"
                >
                  <Edit3 className="w-4 h-4" />
                  Modify Classes
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 rounded-xl transition-all font-semibold border border-red-500/30 hover:border-red-400/50 hover:shadow-lg"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset All
                </button>
              </div>
            </div>

            <div className="mb-3">
              <p className="text-slate-400 text-sm font-medium mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                Tracking {selectedClasses.length} object{selectedClasses.length !== 1 ? 's' : ''}:
              </p>
              
              <div className="flex flex-nowrap gap-3 overflow-x-auto overflow-y-hidden pb-3 items-center">
                {selectedClasses.map((className, index) => (
                  <div
                    key={className}
                    className={`group relative bg-gradient-to-r ${getClassColor(index)} rounded-2xl p-0.5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
                  >
                    <div className="bg-slate-900/95 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3 group-hover:bg-slate-900/90 transition-colors">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getClassColor(index)} shadow-lg animate-pulse`} />
                      <span className="text-white font-semibold text-sm tracking-wide whitespace-nowrap">
                        {className}
                      </span>
                      <button
                        onClick={() => removeClass(className)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 hover:bg-white/10 rounded-lg"
                      >
                        <X className="w-3 h-3 text-slate-300 hover:text-white" />
                      </button>
                    </div>
                    
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-blue-700/30">
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-ping" />
                  <span className="text-green-400 font-medium">AI Active</span>
                </div>
                <div className="text-slate-400">
                  Real-time detection enabled
                </div>
              </div>
              <div className="text-slate-400 text-xs">
                Last updated: Just now
              </div>
            </div>
          </div>
        </div>
      )}

      <div>
        {flowStep === 'camera' && (
          <SelectCamera
            onCameraSelected={handleCamerSelected}
            onNext={()=>handleNext('selection')}
          />
        )}

        {flowStep === 'selection' && (
          <ClassSelectionComponent
            onClassesSelected={handleClassesSelected}
            onNext={()=>handleNext('detection')}
          />
        )}

        {flowStep === 'detection' && (
          <AIWebCam customClasses={selectedClasses} />
        )}
      </div>
    </div>
  );
};

export default AIDetectionFlow;