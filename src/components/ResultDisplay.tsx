import type { CalculationResult } from '../types/camera';
import { formatNumber } from '../utils/calculations';

interface ResultDisplayProps {
  result: CalculationResult;
  label: string;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, label }) => {
  return (
    <div className="result-display">
      <h3 className="result-title">{label}</h3>
      
      <div className="result-group">
        <div className="result-item primary">
          <span className="result-label">等效焦距</span>
          <span className="result-value">{formatNumber(result.equivalentFocalLength, 1)} mm</span>
        </div>
        
        <div className="result-item primary">
          <span className="result-label">等效光圈</span>
          <span className="result-value">f/{formatNumber(result.equivalentAperture, 1)}</span>
        </div>
      </div>
      
      <div className="angle-results">
        <h4 className="angle-title">视角</h4>
        <div className="angle-group">
          <div className="angle-item">
            <span className="angle-label">对角线</span>
            <span className="angle-value">{formatNumber(result.diagonalAngle, 1)}°</span>
          </div>
          <div className="angle-item">
            <span className="angle-label">水平</span>
            <span className="angle-value">{formatNumber(result.horizontalAngle, 1)}°</span>
          </div>
          <div className="angle-item">
            <span className="angle-label">垂直</span>
            <span className="angle-value">{formatNumber(result.verticalAngle, 1)}°</span>
          </div>
        </div>
      </div>
    </div>
  );
};