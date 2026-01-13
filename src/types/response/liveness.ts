//* ========== LIVENESS RESPONSE ========== *//
export interface LivenessData {
  isReal: boolean;
  score: number;
  quality: any;
  headPose: any;
  imageGeometry: any;
}

export interface DeepFake {
  isReal: boolean;
  score: number;
}

export interface LivenessResponse {
  isPassed: boolean;
  liveness: LivenessData;
  deepfake: DeepFake;
  attributes: any;
}
