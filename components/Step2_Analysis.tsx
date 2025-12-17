
import React, { useState } from 'react';
import { ArrowRight, AlertTriangle, Activity, ScanFace, ChevronRight, Eye, Camera, Monitor } from 'lucide-react';
import { PatientImages } from '../types';
import { DEMO_CASE_DATA } from '../demoData';

interface Props {
  onNext: () => void;
  images: PatientImages;
}

const Step2_Analysis: React.FC<Props> = ({ onNext, images }) => {
  const [activeTab, setActiveTab] = useState<'face' | 'oral' | 'panoramic'>('face');

  return (
    // Adjusted height to h-[calc(100vh-100px)]
    <div className="max-w-[1600px] mx-auto p-6 fade-in h-[calc(100vh-100px)] flex flex-col">
       {/* Header */}
      <div className="mb-6 flex items-center justify-between shrink-0">
         <div>
            <h1 className="text-2xl font-normal text-gray-800">影像智能分析</h1>
            <p className="text-gray-500 text-sm mt-1">
                基于 <span className="font-bold text-blue-600">口内照片、面部照片、全景片</span> 进行特征分析
            </p>
         </div>
         <button
            onClick={onNext}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
          >
            临床检查 <ArrowRight size={18} />
          </button>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col md:flex-row">
        {/* Sidebar Tabs - Linear Style, No Icons, Larger Text */}
        <div className="w-full md:w-64 bg-white border-r border-gray-200 flex flex-row md:flex-col shrink-0 py-6 gap-2">
          <TabButton 
            active={activeTab === 'face'} 
            onClick={() => setActiveTab('face')} 
            label="面部分析" 
          />
          <TabButton 
            active={activeTab === 'oral'} 
            onClick={() => setActiveTab('oral')} 
            label="口内分析" 
          />
          <TabButton 
            active={activeTab === 'panoramic'} 
            onClick={() => setActiveTab('panoramic')} 
            label="全景分析" 
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 p-0 overflow-hidden flex flex-col h-full bg-gray-50 relative">
            <div className="flex flex-col xl:flex-row h-full">
                
                {/* Image Viewer Area */}
                <div className="flex-1 relative flex items-center justify-center bg-gray-900 overflow-hidden p-4 group">
                    {/* Background Grid Pattern */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px'}}></div>
                    
                    {/* Images */}
                    <img 
                        src={images[activeTab] || (DEMO_CASE_DATA as any)[activeTab]} 
                        alt="Analysis Evidence" 
                        className="max-w-full max-h-full object-contain shadow-2xl transition-transform duration-700 hover:scale-105" 
                    />
                </div>

                {/* Analysis Data Panel */}
                <div className="w-full xl:w-[450px] bg-white border-l border-gray-200 shrink-0 flex flex-col h-full overflow-y-auto custom-scrollbar">
                   <div className="p-6 space-y-10">
                       {activeTab === 'face' && <FaceAnalysisContent />}
                       {activeTab === 'oral' && <OralAnalysisContent />}
                       {activeTab === 'panoramic' && <PanoramicAnalysisContent />}
                   </div>
                </div>

            </div>
        </div>
      </div>
    </div>
  );
};

// --- Helper Components ---

// Updated: Chip style, no button interaction hint
const EvidenceBadge = ({ type }: { type: string }) => (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] text-gray-500 border border-gray-200 ml-2 bg-white whitespace-nowrap select-none">
        {type === 'face' && <><ScanFace size={10} className="text-gray-400" /> 面像</>}
        {type === 'oral' && <><Camera size={10} className="text-gray-400" /> 口内</>}
        {type === 'xray' && <><Monitor size={10} className="text-gray-400" /> 全景</>}
    </span>
);

const FaceAnalysisContent = () => (
    <div className="space-y-6 fade-in">
        <div className="pb-4 border-b border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                面部分析 (Facial Analysis)
            </h3>
        </div>
        
        <div className="space-y-6">
            <AnalysisItem label="面部对称性 (Symmetry)" value="基本对称" source="face" />
            <AnalysisItem label="下颌偏斜 (Deviation)" value="无明显偏斜" source="face" />
            <AnalysisItem label="微笑露龈 (Gummy Smile)" value="0 mm (正常)" source="face" />
            
            {/* Warning Item 1 - Integrated Icon */}
            <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-red-900 font-medium text-base">面下1/3高度 (Lower 1/3)</span>
                    <span className="flex items-center gap-1 text-[10px] text-red-600/70">
                        <ScanFace size={10} /> 面像
                    </span>
                </div>
                <div className="flex items-center gap-2 text-red-700 font-bold text-base mt-1">
                    显著降低 (Low VDO) <AlertTriangle size={16} />
                </div>
                <p className="text-[10px] text-red-500 mt-2">
                    * 鼻底-颏底距离 / 面中1/3 &lt; 0.8
                </p>
            </div>
            
            {/* Warning Item 2 */}
            <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-red-900 font-medium text-base">口角状态 (Commissure)</span>
                     <span className="flex items-center gap-1 text-[10px] text-red-600/70">
                        <ScanFace size={10} /> 面像
                    </span>
                </div>
                <div className="flex items-center gap-2 text-red-700 font-bold text-base mt-1">
                    下垂 (Cheilitis Risk) <AlertTriangle size={16} />
                </div>
            </div>
        </div>

        <div className="bg-orange-50 border border-orange-100 rounded-xl p-6 flex gap-3 mt-4">
            <Activity className="text-orange-600 flex-shrink-0 mt-1" size={24} />
            <div>
            <p className="text-orange-900 text-sm leading-relaxed font-medium">
                <strong>正面像</strong>显示面下1/3过短，且<strong>口角下垂</strong>。
                <br/>结论：高度提示<strong className="underline decoration-orange-300">垂直距离 (VDO) 丧失</strong>，建议后续重点检查关节代偿。
            </p>
            </div>
        </div>
    </div>
);

const OralAnalysisContent = () => (
    <div className="space-y-6 fade-in">
        <div className="pb-4 border-b border-gray-100">
             <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                口内分析 (Intraoral Analysis)
            </h3>
        </div>

        <div className="space-y-6">
            <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-red-900 font-bold text-base">缺失牙位识别 (Missing Teeth)</span>
                    <AlertTriangle size={18} className="text-red-500" />
                </div>
                <div className="text-2xl font-mono font-bold text-red-700 tracking-wider mt-2">37, 47</div>
                <div className="text-red-600/60 text-[10px] mt-2 flex items-center gap-1">
                    <Camera size={10} /> 来源: 下颌咬合面照
                </div>
            </div>

            <div className="space-y-6">
                <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">牙体缺损 (Tooth Defects)</h4>
                    <div className="space-y-4">
                        <div className="pl-4 border-l-2 border-red-500 py-1">
                            <span className="flex items-center justify-between text-gray-900 text-base font-medium">
                                III级重度磨耗 <EvidenceBadge type="oral"/>
                            </span>
                            <span className="block text-gray-500 text-xs mt-1">牙本质广泛暴露 (>1/3 牙冠高度)</span>
                            <span className="block text-red-600 font-mono text-sm mt-1">范围: 17-27, 33-45</span>
                        </div>
                        <div className="pl-4 border-l-2 border-red-500 py-1">
                            <span className="flex items-center justify-between text-gray-900 text-base font-medium">
                                残冠 / 根充物暴露 <EvidenceBadge type="oral"/>
                            </span>
                            <span className="block text-red-600 font-mono text-sm mt-1">位点: 36, 46, 34</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const PanoramicAnalysisContent = () => (
    <div className="space-y-6 fade-in">
        <div className="pb-4 border-b border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                全景分析 (Panoramic Analysis)
            </h3>
        </div>
        
        <div className="space-y-6">
            <div>
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">根尖病变 (Periapical)</h4>
                <ul className="space-y-4">
                    <li className="bg-red-50 p-4 rounded-lg border border-red-100">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-bold text-red-800 text-base">34号牙</span>
                            <span className="flex items-center gap-1 text-[10px] text-red-600/70"><Monitor size={10} /> 全景</span>
                        </div>
                        <p className="text-red-700 text-sm">根尖区可见边界不清的低密度影 (提示慢性炎症)</p>
                    </li>
                    <li className="bg-red-50 p-4 rounded-lg border border-red-100">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-bold text-red-800 text-base">46号牙</span>
                            <span className="flex items-center gap-1 text-[10px] text-red-600/70"><Monitor size={10} /> 全景</span>
                        </div>
                        <p className="text-red-700 text-sm">根充物影像不佳，远中根周膜间隙增宽</p>
                    </li>
                </ul>
            </div>

            <div>
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">既往治疗 (History)</h4>
                 <div className="pl-4 border-l-2 border-blue-300 py-1">
                    <span className="flex items-center justify-between text-gray-900 text-base font-medium">
                        完善的根管治疗 <EvidenceBadge type="xray"/>
                    </span>
                    <span className="block text-blue-600 font-mono text-sm mt-1">14, 15, 16, 36</span>
                </div>
            </div>
        </div>
    </div>
);

const AnalysisItem = ({ label, value, isWarning = false, source }: { label: string, value: string, isWarning?: boolean, source: string }) => (
  <div className={`flex justify-between items-center py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 px-3 rounded transition-colors`}>
    <div className="flex items-center">
        <span className="text-gray-500 text-base">{label}</span>
        <EvidenceBadge type={source} />
    </div>
    <span className={`font-medium text-base flex items-center gap-1.5 ${isWarning ? 'text-red-600' : 'text-gray-800'}`}>
      {value}
      {isWarning && <AlertTriangle size={16} className="stroke-2" />}
    </span>
  </div>
);

// Updated: Linear style, No Icons, Larger Text
const TabButton = ({ active, onClick, label }: any) => (
    <button
        onClick={onClick}
        className={`w-full px-8 py-5 text-left flex items-center justify-between transition-all duration-300 border-l-[4px] group ${
            active
            ? 'border-blue-600 bg-blue-50/20'
            : 'border-transparent hover:bg-gray-50'
        }`}
    >
        <span className={`block text-lg ${active ? 'text-blue-700 font-bold' : 'text-gray-500 font-medium group-hover:text-gray-800'}`}>
            {label}
        </span>
        {active && <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>}
    </button>
);

export default Step2_Analysis;
