interface InputControlsProps {
  focalLength: number;
  aperture: number;
  onFocalLengthChange: (value: number) => void;
  onApertureChange: (value: number) => void;
  label: string;
}

export const InputControls: React.FC<InputControlsProps> = ({
  focalLength,
  aperture,
  onFocalLengthChange,
  onApertureChange,
  label
}) => {
  return (
    <div className="input-controls">
      <h3 className="controls-title">{label}</h3>
      
      <div className="input-group">
        <label className="input-label">焦距 (mm)</label>
        <input
          type="number"
          value={focalLength}
          onChange={(e) => onFocalLengthChange(Number(e.target.value))}
          className="input-field focal-length-input"
          min="1"
          max="2000"
          step="0.1"
        />
      </div>
      
      <div className="input-group">
        <label className="input-label">光圈值</label>
        <input
          type="number"
          value={aperture}
          onChange={(e) => onApertureChange(Number(e.target.value))}
          className="input-field aperture-input"
          min="0.5"
          max="64"
          step="0.1"
        />
      </div>
    </div>
  );
};