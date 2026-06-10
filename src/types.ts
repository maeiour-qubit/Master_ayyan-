/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MatrixDomain = 'Matter' | 'Energy' | 'Info' | 'Order' | 'User';

export interface MatrixRole {
  id: string;
  index: number; // 1 to 30
  domain: MatrixDomain;
  prefix: string; // Mar, Mer, Mir, Mor, Mur or Ram, Rem, Rim, Rom, Rum or War, Wer, Wir, Wor, Wur
  name: string;
  focus: string;
  description: string;
  // Specific properties for Wave Resonance WAEIOUR mode
  powerConsumption: string; // e.g. "1.2 kW/s"
  carbonFootprint: string; // e.g. "0.02g CO2/tx"
  socialVibration: string;  // e.g. "High empathy dispersion"
  // Specific properties for Root Origin RAEIOUW mode
  ontologicalImpulse: string; // The baseline creative 'why'
  foundationalWhy: string;
  originalImpulse: string;
}

export type MatrixType = 'M' | 'R' | 'W';

export interface SystemStatusState {
  excitationHz: number;
  symmetricBalance: number; // 0 to 1 (0.5 is balanced)
  groundingDb: number;
  selectedDomain: MatrixDomain | 'ALL';
  currentActiveIndex: number; // 1 to 30 selected
  lockFortified: boolean;
  bellRingsCount: number;
  viewMode: 'WAEIOUR' | 'RAEIOUW'; // Wave Resonance vs Root Origin
}
