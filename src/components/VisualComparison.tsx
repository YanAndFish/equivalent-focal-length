import { useState } from 'react';
import type { CameraFormat } from '../types/camera';
import { calculateRatio } from '../utils/calculations';

interface VisualComparisonProps {
  sourceFormat: CameraFormat;
  targetFormat: CameraFormat;
  sourceFocalLength: number;
  targetFocalLength: number;
  calculationMode: 'diagonal' | 'width' | 'height';
}

export const VisualComparison: React.FC<VisualComparisonProps> = ({
  sourceFormat,
  targetFormat,
  sourceFocalLength,
  targetFocalLength,
  calculationMode
}) => {
  const [selectedImage, setSelectedImage] = useState<'landscape' | 'portrait' | 'street'>('landscape');
  
  // 计算裁切比例
  const cropRatio = calculateRatio(sourceFormat, targetFormat, calculationMode);
  
  // 计算取景框的相对大小
  const getViewfinderSize = (format: CameraFormat, isSource: boolean) => {
    const aspectRatio = format.width / format.height;
    const baseSize = 300; // 基础尺寸
    
    if (isSource) {
      return {
        width: baseSize,
        height: baseSize / aspectRatio,
      };
    } else {
      // 目标格式的取景框大小基于裁切比例
      const scaleFactor = 1 / cropRatio;
      return {
        width: baseSize * scaleFactor,
        height: (baseSize / aspectRatio) * scaleFactor,
      };
    }
  };

  const sourceSize = getViewfinderSize(sourceFormat, true);
  const targetSize = getViewfinderSize(targetFormat, false);

  const sceneImages = {
    landscape: {
      name: '风景',
      description: '开阔的风景场景，展示不同焦距的取景范围差异',
      background: 'linear-gradient(180deg, #87CEEB 0%, #98FB98 50%, #8FBC8F 100%)'
    },
    portrait: {
      name: '人像',
      description: '人像拍摄场景，展示焦距对人物取景的影响',
      background: 'linear-gradient(45deg, #FFE4E1 0%, #F0E68C 100%)'
    },
    street: {
      name: '街景',
      description: '城市街景，展示焦距对建筑和街道的取景效果',
      background: 'linear-gradient(135deg, #696969 0%, #2F4F4F 100%)'
    }
  };

  return (
    <div className="visual-comparison">
      <div className="comparison-header">
        <h3 className="comparison-title">取景对比</h3>
        <div className="scene-selector">
          {Object.entries(sceneImages).map(([key, scene]) => (
            <button
              key={key}
              className={`scene-button ${selectedImage === key ? 'active' : ''}`}
              onClick={() => setSelectedImage(key as 'landscape' | 'portrait' | 'street')}
            >
              {scene.name}
            </button>
          ))}
        </div>
      </div>

      <div className="comparison-content">
        <div className="viewfinder-comparison">
          {/* 源格式取景框 */}
          <div className="viewfinder-container">
            <h4 className="viewfinder-title">
              {sourceFormat.name} ({sourceFocalLength}mm)
            </h4>
            <div className="viewfinder-scene">
              <div 
                className="scene-background"
                style={{ 
                  background: sceneImages[selectedImage].background,
                  width: sourceSize.width,
                  height: sourceSize.height,
                }}
              >
                <div className="scene-content">
                  {selectedImage === 'landscape' && (
                    <>
                      <div className="mountain"></div>
                      <div className="tree"></div>
                      <div className="sun"></div>
                    </>
                  )}
                  {selectedImage === 'portrait' && (
                    <div className="person-silhouette"></div>
                  )}
                  {selectedImage === 'street' && (
                    <>
                      <div className="building building-1"></div>
                      <div className="building building-2"></div>
                      <div className="road"></div>
                    </>
                  )}
                </div>
                <div className="viewfinder-overlay">
                  <div className="crop-lines">
                    <div className="crop-line horizontal"></div>
                    <div className="crop-line horizontal bottom"></div>
                    <div className="crop-line vertical"></div>
                    <div className="crop-line vertical right"></div>
                  </div>
                </div>
              </div>
              <div className="format-info">
                <span>取景范围: 100%</span>
              </div>
            </div>
          </div>

          {/* 目标格式取景框 */}
          <div className="viewfinder-container">
            <h4 className="viewfinder-title">
              {targetFormat.name} ({targetFocalLength.toFixed(1)}mm)
            </h4>
            <div className="viewfinder-scene">
              <div 
                className="scene-background"
                style={{ 
                  background: sceneImages[selectedImage].background,
                  width: targetSize.width,
                  height: targetSize.height,
                }}
              >
                <div className="scene-content">
                  {selectedImage === 'landscape' && (
                    <>
                      <div className="mountain"></div>
                      <div className="tree"></div>
                      <div className="sun"></div>
                    </>
                  )}
                  {selectedImage === 'portrait' && (
                    <div className="person-silhouette"></div>
                  )}
                  {selectedImage === 'street' && (
                    <>
                      <div className="building building-1"></div>
                      <div className="building building-2"></div>
                      <div className="road"></div>
                    </>
                  )}
                </div>
                <div className="viewfinder-overlay">
                  <div className="crop-lines">
                    <div className="crop-line horizontal"></div>
                    <div className="crop-line horizontal bottom"></div>
                    <div className="crop-line vertical"></div>
                    <div className="crop-line vertical right"></div>
                  </div>
                </div>
              </div>
              <div className="format-info">
                <span>取景范围: {(100 * (1 / cropRatio)).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="comparison-info">
          <div className="info-item">
            <span className="info-label">裁切系数:</span>
            <span className="info-value">{cropRatio.toFixed(2)}×</span>
          </div>
          <div className="info-item">
            <span className="info-label">取景差异:</span>
            <span className="info-value">
              {cropRatio > 1 ? '更窄的视野' : '更宽的视野'}
            </span>
          </div>
          <div className="scene-description">
            {sceneImages[selectedImage].description}
          </div>
        </div>
      </div>
    </div>
  );
};