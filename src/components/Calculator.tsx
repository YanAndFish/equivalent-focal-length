import { useState, useEffect } from 'react';
import type { CameraFormat, CalculationResult, CalculationMode } from '../types/camera';
import { calculateEquivalent } from '../utils/calculations';
import { CameraFormatSelector } from './CameraFormatSelector';
import { CalculationModeSelector } from './CalculationModeSelector';
import { InputControls } from './InputControls';
import { ResultDisplay } from './ResultDisplay';
import { VisualComparison } from './VisualComparison';
import { QuickPresets } from './QuickPresets';

interface CalculatorProps {
  formats: CameraFormat[];
  calculationModes: CalculationMode[];
}

export const Calculator: React.FC<CalculatorProps> = ({ formats, calculationModes }) => {
  const [sourceFormat, setSourceFormat] = useState<CameraFormat>(formats[0]);
  const [targetFormat, setTargetFormat] = useState<CameraFormat>(formats[0]);
  const [focalLength, setFocalLength] = useState<number>(50);
  const [aperture, setAperture] = useState<number>(2.8);
  const [calculationMode, setCalculationMode] = useState<CalculationMode['key']>('diagonal');
  const [result, setResult] = useState<CalculationResult | null>(null);

  useEffect(() => {
    const newResult = calculateEquivalent(
      sourceFormat,
      targetFormat,
      focalLength,
      aperture,
      calculationMode
    );
    setResult(newResult);
  }, [sourceFormat, targetFormat, focalLength, aperture, calculationMode]);

  const handlePresetSelect = (preset: { sourceFormat: string; targetFormat: string; focalLength: number }) => {
    const sourceFormat = formats.find(f => f.name === preset.sourceFormat);
    const targetFormat = formats.find(f => f.name === preset.targetFormat);
    
    if (sourceFormat && targetFormat) {
      setSourceFormat(sourceFormat);
      setTargetFormat(targetFormat);
      setFocalLength(preset.focalLength);
    }
  };

  return (
    <div className="calculator">
      <div className="calculator-header">
        <h1 className="calculator-title">等效焦距计算器</h1>
        <div className="header-controls">
          <CalculationModeSelector
            modes={calculationModes}
            selectedMode={calculationMode}
            onModeChange={setCalculationMode}
          />
          <QuickPresets onPresetSelect={handlePresetSelect} />
        </div>
      </div>

      <div className="calculator-content">
        <div className="calculator-column source-column">
          <div className="column-header">
            <h2 className="column-title">源格式</h2>
          </div>
          
          <CameraFormatSelector
            formats={formats}
            selectedFormat={sourceFormat}
            onFormatChange={setSourceFormat}
            label="相机格式"
          />
          
          <InputControls
            focalLength={focalLength}
            aperture={aperture}
            onFocalLengthChange={setFocalLength}
            onApertureChange={setAperture}
            label="镜头参数"
          />
        </div>

        <div className="calculator-column target-column">
          <div className="column-header">
            <h2 className="column-title">目标格式</h2>
          </div>
          
          <CameraFormatSelector
            formats={formats}
            selectedFormat={targetFormat}
            onFormatChange={setTargetFormat}
            label="相机格式"
          />
          
          {result && (
            <ResultDisplay
              result={result}
              label="等效结果"
            />
          )}
        </div>
      </div>

      {result && (
        <VisualComparison
          sourceFormat={sourceFormat}
          targetFormat={targetFormat}
          sourceFocalLength={focalLength}
          targetFocalLength={result.equivalentFocalLength}
          calculationMode={calculationMode}
        />
      )}
    </div>
  );
};