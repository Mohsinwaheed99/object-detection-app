import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import Webcam from 'react-webcam';
import * as tf from '@tensorflow/tfjs';
import EventBus from 'eventing-bus';
import { useModel } from '../../hooks/useModels';

const AIWebCam = ({ customClasses }) => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [aiEvents, setaiEvents] = useState([]);
  const [showEvents, setShowEvents] = useState(false);
  const aiEventsRef = useRef([]);
  
  const { net, setShouldLoadModel } = useModel();
    
  const PREDICTION = customClasses;

  const features = useMemo(() => {
    return {
      multiplePeople: true,
      personMissing: true,
      objectDetection: true,
      cameraView: true
    };
  }, []);

  useEffect(() => {
    aiEventsRef.current = aiEvents;
  }, [aiEvents]);

  useEffect(() => {
    setShouldLoadModel(true);
  }, [setShouldLoadModel, net]);

  const registerAIEvent = (event) => {
    setaiEvents(event);
  };

  const getTimeInSeconds = (options = {}) => {
    return options.isUTC ? Date.now() : Math.floor(Date.now() / 1000);
  };

  const handleVideoResize = useCallback((predictions, context) => {
    predictions.forEach((prediction) => {
      if (PREDICTION.includes(prediction.class) || prediction.class === 'person') {
        const [x, y, width, height] = prediction.bbox;
        context.beginPath();
        context.rect(x, y, width, height);
        context.lineWidth = 2;
        context.strokeStyle = 'red';
        context.fillStyle = 'red';
        context.stroke();
        context.font = '16px Arial';
        context.fillText(`${prediction.class}`, x, y > 10 ? y - 5 : 10);
      }
    });
  }, [PREDICTION]);

  useEffect(() => {
    if (!net || !webcamRef.current) return;

    let quizStartTime = 0;
    let seconds = quizStartTime ? parseInt((getTimeInSeconds({ isUTC: true }) - quizStartTime) / 1000) : 0;

    const intervalId = setInterval(async () => {
      try {
        seconds++;
        
        const videoElement = webcamRef.current.video;
        if (!videoElement || videoElement.readyState !== 4) return;

        const image = tf.browser.fromPixels(videoElement);
        const predictions = await net.detect(image);
        tf.enableProdMode();
        
        if (canvasRef.current) {
          const canvas = canvasRef.current;
          const context = canvas.getContext('2d');
          
          if (canvas.width !== videoElement.videoWidth || canvas.height !== videoElement.videoHeight) {
            canvas.width = videoElement.videoWidth;
            canvas.height = videoElement.videoHeight;
          }
          
          context.clearRect(0, 0, canvas.width, canvas.height);
          handleVideoResize(predictions, context);
        }

        let log = {};
        let person = null;
        let multiplePersonFound = false;
        
        for (const prediction of predictions) {
          if (prediction.class === 'person') {
            if (person && features.multiplePeople && !multiplePersonFound) {
              log['multiple_people'] = (log['multiple_people'] || 0) + 1;
              multiplePersonFound = true;
            } else if (!person) {
              person = prediction;
            }
          } else if (features.objectDetection && PREDICTION.includes(prediction.class.toLowerCase())) {
            log['object_detected'] = (log['object_detected'] || 0) + 1;
          }
        }

        if (!person && features.personMissing) {
          log['person_missing'] = (log['person_missing'] || 0) + 1;
        }
        
        const featuresToCheck = [];
        if (features.personMissing) featuresToCheck.push('person_missing');
        if (features.objectDetection) featuresToCheck.push('object_detected');  
        if (features.multiplePeople) featuresToCheck.push('multiple_people');

        const currentEvents = [...aiEventsRef.current];

        featuresToCheck.forEach(key => {
          const lastLogIndex = currentEvents.findIndex(lg => lg[key]);
          const lastLog = lastLogIndex > -1 ? currentEvents.splice(lastLogIndex, 1)[0] : undefined;
          
          if (log[key] && (!lastLog?.[key] || lastLog?.end_time)) {
            currentEvents.push({ start_time: seconds, time_span: 1, [key]: log[key] });
          } else if (log[key] && lastLog?.[key]) {
            const updatedLog = { ...lastLog, time_span: (Number(lastLog.time_span) || 0) + 1 };
            currentEvents.push(updatedLog);
            
            if (updatedLog.time_span === 10) {
              let message = '';
              if (key === 'person_missing') {
                message = 'no_person_detected_for_more_than_10_seconds';
              } else if (key === 'object_detected') {
                message = 'unauthorized_object_detected_for_more_than_10_seconds';
              } else if (key === 'multiple_people') {
                message = 'multiple_people_detected_for_more_than_10_seconds';
              }
              EventBus.publish('error', message);
            }
          } else if (!log[key] && lastLog?.[key]) {
            if (lastLog.time_span >= 2) {
              registerAIEvent({
                eventType: 'error', 
                notify: false, 
                eventName: key, 
                eventValue: key, 
                startTime: Number(lastLog.start_time) - 3, 
                endTime: Number(lastLog.start_time) - 3 + Number(lastLog.time_span) 
              });
            }
          }
        });

        image.dispose();
        setaiEvents(currentEvents);
      } catch (e) {
        console.error('Error in COCO-SSD detection:', e);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [net, features, PREDICTION, handleVideoResize]);

  const toggleEvents = () => {
    setShowEvents(!showEvents);
  };

  const getEventDisplayName = (eventName) => {
    const names = {
      'person_missing': 'Person Missing',
      'object_detected': 'Object Detected',
      'multiple_people': 'Multiple People'
    };
    return names[eventName] || eventName;
  };

  if (!features.cameraView) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="relative w-full max-w-2xl mb-4">
        <div className="relative bg-gray-800 rounded-lg overflow-hidden shadow-lg">
          <Webcam
            ref={webcamRef}
            className="w-full h-auto max-w-full"
            width={200}
            height={150}
          />
          <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-auto max-w-full"
            width={200}
            height={150}
          />
        </div>
        
        <button
          onClick={toggleEvents}
          className="absolute -bottom-4 -right-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-lg transition-colors duration-200 z-50 flex items-center space-x-2"
        >
          <span>{showEvents ? 'Hide' : 'Show'} Events</span>
          <span className={`transform transition-transform ${showEvents ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </button>
      </div>

      {showEvents && (
        <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg border border-gray-200 p-4 mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">AI Detection Events</h3>
          
          {aiEvents.length === 0 ? (
            <div className="text-center text-gray-500 py-4">
              No events detected yet
            </div>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {aiEvents.map((event, index) => (
                <div
                  key={index}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-3 hover:bg-gray-100 transition-colors duration-150"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800">
                        {getEventDisplayName(event.eventName || Object.keys(event).find(key => 
                          ['person_missing', 'object_detected', 'multiple_people'].includes(key)
                        ))}
                      </h4>
                      <div className="text-sm text-gray-600 mt-1">
                        <div>Duration: {event.time_span || 0} seconds</div>
                        {event.startTime && (
                          <div>Start: {event.startTime}s</div>
                        )}
                        {event.endTime && (
                          <div>End: {event.endTime}s</div>
                        )}
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      Alert
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIWebCam;