import type { CameraFormat } from '../types/camera';

interface CameraFormatSelectorProps {
  formats: CameraFormat[];
  selectedFormat: CameraFormat;
  onFormatChange: (format: CameraFormat) => void;
  label: string;
}

export const CameraFormatSelector: React.FC<CameraFormatSelectorProps> = ({
  formats,
  selectedFormat,
  onFormatChange,
  label
}) => {
  return (
    <div className="format-selector">
      <label className="format-label">{label}</label>
      <select
        value={selectedFormat.name}
        onChange={(e) => {
          const format = formats.find(f => f.name === e.target.value);
          if (format) onFormatChange(format);
        }}
        className="format-select"
      >
        {formats.map((format) => (
          <option key={format.name} value={format.name}>
            {format.name}
          </option>
        ))}
      </select>
      
      <div className="format-details">
        <div className="format-dimension">
          <span>尺寸: {selectedFormat.width} × {selectedFormat.height} mm</span>
        </div>
        <div className="format-diagonal">
          <span>对角线: {selectedFormat.diagonal.toFixed(1)} mm</span>
        </div>
        <div className="crop-factor">
          <span>裁切系数: {selectedFormat.cropFactor.toFixed(2)}×</span>
        </div>
      </div>
    </div>
  );
};