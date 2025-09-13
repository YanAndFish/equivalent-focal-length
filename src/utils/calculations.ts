import type { CameraFormat, CalculationResult, CalculationMode } from '../types/camera';

// 计算视角 (度)
export const calculateAngle = (dimension: number, focalLength: number): number => {
  return (360 / Math.PI) * Math.atan(dimension / (2 * focalLength));
};

// 根据不同模式计算比例因子
export const calculateRatio = (
  sourceFormat: CameraFormat,
  targetFormat: CameraFormat,
  mode: CalculationMode['key']
): number => {
  switch (mode) {
    case 'width':
      return targetFormat.width / sourceFormat.width;
    case 'height':
      return targetFormat.height / sourceFormat.height;
    case 'diagonal':
    default:
      return targetFormat.diagonal / sourceFormat.diagonal;
  }
};

// 主要计算函数
export const calculateEquivalent = (
  sourceFormat: CameraFormat,
  targetFormat: CameraFormat,
  focalLength: number,
  aperture: number,
  mode: CalculationMode['key'] = 'diagonal'
): CalculationResult => {
  const ratio = calculateRatio(sourceFormat, targetFormat, mode);
  
  const equivalentFocalLength = focalLength * ratio;
  const equivalentAperture = aperture * ratio;
  
  // 计算目标格式的视角
  const diagonalAngle = calculateAngle(targetFormat.diagonal, equivalentFocalLength);
  const horizontalAngle = calculateAngle(targetFormat.width, equivalentFocalLength);
  const verticalAngle = calculateAngle(targetFormat.height, equivalentFocalLength);
  
  return {
    equivalentFocalLength,
    equivalentAperture,
    diagonalAngle,
    horizontalAngle,
    verticalAngle,
  };
};

// 格式化数值显示
export const formatNumber = (num: number, decimals: number = 1): string => {
  return Number(num).toFixed(decimals);
};