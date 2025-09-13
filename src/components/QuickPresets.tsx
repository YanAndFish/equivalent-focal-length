
interface Preset {
  name: string;
  sourceFormat: string;
  targetFormat: string;
  focalLength: number;
  description: string;
}

interface QuickPresetsProps {
  onPresetSelect: (preset: Preset) => void;
}

const COMMON_PRESETS: Preset[] = [
  {
    name: '全画幅 → APS-C',
    sourceFormat: '35mm 全画幅',
    targetFormat: 'APS-C (Canon)',
    focalLength: 50,
    description: '最常见的转换：全画幅到佳能APS-C'
  },
  {
    name: '全画幅 → M43',
    sourceFormat: '35mm 全画幅',
    targetFormat: 'Micro 4/3',
    focalLength: 85,
    description: '人像镜头：全画幅85mm在M43上的等效'
  },
  {
    name: 'APS-C → 全画幅',
    sourceFormat: 'APS-C (Canon)',
    targetFormat: '35mm 全画幅',
    focalLength: 35,
    description: '广角镜头：APS-C 35mm在全画幅的等效'
  },
  {
    name: '手机 → 全画幅',
    sourceFormat: 'iPhone 15 Pro 主摄',
    targetFormat: '35mm 全画幅',
    focalLength: 24,
    description: '手机摄影：iPhone主摄等效全画幅焦距'
  },
  {
    name: '中画幅 → 全画幅',
    sourceFormat: 'Fuji GFX',
    targetFormat: '35mm 全画幅',
    focalLength: 63,
    description: '中画幅标准镜头等效全画幅'
  },
  {
    name: '全画幅 → 大画幅',
    sourceFormat: '35mm 全画幅',
    targetFormat: '4×5 英寸',
    focalLength: 50,
    description: '标准镜头：35mm等效4×5大画幅'
  }
];

export const QuickPresets: React.FC<QuickPresetsProps> = ({ onPresetSelect }) => {
  const handlePresetClick = (preset: Preset) => {
    onPresetSelect(preset);
  };

  return (
    <div className="quick-presets">
      <h3 className="presets-title">常用转换</h3>
      <div className="presets-grid">
        {COMMON_PRESETS.map((preset, index) => (
          <button
            key={index}
            className="preset-button"
            onClick={() => handlePresetClick(preset)}
          >
            <div className="preset-header">
              <span className="preset-name">{preset.name}</span>
              <span className="preset-focal">{preset.focalLength}mm</span>
            </div>
            <div className="preset-description">
              {preset.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};