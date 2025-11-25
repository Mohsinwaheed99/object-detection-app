import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Camera, AlertCircle, Loader } from 'lucide-react';

const SelectCamera = ({ onCameraSelected, onNext }) => {
  const [cameras, setCameras] = useState([]);
  const [selectedCamera, setSelectedCamera] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [permissionGranted, setPermissionGranted] = useState(false);
  const videoRef = useRef(null);

  console.log('permissionGranted', permissionGranted);
  
  useEffect(() => {
    requestCameraPermission();
  }, []);

  const requestCameraPermission = async () => {
    try {
      setLoading(true);
      setError('');
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true 
      });

      stream.getTracks().forEach(track => track.stop());

      setPermissionGranted(true);
      
      await enumerateCameras();
    } catch (err) {
      setError('Camera permission denied. Please allow camera access to continue.');
      console.error('Permission error:', err);
    } finally {
      setLoading(false);
    }
  };

  const enumerateCameras = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter(device => device.kind === 'videoinput');
      
      if (videoDevices.length === 0) {
        setError('No camera devices found on your system.');
        return;
      }

      setCameras(videoDevices);
      
      try {
        const storedCamera = JSON.parse(localStorage.getItem('selectedCamera'));
        const cameraExists = videoDevices.some(cam => cam.deviceId === storedCamera?.deviceId);
        
        if (cameraExists) {
          setSelectedCamera(storedCamera.deviceId);
          startCameraPreview(storedCamera.deviceId);
        } else {
          setSelectedCamera(videoDevices[0].deviceId);
          startCameraPreview(videoDevices[0].deviceId);
        }
      } catch {
        setSelectedCamera(videoDevices[0].deviceId);
        startCameraPreview(videoDevices[0].deviceId);
      }
    } catch (err) {
      setError('Failed to enumerate camera devices.');
      console.error('Enumeration error:', err);
    }
  };

  const startCameraPreview = async (deviceId) => {
    try {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { deviceId: { exact: deviceId } }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Error starting camera preview:', err);
      setError('Failed to start camera preview.');
    }
  };

  const handleCameraChange = (e) => {
    const deviceId = e.target.value;
    setSelectedCamera(deviceId);
    
    const camera = cameras.find(cam => cam.deviceId === deviceId);
    if (camera) {
      try {
        localStorage.setItem('selectedCamera', JSON.stringify({
          deviceId: camera.deviceId,
          label: camera.label || 'Unknown Camera'
        }));
        startCameraPreview(deviceId);
      } catch (err) {
        console.error('Failed to store camera selection:', err);
      }
    }
  };

  const handleNext = () => {
    if (selectedCamera) {
      const camera = cameras.find(cam => cam.deviceId === selectedCamera);
      onCameraSelected({
        deviceId: selectedCamera,
        label: camera?.label || 'Unknown Camera'
      });
      onNext();
    }
  };

  const handleRetry = () => {
    requestCameraPermission();
  };

  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg">
              <Camera className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            Camera Setup
          </h1>
          <p className="text-slate-400 text-lg">
            Select your camera device to get started
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-3xl border border-slate-700/50 backdrop-blur-xl p-8 shadow-2xl mb-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="mb-4 p-3 bg-blue-500/20 rounded-full">
                <Loader className="w-8 h-8 text-blue-400 animate-spin" />
              </div>
              <p className="text-slate-300 font-medium text-lg">
                Requesting camera access...
              </p>
              <p className="text-slate-500 text-sm mt-2">
                Please check your browser permissions
              </p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="mb-4 p-3 bg-red-500/20 rounded-full">
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
              <p className="text-red-400 font-semibold text-lg text-center mb-2">
                {error}
              </p>
              <p className="text-slate-500 text-sm text-center mb-6 max-w-sm">
                Make sure you have a camera connected and have granted permission to this application.
              </p>
              <button
                onClick={handleRetry}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
                <p className="text-green-400 font-medium">
                  Camera access granted
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-slate-300 font-semibold text-sm mb-3">
                  Select Camera Device
                </label>
                <select
                  value={selectedCamera}
                  onChange={handleCameraChange}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600/50 rounded-xl text-white font-medium focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer hover:border-slate-500/75"
                >
                  {cameras.map((camera) => (
                    <option key={camera.deviceId} value={camera.deviceId}>
                      {camera.label || `Camera ${cameras.indexOf(camera) + 1}`}
                    </option>
                  ))}
                </select>
              </div>

              {selectedCamera && (
                <div className="space-y-3">
                  <label className="block text-slate-300 font-semibold text-sm">
                    Live Preview
                  </label>
                  <div className="bg-black rounded-2xl overflow-hidden border border-slate-600/50 shadow-lg">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full aspect-video object-cover"
                    />
                  </div>
                </div>
              )}

              {selectedCamera && (
                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                  <p className="text-slate-300 text-sm">
                    <span className="text-blue-400 font-semibold">Selected Device:</span>
                    <span className="text-slate-200 ml-2">
                      {cameras.find(c => c.deviceId === selectedCamera)?.label || 'Unknown Camera'}
                    </span>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {!loading && !error && (
          <div className="flex gap-3">
            <button
              onClick={handleNext}
              disabled={!selectedCamera || loading}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 flex items-center justify-center gap-2"
            >
              Continue
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectCamera;