import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';

let modelInstance = null;
let loadingPromise = null;

export const getModel = async () => {
	if (modelInstance) {
		return modelInstance;
	}

	if (loadingPromise) {
		return loadingPromise;
	}

	try {
		await tf.setBackend('webgl');
		await tf.ready();
    
		loadingPromise = cocoSsd.load({ base: 'lite_mobilenet_v2' });
		modelInstance = await loadingPromise;

		return modelInstance;
	} catch (error) {
		console.error('Error loading model:', error);
		loadingPromise = null;
		return null;
	}
};

export const disposeModel = () => {
	if (modelInstance) {
		modelInstance = null;
		loadingPromise = null;
		tf.disposeVariables();
	}
};