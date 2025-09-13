import type { CameraFormat } from '../types/camera';

const calculateDiagonal = (width: number, height: number): number => {
  return Math.sqrt(width * width + height * height);
};

const createFormat = (name: string, width: number, height: number): CameraFormat => {
  const diagonal = calculateDiagonal(width, height);
  const fullFrameDiagonal = calculateDiagonal(36, 24);
  const cropFactor = fullFrameDiagonal / diagonal;
  
  return {
    name,
    width,
    height,
    diagonal,
    cropFactor
  };
};

export const CAMERA_FORMATS: CameraFormat[] = [
  // 35mm and derivatives
  createFormat('35mm 全画幅', 36, 24),
  createFormat('35mm 半画幅', 24, 17),
  createFormat('35mm 正方形', 24, 24),
  createFormat('35mm 全景', 36, 12),
  
  // APS formats
  createFormat('APS-H (Canon)', 28.7, 19.1),
  createFormat('APS-C (Canon)', 22.7, 15.1),
  createFormat('APS-C (Nikon/Sony)', 23.5, 15.7),
  createFormat('APS-C (Pentax)', 23.7, 15.6),
  createFormat('APS-C (Fuji)', 23.6, 15.8),
  
  // Micro Four Thirds
  createFormat('Micro 4/3', 17.3, 13),
  
  // Medium Format
  createFormat('中画幅 6×4.5', 56, 41.5),
  createFormat('中画幅 6×6', 56, 56),
  createFormat('中画幅 6×7', 69, 56),
  createFormat('中画幅 6×8', 76, 56),
  createFormat('中画幅 6×9', 82.6, 56),
  createFormat('Pentax 645D', 44, 33),
  createFormat('Fuji GFX', 43.8, 32.9),
  
  // Large Format
  createFormat('4×5 英寸', 120, 95),
  createFormat('5×7 英寸', 170, 121),
  createFormat('8×10 英寸', 245, 194),
  
  // Digital specific
  createFormat('1英寸 (Sony RX100)', 13.2, 8.8),
  createFormat('1/1.7英寸', 7.6, 5.7),
  createFormat('2/3英寸', 8.8, 6.6),
  createFormat('1/2.3英寸 (紧凑型)', 6.17, 4.55),
  createFormat('1/2.5英寸', 5.76, 4.29),
  createFormat('1/2.8英寸', 5.09, 3.84),
  
  // Modern digital cameras
  createFormat('Nikon Z9/D850 (全画幅)', 35.9, 23.9),
  createFormat('Canon R5/5D IV (全画幅)', 36, 24),
  createFormat('Sony A7R V (全画幅)', 35.7, 23.8),
  createFormat('Fuji X-T5 (APS-C)', 23.5, 15.7),
  createFormat('Olympus OM-1 (M43)', 17.4, 13),
  createFormat('Panasonic GH6 (M43)', 17.3, 13),
  
  // Action cameras
  createFormat('GoPro Hero 12', 6.17, 4.55),
  createFormat('DJI Action 4', 7.2, 5.4),
  
  // Phone cameras (现代手机)
  createFormat('iPhone 15 Pro 主摄', 9.8, 7.3),
  createFormat('iPhone 15 Pro 超广角', 5.6, 4.2),
  createFormat('Samsung S24 Ultra 主摄', 7.2, 5.4),
  createFormat('Pixel 8 Pro 主摄', 6.9, 5.2),
  createFormat('小米14 Ultra 主摄', 13.2, 8.8),
  
  // 老式胶片格式
  createFormat('110胶卷', 17, 13),
  createFormat('126胶卷', 28, 28),
  createFormat('127胶卷', 40, 40),
  
  // 特殊格式
  createFormat('Hasselblad X1D/X2D', 43.8, 32.9),
  createFormat('Phase One IQ4', 53.4, 40),
  createFormat('Leica S3', 45, 30),
];

export const CALCULATION_MODES = [
  { key: 'diagonal' as const, label: '对角线等效' },
  { key: 'width' as const, label: '水平等效' },
  { key: 'height' as const, label: '垂直等效' },
];