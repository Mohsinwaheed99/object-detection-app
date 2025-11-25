import React, { useState, useRef, useContext, useEffect } from 'react';
import { Upload, Target, Zap, Sparkles, RotateCcw, Download, Eye, EyeOff, Camera } from 'lucide-react';
import '@tensorflow/tfjs-backend-webgl';
import { ModelContext } from '../../context/ModelContext';

const ImageObjectDetection = () => {
  const [image, setImage] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [hoveredObject, setHoveredObject] = useState(null);
  const [showBoundingBoxes, setShowBoundingBoxes] = useState(true);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  
  const { net, loading: modelLoading, error: modelError, setShouldLoadModel, isModelReady } = useContext(ModelContext);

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

  useEffect(() => {
    setShouldLoadModel(true);
  }, [setShouldLoadModel]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          setImage(img);
          setPredictions([]);
          setHoveredObject(null);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const detectObjects = async () => {
    if (!net || !image) return;

    try {
      const detectedObjects = await net.detect(image);
      setPredictions(detectedObjects);
      if (showBoundingBoxes) {
        drawBoundingBoxes(detectedObjects);
      }
    } catch (error) {
      console.error('Error detecting objects:', error);
    }
  };

  const drawBoundingBoxes = (detections) => {
    if (!canvasRef.current || !image) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    canvas.width = image.width;
    canvas.height = image.height;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    detections.forEach((detection, index) => {
      const [x, y, width, height] = detection.bbox;
      const isHovered = hoveredObject === index;

      // Get color for this class
      const colorIndex = predictions.findIndex(pred => pred.class === detection.class) % classColors.length;
      const gradient = classColors[colorIndex];
      console.log('gradient',gradient);
      
      ctx.strokeStyle = isHovered ? '#ff6b6b' : '#4ecdc4';
      ctx.lineWidth = isHovered ? 4 : 2;
      ctx.strokeRect(x, y, width, height);

      ctx.fillStyle = isHovered ? '#ff6b6b' : '#4ecdc4';
      const text = `${detection.class} (${Math.round(detection.score * 100)}%)`;
      const textWidth = ctx.measureText(text).width;
      ctx.fillRect(x, y - 20, textWidth + 10, 20);

      ctx.fillStyle = '#ffffff';
      ctx.font = '14px Arial';
      ctx.fillText(text, x + 5, y - 5);
    });
  };

  const handleImageMouseMove = (event) => {
    if (!predictions.length || !imageRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const mouseX = (event.clientX - rect.left) * scaleX;
    const mouseY = (event.clientY - rect.top) * scaleY;

    const hoveredIndex = predictions.findIndex(prediction => {
      const [x, y, width, height] = prediction.bbox;
      return mouseX >= x && mouseX <= x + width && mouseY >= y && mouseY <= y + height;
    });

    setHoveredObject(hoveredIndex !== -1 ? hoveredIndex : null);
    
    if ((hoveredIndex !== -1 || hoveredObject !== null) && showBoundingBoxes) {
      drawBoundingBoxes(predictions);
    }
  };

  const handleImageMouseLeave = () => {
    setHoveredObject(null);
    if (showBoundingBoxes) {
      drawBoundingBoxes(predictions);
    }
  };

  const downloadResults = () => {
    const resultsText = predictions.map(pred => 
      `${pred.class}: ${Math.round(pred.score * 100)}% confidence`
    ).join('\n');
    
    const blob = new Blob([resultsText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'object-detection-results.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleBoundingBoxes = () => {
    setShowBoundingBoxes(!showBoundingBoxes);
    if (!showBoundingBoxes && predictions.length > 0) {
      drawBoundingBoxes(predictions);
    } else if (showBoundingBoxes) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  useEffect(() => {
    if (predictions.length > 0 && showBoundingBoxes) {
      drawBoundingBoxes(predictions);
    }
  }, [predictions, showBoundingBoxes]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 bg-slate-800/50 backdrop-blur-sm rounded-2xl px-6 py-4 border border-slate-700/50 mb-6">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
              <Camera className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">
                Image Object Detection
              </h1>
              <p className="text-slate-400 text-lg mt-1">
                Upload an image and detect objects using AI vision
              </p>
            </div>
          </div>
        </div>

        {/* Model Status */}
        {modelError && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 mb-8 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-500/20 rounded-xl">
                <Target className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-red-300 font-semibold text-lg">
                  Model Loading Error
                </h3>
                <p className="text-red-400 mt-1">
                  {modelError.message}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Upload Section */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-slate-700/50 shadow-2xl">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="flex-1">
              <label className="block mb-3">
                <span className="text-slate-300 font-semibold text-lg flex items-center gap-2 mb-2">
                  <Upload className="w-5 h-5 text-cyan-400" />
                  Upload Image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full text-slate-300 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-blue-500 file:to-cyan-500 file:text-white hover:file:from-blue-600 hover:file:to-cyan-600 transition-all cursor-pointer bg-slate-700/50 rounded-xl p-2 border border-slate-600/50"
                />
              </label>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <button
                onClick={detectObjects}
                disabled={!image || !isModelReady || modelLoading}
                className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-xl transition-all font-semibold shadow-lg hover:shadow-xl disabled:shadow-none disabled:cursor-not-allowed"
              >
                <Sparkles className="w-5 h-5" />
                {modelLoading ? 'Loading Model...' : 'Detect Objects'}
              </button>
              
              <button
                onClick={toggleBoundingBoxes}
                disabled={!image || predictions.length === 0}
                className="flex items-center gap-3 px-6 py-4 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 hover:text-white rounded-xl transition-all font-semibold border border-slate-600/50 hover:border-slate-500/50 backdrop-blur-sm"
              >
                {showBoundingBoxes ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                {showBoundingBoxes ? 'Hide Boxes' : 'Show Boxes'}
              </button>

              <button
                onClick={() => {
                  setImage(null);
                  setPredictions([]);
                  setHoveredObject(null);
                }}
                className="flex items-center gap-3 px-6 py-4 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 rounded-xl transition-all font-semibold border border-red-500/30 hover:border-red-400/50 backdrop-blur-sm"
              >
                <RotateCcw className="w-5 h-5" />
                Clear
              </button>
            </div>
          </div>

          {modelLoading && (
            <div className="mt-6 flex items-center justify-center gap-3 text-cyan-400 bg-cyan-500/10 rounded-xl p-4 border border-cyan-500/20">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-400"></div>
              <span className="font-semibold">Loading AI model... This may take a moment.</span>
            </div>
          )}

          {!modelLoading && !isModelReady && !modelError && (
            <div className="mt-6 text-center text-yellow-400 bg-yellow-500/10 rounded-xl p-4 border border-yellow-500/20">
              <span className="font-semibold">Model not loaded. Please wait...</span>
            </div>
          )}
        </div>

        {/* Results Section */}
        {image && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Image with Detection Overlay */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Detection Results
                </h3>
                {predictions.length > 0 && (
                  <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {predictions.length} objects found
                  </span>
                )}
              </div>
              
              <div 
                className="relative inline-block max-w-full rounded-xl overflow-hidden border-2 border-slate-600/50 bg-slate-900/50"
                onMouseMove={handleImageMouseMove}
                onMouseLeave={handleImageMouseLeave}
              >
                <img
                  ref={imageRef}
                  src={image.src}
                  alt="Uploaded for detection"
                  className="max-w-full h-auto block rounded-lg"
                />
                <canvas
                  ref={canvasRef}
                  className="absolute top-0 left-0 w-full h-full cursor-pointer"
                  style={{ pointerEvents: 'none' }}
                />
              </div>
            </div>

            {/* Detected Objects List */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Detected Objects
                  </h3>
                </div>
                
                {predictions.length > 0 && (
                  <button
                    onClick={downloadResults}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl transition-all font-semibold text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                )}
              </div>
              
              {predictions.length > 0 ? (
                <>
                  <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                    {predictions.map((prediction, index) => (
                      <div
                        key={index}
                        className={`group relative bg-gradient-to-r ${getClassColor(index)} rounded-2xl p-0.5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
                        onMouseEnter={() => setHoveredObject(index)}
                        onMouseLeave={() => setHoveredObject(null)}
                      >
                        <div className="bg-slate-900/95 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between group-hover:bg-slate-900/90 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${getClassColor(index)} shadow-lg animate-pulse`} />
                            <div>
                              <span className="text-white font-semibold text-lg capitalize block">
                                {prediction.class}
                              </span>
                              <span className="text-slate-400 text-sm">
                                Confidence: {Math.round(prediction.score * 100)}%
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-cyan-400 font-bold text-lg">
                              {Math.round(prediction.score * 100)}%
                            </div>
                            <div className="text-slate-500 text-xs">
                              score
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="mt-6 p-4 bg-slate-700/30 rounded-xl border border-slate-600/30">
                    <h4 className="font-semibold text-white mb-3 text-lg">Detection Summary</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center p-3 bg-slate-600/30 rounded-lg">
                        <div className="text-white font-bold text-xl">{predictions.length}</div>
                        <div className="text-slate-400">Total Objects</div>
                      </div>
                      <div className="text-center p-3 bg-slate-600/30 rounded-lg">
                        <div className="text-green-400 font-bold text-xl">
                          {predictions.filter(p => p.score >= 0.8).length}
                        </div>
                        <div className="text-slate-400">High Confidence</div>
                      </div>
                      <div className="text-center p-3 bg-slate-600/30 rounded-lg">
                        <div className="text-yellow-400 font-bold text-xl">
                          {predictions.filter(p => p.score >= 0.5).length}
                        </div>
                        <div className="text-slate-400">Medium+</div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="text-slate-400 text-lg">
                    No objects detected yet
                  </div>
                  <div className="text-slate-500 text-sm mt-2">
                    Upload an image and click "Detect Objects"
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Instructions */}
        {!image && (
          <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl p-8 mt-8 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              How to use:
            </h3>
            <ol className="list-decimal list-inside space-y-3 text-blue-200 text-lg">
              <li className="pb-2">Upload an image using the file input above</li>
              <li className="pb-2">Click "Detect Objects" to analyze the image with AI</li>
              <li className="pb-2">Hover over objects in the list to highlight them in the image</li>
              <li>Download the results for future reference</li>
            </ol>
            <div className="mt-6 p-4 bg-slate-700/30 rounded-xl border border-slate-600/30">
              <p className="text-cyan-300 font-semibold">
                Supported objects: 80+ different categories including people, vehicles, animals, and everyday items.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageObjectDetection;