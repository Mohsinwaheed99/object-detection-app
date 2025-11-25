import React, { useEffect, useState } from 'react';
import { disposeModel, getModel } from '../utils/loadModels';
import { ModelContext } from './ModelContext';

export const ModelProvider = ({ children }) => {
  const [net, setNet] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [shouldLoadModel, setShouldLoadModel] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadModel = async () => {
      if (!shouldLoadModel) return;
      
      try {
        setLoading(true);
        setError(null);
        
        const liveNet = await getModel();
        
        if (isMounted) {
          setNet(liveNet);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
          console.error('Model loading failed:', err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadModel();

    return () => {
      isMounted = false;
      if (loading) {
        disposeModel();
      }
    };
  }, [shouldLoadModel]);

  const value = {
    net,
    loading,
    error,
    setShouldLoadModel,
    isModelReady: !!net && !loading
  };

  return (
    <ModelContext.Provider value={value}>
      {children}
    </ModelContext.Provider>
  );
};