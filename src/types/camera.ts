export interface CameraFormat {
  name: string;
  width: number;  // mm
  height: number; // mm
  diagonal: number; // mm (calculated)
  cropFactor: number; // relative to full frame
}

export interface CalculationMode {
  key: 'diagonal' | 'width' | 'height';
  label: string;
}

export interface CalculationResult {
  equivalentFocalLength: number;
  equivalentAperture: number;
  diagonalAngle: number;
  horizontalAngle: number;
  verticalAngle: number;
}

export interface CalculatorState {
  sourceFormat: CameraFormat;
  targetFormat: CameraFormat;
  focalLength: number;
  aperture: number;
  calculationMode: CalculationMode['key'];
}