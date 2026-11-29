import * as THREE from 'three';
import { Question } from '../types/game';
import {
  createOptionDoorTexture,
  createTextTexture,
  createPlatformTexture,
  createHazardStripeTexture,
  createSecurityFacilityTexture,
  createLaserBarrierTexture,
  createConstructionSteelTexture,
  createDiamondPlateTexture,
  createConveyorBeltTexture,
  createLavaTexture,
  createCrackedObsidianTexture,
  createSurvivalTileTexture
} from './textures';
import { soundManager } from '../audio/soundManager';

export interface GroundCollider {
  box: THREE.Box3;
  mesh?: THREE.Mesh;
}

export interface TriggerZone {
  type: 'GATE' | 'FLOOR' | 'SWITCH' | 'CHECKPOINT' | 'FINISH';
  box: THREE.Box3;
  spCode: 'SP 4.4.1' | 'SP 4.4.2' | 'SP 4.4.3' | 'SP 4.4.4' | 'NONE';
  questionGlobalIndex: number; // 0..11 (-1 for checkpoints/finish)
  optionIndex: number; // 0 (A), 1 (B), 2 (C)
  label: string;
}

export interface RollingFireball {
  group: THREE.Group;
  initialPos: THREE.Vector3;
  speed: number;
  minX: number;
  maxX: number;
  direction: number; // 1 or -1
  radius: number;
  box: THREE.Box3;
  station: 'SP 4.4.2';
}

export interface RotatingLaserBar {
  mesh: THREE.Mesh;
  box: THREE.Box3;
}

export interface RotatingLaser {
  group: THREE.Group;
  centerPos: THREE.Vector3;
  speed: number;
  height: number;
  length: number;
  station: 'SP 4.4.3';
}

export interface FallingHazardBlock {
  mesh: THREE.Mesh;
  initialY: number;
  targetY: number;
  state: 'HANGING' | 'FALLING' | 'WAITING' | 'RISING';
  timer: number;
  speed: number;
  box: THREE.Box3;
  station: 'SP 4.4.4';
}

export interface TemporaryTile {
  mesh: THREE.Mesh;
  collider: GroundCollider;
  steppedOn: boolean;
  stepTimer: number;
  initialPos: THREE.Vector3;
  isFallen: boolean;
  fallSpeed: number;
  station: 'SP 4.4.1' | 'SP 4.4.4';
  originalColor?: number;
  maxTime?: number;
}

export interface MovingPlatformData {
  mesh: THREE.Mesh;
  initialY: number;
  initialX: number;
  initialZ?: number;
  minZ?: number;
  maxZ?: number;
  axis: 'x' | 'y' | 'z_forward';
  speed: number;
  amplitude: number;
  offset: number;
  collider: GroundCollider;
  trigger?: TriggerZone;
}
⋮⋮⋮⋮
