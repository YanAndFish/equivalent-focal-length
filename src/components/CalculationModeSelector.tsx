import type { CalculationMode } from '../types/camera';

interface CalculationModeSelectorProps {
  modes: CalculationMode[];
  selectedMode: CalculationMode['key'];
  onModeChange: (mode: CalculationMode['key']) => void;
}

export const CalculationModeSelector: React.FC<CalculationModeSelectorProps> = ({
  modes,
  selectedMode,
  onModeChange
}) => {
  return (
    <div className="calculation-mode">
      <label className="mode-label">计算模式</label>
      <select
        value={selectedMode}
        onChange={(e) => onModeChange(e.target.value as CalculationMode['key'])}
        className="mode-select"
      >
        {modes.map((mode) => (
          <option key={mode.key} value={mode.key}>
            {mode.label}
          </option>
        ))}
      </select>
      <div className="mode-description">
        {selectedMode === 'diagonal' && '基于传感器对角线长度计算'}
        {selectedMode === 'width' && '基于传感器宽度计算'}
        {selectedMode === 'height' && '基于传感器高度计算'}
      </div>
    </div>
  );
};