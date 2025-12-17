
import React, { useState, useRef } from 'react';
import { User, FileText, CheckCircle, ArrowRight, Search, Upload, ImagePlus, RefreshCw, Pencil, Eye, AlertCircle, Image, Loader2, Database } from 'lucide-react';
import { PatientImages } from '../types';
import { DEMO_CASE_DATA, APP_LOGOS } from '../demoData';

interface Props {
  onNext: () => void;
  images: PatientImages;
  setImages: React.Dispatch<React.SetStateAction<PatientImages>>;
}

const Step1_InfoEntry: React.FC<Props> = ({ onNext, images, setImages }) => {
  const [hasSearched, setHasSearched] = useState(false);
  const [patientId, setPatientId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  
  // Refs for all file inputs to allow manual upload for every type
  const faceInputRef = useRef<HTMLInputElement>(null);
  const oralInputRef = useRef<HTMLInputElement>(null);
  const panoramicInputRef = useRef<HTMLInputElement>(null);
  const periapicalInputRef = useRef<HTMLInputElement>(null);
  const lateralInputRef = useRef<HTMLInputElement>(null);
  const cbctInputRef = useRef<HTMLInputElement>(null);
  const oralScanInputRef = useRef<HTMLInputElement>(null);
  const faceScanInputRef = useRef<HTMLInputElement>(null);

  const handleSearch = () => {
    if (patientId.trim()) {
      setIsSearching(true);
      // Simulate HIS/PACS Sync Delay
      setTimeout(() => {
          setIsSearching(false);
          setHasSearched(true);
          // Load Data
          setImages(prev => ({
            ...prev,
            ...DEMO_CASE_DATA
          }));
      }, 1500);
    }
  };

  const handleManualEntry = () => {
    setHasSearched(true);
    // Start with empty images for full manual upload
    setImages({
        face: null,
        oral: null,
        panoramic: null,
        cbct: null,
        lateral: null,
        periapical: null,
        oralScan: null,
        faceScan: null
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: keyof PatientImages) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setImages(prev => ({ ...prev, [type]: imageUrl }));
    }
  };

  const triggerUpload = (ref: React.RefObject<HTMLInputElement>) => {
    ref.current?.click();
  };

  // Helper to render an image upload row
  const renderImageRow = (
    label: string, 
    imageKey: keyof PatientImages, 
    inputRef: React.RefObject<HTMLInputElement>,
    isSynced: boolean = false
  ) => {
    const hasImage = !!images[imageKey];
    
    return (
      <li 
        className={`flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer group ${
            hasImage 
            ? 'bg-white border-green-200 shadow-sm' 
            : 'bg-white border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50/10'
        }`}
        onClick={() => triggerUpload(inputRef)}
      >
        <div className="flex items-center gap-4 overflow-hidden">
          {hasImage ? (
             <div className="relative shrink-0">
                <img src={images[imageKey]!} className="w-10 h-10 object-cover rounded-lg shadow-sm" alt="Thumb" />
                <div className="absolute inset-0 bg-black/30 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <RefreshCw size={14} className="text-white" />
                </div>
             </div>
          ) : (
             <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400 group-hover:text-blue-500 transition-colors shrink-0">
                <ImagePlus size={18} strokeWidth={1.5}/>
             </div>
          )}
          <span className="text-gray-700 font-medium truncate text-sm">{label}</span>
        </div>
        
        {/* Status Section - Forced Single Line */}
        <div className="flex items-center gap-3 shrink-0 ml-4">
            {hasImage ? (
                <>
                    {isSynced && (
                        <button 
                          className="hidden md:flex items-center gap-1 text-gray-400 hover:text-blue-600 px-2 py-1 rounded hover:bg-gray-100 transition-colors" 
                          onClick={(e) => { e.stopPropagation(); /* Preview logic */ }}
                        >
                            <Eye size={14} /> <span className="text-xs">查看</span>
                        </button>
                    )}
                    <div className="flex items-center gap-1.5 text-xs font-medium text-green-700 bg-green-50 px-3 py-1.5 rounded-full border border-green-100 whitespace-nowrap">
                        <CheckCircle size={14} className="text-green-600"/>
                        <span>{isSynced && !patientId ? '已上传' : isSynced ? '已同步' : '已上传'}</span>
                    </div>
                </>
            ) : (
                <>
                    <div className="hidden md:flex items-center gap-1 text-gray-400 px-2 py-1 rounded transition-colors cursor-default">
                        <span className="text-xs">未采集</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100 whitespace-nowrap group-hover:bg-blue-100 transition-colors">
                        <Upload size={14} /> 
                        <span>手动上传</span>
                    </div>
                </>
            )}
        </div>
        <input 
            type="file" 
            ref={inputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={(e) => handleImageUpload(e, imageKey)} 
        />
      </li>
    );
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-80px)] overflow-hidden bg-[#FBFBF9] isolate flex flex-col justify-center">
      
      {/* --- AlphaQubit Style Background --- */}
      <style>{`
        .blob-3d {
           border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
           filter: blur(0px);
           box-shadow: inset 10px 10px 20px rgba(255,255,255,0.6), inset -10px -20px 30px rgba(0,0,0,0.1), 20px 30px 40px rgba(0,0,0,0.05);
           animation: morph 15s ease-in-out infinite;
        }
        @keyframes morph {
           0%, 100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; transform: translate(0,0) rotate(0deg); }
           34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; transform: translate(10px,-10px) rotate(5deg); }
           67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; transform: translate(-10px,10px) rotate(-5deg); }
        }
        @keyframes spin-slow {
           from { transform: rotate(0deg); }
           to { transform: rotate(360deg); }
        }
        @keyframes gradient-xy {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }
        .animate-gradient-border {
            background-size: 200% 200%;
            animation: gradient-xy 6s ease infinite;
        }
      `}</style>
      
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Background Elements kept as is */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vh] h-[120vh] opacity-30">
              <svg className="w-full h-full animate-[spin-slow_120s_linear_infinite]" viewBox="0 0 1000 1000">
                  {Array.from({ length: 48 }).map((_, i) => (
                      <ellipse 
                        key={i} 
                        cx="500" 
                        cy="500" 
                        rx="450" 
                        ry="180" 
                        fill="none" 
                        stroke="#D1CAB8" 
                        strokeWidth="0.8" 
                        transform={`rotate(${i * 3.75} 500 500)`} 
                      />
                  ))}
                  <circle cx="500" cy="500" r="250" fill="none" stroke="#E5E0D8" strokeWidth="1" strokeDasharray="10 10" />
              </svg>
          </div>
          <div 
             className="absolute top-[5%] left-[5%] w-64 h-64 md:w-80 md:h-80 blob-3d opacity-90"
             style={{ 
                 background: 'radial-gradient(circle at 30% 30%, #E9E4F0, #CAB8E0)',
                 animationDelay: '0s'
             }}
          ></div>
          <div 
             className="absolute bottom-[5%] right-[5%] w-72 h-72 md:w-96 md:h-96 blob-3d opacity-90"
             style={{ 
                 background: 'radial-gradient(circle at 40% 40%, #FDFBF7, #E3DDD1)',
                 animationDelay: '-5s'
             }}
          ></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/40 blur-3xl rounded-full mix-blend-soft-light"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto p-6 fade-in w-full">
          <div className="text-center mb-10">
             <div className="inline-block px-4 py-1.5 rounded-full border border-gray-200 text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase bg-white/80 backdrop-blur-sm shadow-sm">
                Next-Gen Dental AI
             </div>
          </div>

          {!hasSearched ? (
            <div className="relative max-w-lg mx-auto group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-blue-200 rounded-3xl blur opacity-40 group-hover:opacity-75 transition duration-500 animate-gradient-border"></div>
              
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white p-12 transform transition-all h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/90 to-white/40 rounded-3xl pointer-events-none"></div>

                  <div className="relative z-10">
                      <div className="flex justify-center mb-6">
                        <img src={APP_LOGOS.logo1} alt="Hospital Logo" className="h-14 object-contain opacity-90" />
                      </div>
                      <div className="mb-6 flex justify-center text-center">
                         <h1 className="text-4xl font-normal text-gray-800 tracking-tight">蒋医生，上午好！</h1>
                      </div>
                      <h2 className="text-xl text-center font-normal text-gray-600 mb-8 tracking-tight">欢迎来到智能修复设计时代</h2>
                      
                      <div className="relative mb-6 group-focus-within:scale-[1.01] transition-transform duration-300">
                        <input
                          type="text"
                          value={patientId}
                          disabled={isSearching}
                          onChange={(e) => setPatientId(e.target.value)}
                          placeholder="输入患者ID (例如: P-2023001)"
                          className="w-full bg-white border border-gray-300 rounded-xl px-4 py-4 pl-11 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all shadow-sm text-gray-900 placeholder:text-gray-400 font-medium disabled:opacity-70 disabled:cursor-not-allowed"
                          onKeyDown={(e) => e.key === 'Enter' && !isSearching && handleSearch()}
                        />
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      </div>
                      
                      <div className="space-y-3">
                        <button
                            onClick={handleSearch}
                            disabled={isSearching || !patientId.trim()}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 transform active:scale-95 text-sm tracking-wide disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {isSearching ? (
                                <>
                                    <Loader2 size={16} className="animate-spin" />
                                    正在连接HIS/PACS系统同步数据...
                                </>
                            ) : (
                                <>
                                    一键同步患者资料及影像数据 <ArrowRight size={16} />
                                </>
                            )}
                        </button>
                        <button
                            onClick={handleManualEntry}
                            disabled={isSearching}
                            className="w-full bg-white hover:bg-gray-50 text-gray-600 border border-gray-200 font-medium py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-sm tracking-wide shadow-sm disabled:opacity-70"
                        >
                            <Upload size={16} /> 手动创建患者档案
                        </button>
                        <p className="text-xs text-gray-400 text-center flex items-center justify-center gap-1.5 pt-2">
                           <AlertCircle size={12} />
                           AI或有疏漏，请仔细核对。
                        </p>
                      </div>
                  </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 fade-in relative z-10">
              {/* Basic Info & History - Modified to col-span-7 (approx 58%) from col-span-2 (66%) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/80 overflow-hidden hover:shadow-md transition-shadow group relative">
                  <div className="absolute top-4 right-4 text-gray-300 hover:text-blue-600 cursor-pointer transition-colors">
                      <Pencil size={16} />
                  </div>
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                    <User size={18} className="text-gray-500" />
                    <div className="flex items-baseline gap-2">
                         <h3 className="font-semibold text-gray-800">基础信息</h3>
                         <span className="text-xs text-gray-400 font-normal">* 同步自HIS</span>
                    </div>
                  </div>
                  <div className="p-6 grid grid-cols-2 gap-4">
                    <div><span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">姓名</span> <span className="text-gray-900 font-medium">霍女士</span></div>
                    <div><span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">性别</span> <span className="text-gray-900 font-medium">女</span></div>
                    <div><span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">年龄</span> <span className="text-gray-900 font-medium">34岁</span></div>
                    <div className="col-span-2"><span className="text-gray-400 text-xs uppercase tracking-wider block mb-1">主诉</span> <span className="text-gray-900 font-medium">全口牙咀嚼效率下降数年</span></div>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/80 overflow-hidden hover:shadow-md transition-shadow group relative">
                  <div className="absolute top-4 right-4 text-gray-300 hover:text-blue-600 cursor-pointer transition-colors">
                      <Pencil size={16} />
                  </div>
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                    <FileText size={18} className="text-gray-500" />
                    <div className="flex items-baseline gap-2">
                         <h3 className="font-semibold text-gray-800">既往史</h3>
                         <span className="text-xs text-gray-400 font-normal">* 同步自EMR</span>
                    </div>
                  </div>
                  <div className="p-6 space-y-5">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1 text-sm">牙体牙髓治疗史</h4>
                      <p className="text-gray-700 text-sm leading-relaxed bg-gray-50/50 p-3 rounded-lg border border-gray-100">约5年前于外院行根管治疗（14,15,16,36,46）及充填治疗（24,25,26,35,44,45）</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1 text-sm">磨牙史 (关键风险)</h4>
                      <p className="text-gray-700 text-sm leading-relaxed bg-gray-50/50 p-3 rounded-lg border border-gray-100">有夜磨牙、紧咬牙习惯10余年；初期磨耗缓慢，<span className="font-semibold text-red-600 bg-red-50 px-1 rounded">近3年进展加速</span>，无咀嚼肌酸痛及关节症状</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/80 overflow-hidden hover:shadow-md transition-shadow group relative">
                   <div className="absolute top-4 right-4 text-gray-300 hover:text-blue-600 cursor-pointer transition-colors">
                      <Pencil size={16} />
                  </div>
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                    <FileText size={18} className="text-gray-500" />
                    <div className="flex items-baseline gap-2">
                        <h3 className="font-semibold text-gray-800">全身病史</h3>
                        <span className="text-xs text-gray-400 font-normal">* 同步自EMR</span>
                    </div>
                  </div>
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex flex-col">
                        <span className="font-bold text-gray-900 mb-1">系统性疾病</span>
                        <span className="text-gray-600">否认高血压、糖尿病</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold text-gray-900 mb-1">传染病史</span>
                        <span className="text-gray-600">否认乙肝、结核</span>
                    </div>
                    <div className="col-span-2 flex flex-col">
                        <span className="font-bold text-gray-900 mb-1">过敏史</span>
                        <span className="text-gray-600">无特殊</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Imaging List - Modified to col-span-5 (approx 42%) from col-span-1 (33%) */}
              <div className="lg:col-span-5">
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/80 h-full flex flex-col hover:shadow-md transition-shadow">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                    <Image size={18} className="text-gray-500" />
                    <div className="flex items-baseline gap-2">
                        <h3 className="font-semibold text-gray-800">患者影像</h3>
                        <span className="text-xs text-gray-400 font-normal">* 同步自PACS</span>
                    </div>
                  </div>
                  <div className="p-4 flex-1 overflow-y-auto">
                    <ul className="space-y-3">
                      {renderImageRow('曲面断层片', 'panoramic', panoramicInputRef, true)}
                      {renderImageRow('口内照', 'oral', oralInputRef, true)}
                      {renderImageRow('面部照片', 'face', faceInputRef, true)}
                      {renderImageRow('口扫模型', 'oralScan', oralScanInputRef, false)}
                      {renderImageRow('面扫模型', 'faceScan', faceScanInputRef, false)}
                      {renderImageRow('根尖片', 'periapical', periapicalInputRef, false)}
                      {renderImageRow('头颅侧位片', 'lateral', lateralInputRef, false)}
                      {renderImageRow('CBCT', 'cbct', cbctInputRef, false)}
                    </ul>
                  </div>
                  <div className="p-6 border-t border-gray-100 bg-white/50">
                    <button
                      onClick={onNext}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 text-sm tracking-wide"
                    >
                      智能分析 <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
      </div>
    </div>
  );
};

export default Step1_InfoEntry;
