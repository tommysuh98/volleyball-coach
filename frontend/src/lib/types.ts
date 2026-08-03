export interface Keypoint {
  x: number
  y: number
  z: number
  visibility?: number
}

export interface PoseFrame {
  timestampMs: number
  landmarks: Keypoint[]
}

export type PoseSequence = PoseFrame[]
