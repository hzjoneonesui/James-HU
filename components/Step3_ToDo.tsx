
import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Thermometer, Hammer, Ruler, Activity, Save, AlertCircle, ScanFace, Monitor, Camera, Info, Stethoscope } from 'lucide-react';
import { ToDoItem } from '../types';

interface Props {
  onNext: () => void;
}

// Standard FDI Notation
const UPPER_TEETH = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const LOWER_TEETH = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

const Step3_ToDo: React.FC<Props> = ({ onNext }) => {
  const [tasks, setTasks] = useState<ToDoItem[]>([
    {
      id: 1,
      title: '牙髓活力测试',
      reason: '多牙重度磨耗深及牙本质，需排查牙髓状态',
      teeth: '16,15,14,25,26,36,34,46',
      status: 'pending',
      details: ['测试方法：冷测/热测/EPT', '重点排查磨损严重区域']
    },
    {
      id: 2,
      title: '叩诊检查',
      reason: '影像显示根尖低密度影/根充物暴露',
      teeth: '25,26,34,44',
      status: 'pending',
      details: ['垂直叩诊 & 水平叩诊', '对比邻牙反应']
    },
    {
      id: 3,
      title: '牙周探诊 (PD/BI)',
      reason: '影像显示全口牙槽骨轻度吸收',
      teeth: '全口',
      status: 'pending',
      details: ['记录最深位点 PD', '记录出血情况 BI']
    },
    {
      id: 4,
      title: 'TMJ 关节检查',
      reason: '面高降低 + 长期紧咬牙史，评估关节耐受力',
      teeth: '关节区',
      status: 'pending',
      details: ['张口度', '弹响', '压痛']
    }
  ]);

  const [activeTask, setActiveTask] = useState<number>(1);
  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
  const [findings, setFindings] = useState<Record<number, Record<number, string>>>({});
  
  // States for Task 3 (Perio)
  const [perioData, setPerioData] = useState({ bi: '', pd: '', kgw: '', isFullMouth: true });
  
  // States for Task 4 (TMJ)
  const [tmjData, setTmjData] = useState({ opening: '', pattern: '', clicking: '', tenderness: '' });

  const getFinding = (toothId: number) => findings[activeTask]?.[toothId];

  const getSuggestedTeeth = (task: ToDoItem) => {
    if (task.teeth === '全口') return [...UPPER_TEETH, ...LOWER_TEETH];
    if (task.teeth === '关节区') return [];
    return task.teeth.split(',').map(t => parseInt(t.trim())).filter(n => !isNaN(n));
  };

  const currentTask = tasks.find(t => t.id === activeTask);
  const suggestedTeeth = currentTask ? getSuggestedTeeth(currentTask) : [];

  const handleToothClick = (toothId: number) => {
    if (activeTask >= 3) return; // Task 3 & 4 use forms
    setSelectedTooth(toothId === selectedTooth ? null : toothId);
  };

  const recordFinding = (value: string, severity: 'normal' | 'warning' | 'critical') => {
    if (activeTask >= 3) return;
    if (!selectedTooth) return;
    setFindings(prev => ({
      ...prev,
      [activeTask]: { ...prev[activeTask], [selectedTooth]: value }
    }));
  };

  const completeTask = () => {
    let resultSummary = "未见明显异常";
    
    if (activeTask === 1 || activeTask === 2) {
        const currentTaskFindings: Record<number, string> = findings[activeTask] || {};
        if (Object.keys(currentTaskFindings).length > 0) {
            resultSummary = `已录入 ${Object.keys(currentTaskFindings).length} 处数据`;
        }
    } else if (activeTask === 3) {
        resultSummary = `BI:${perioData.bi} PD:${perioData.pd}`;
    } else if (activeTask === 4) {
        resultSummary = `张口:${tmjData.opening} ${tmjData.clicking === '有' ? '有弹响' : ''}`;
    }

    setTasks(prev => prev.map(t => t.id === activeTask ? { 
        ...t, 
        status: 'completed', 
        result: resultSummary
    } : t));

    setSelectedTooth(null);
    if (activeTask < tasks.length) setActiveTask(activeTask + 1);
  };

  const allCompleted = tasks.every(t => t.status === 'completed');

  return (
    // Updated max-w to 1600px to match Step 2
    <div className="max-w-[1600px] mx-auto p-4 md:p-6 fade-in flex flex-col h-[calc(100vh-160px)]">
       {/* Header Section */}
       <div className="mb-4 shrink-0 flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-normal text-gray-800">临床待办检查</h1>
            <p className="text-gray-500 text-sm mt-1">
                基于影像分析及病史异常项，进行临床信息核查与补充
            </p>
         </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        {/* Left Sidebar: Task List */}
        <div className="lg:w-80 flex flex-col shrink-0 gap-3 overflow-y-auto pr-1">
            {tasks.map((task) => (
                <div
                    key={task.id}
                    onClick={() => setActiveTask(task.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer relative group ${
                        activeTask === task.id
                            ? 'bg-blue-50 border-blue-500 shadow-md ring-1 ring-blue-500'
                            : task.status === 'completed'
                            ? 'bg-gray-50 border-green-200 opacity-70 hover:opacity-100'
                            : 'bg-white border-gray-200 hover:border-blue-300'
                    }`}
                >
                    <div className="flex items-start gap-3">
                        <div className={`mt-1 ${task.status === 'completed' ? 'text-green-600' : 'text-gray-400'}`}>
                             {task.status === 'completed' ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                        </div>
                        <div>
                            <h3 className={`font-medium text-sm ${task.status === 'completed' ? 'text-gray-800' : 'text-gray-900'}`}>
                                {task.title}
                            </h3>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.reason}</p>
                            {task.status === 'completed' && (
                                <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                                    <CheckCircle2 size={10} /> 已完成
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
            
            {/* Global Action Button (Only visible when all done) */}
            {allCompleted && (
                <div className="mt-auto pt-4 animate-in slide-in-from-bottom-5 fade-in">
                    <button
                        onClick={onNext}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                        生成治疗规划 <ArrowRight size={20} />
                    </button>
                </div>
            )}
        </div>

        {/* Right Area: Workspace */}
        <div className="flex-1 flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            
            {/* Task Context Header */}
            <div className="p-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white border border-gray-200 text-blue-600 rounded-lg shadow-sm">
                        {currentTask?.id === 1 && <Monitor size={20} />}
                        {currentTask?.id === 2 && <Hammer size={20} />}
                        {currentTask?.id === 3 && <Ruler size={20} />}
                        {currentTask?.id === 4 && <Stethoscope size={20} />}
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                             <h2 className="text-base font-bold text-gray-900">{currentTask?.title}</h2>
                             <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Step {activeTask}/4</span>
                        </div>
                        <div className="text-gray-600 text-sm mt-1 flex items-center gap-1.5 bg-yellow-50 px-2 py-0.5 rounded border border-yellow-100 w-fit">
                            <Info size={12} className="text-yellow-600" />
                            <span className="font-medium text-xs">检查原因:</span>
                            <span>{currentTask?.reason}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Visual Workspace (Chart / Form) */}
            <div className="flex-1 overflow-y-auto relative p-6 bg-slate-50/50 flex flex-col items-center justify-center">
                {(activeTask === 1 || activeTask === 2) ? (
                    <div className="w-full max-w-6xl">
                        {/* Upper Teeth - Increased gap to lg:gap-5 */}
                        <div className="flex justify-center gap-1 lg:gap-5 mb-6 lg:mb-10 border-b border-gray-200 pb-6 lg:pb-10">
                            {UPPER_TEETH.map(id => (
                                <Tooth 
                                    key={id} 
                                    id={id} 
                                    isSuggested={suggestedTeeth.includes(id)}
                                    isSelected={selectedTooth === id}
                                    finding={findings[activeTask]?.[id]}
                                    onClick={() => handleToothClick(id)}
                                />
                            ))}
                        </div>
                        {/* Lower Teeth - Increased gap to lg:gap-5 */}
                        <div className="flex justify-center gap-1 lg:gap-5">
                            {LOWER_TEETH.map(id => (
                                <Tooth 
                                    key={id} 
                                    id={id} 
                                    isSuggested={suggestedTeeth.includes(id)}
                                    isSelected={selectedTooth === id}
                                    finding={findings[activeTask]?.[id]}
                                    onClick={() => handleToothClick(id)}
                                />
                            ))}
                        </div>
                    </div>
                ) : activeTask === 3 ? (
                    <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <Ruler size={20} className="text-blue-500"/> 牙周指标录入
                        </h3>
                        <div className="space-y-6">
                            <div className="flex items-center gap-3">
                                <input 
                                    type="checkbox" 
                                    checked={perioData.isFullMouth} 
                                    onChange={(e) => setPerioData({...perioData, isFullMouth: e.target.checked})}
                                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                />
                                <span className="text-gray-700 font-medium">全口通用数值</span>
                            </div>
                            
                            <div className="grid grid-cols-1 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">牙龈出血指数 (BI)</label>
                                    <input type="number" placeholder="0-5" className="w-full bg-white border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none" value={perioData.bi} onChange={e => setPerioData({...perioData, bi: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">牙周袋深度 (PD, mm)</label>
                                    <input type="number" placeholder="mm" className="w-full bg-white border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none" value={perioData.pd} onChange={e => setPerioData({...perioData, pd: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">角化龈宽度 (mm)</label>
                                    <input type="number" placeholder="mm" className="w-full bg-white border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none" value={perioData.kgw} onChange={e => setPerioData({...perioData, kgw: e.target.value})} />
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                         <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <Activity size={20} className="text-blue-500"/> 颞下颌关节 (TMJ) 评估
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">张口度 (横指/mm)</label>
                                <input type="text" placeholder="例如：三指 / 40mm" className="w-full bg-white border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none" value={tmjData.opening} onChange={e => setTmjData({...tmjData, opening: e.target.value})} />
                             </div>
                             
                             <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">张口型</label>
                                    <div className="flex gap-3">
                                        {['直', '偏斜'].map(opt => (
                                            <button 
                                                key={opt}
                                                onClick={() => setTmjData({...tmjData, pattern: opt})}
                                                className={`flex-1 py-2 rounded-lg border text-sm ${tmjData.pattern === opt ? 'bg-blue-50 border-blue-500 text-blue-700 font-bold' : 'bg-white border-gray-200 text-gray-600'}`}
                                            >{opt}</button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">弹响</label>
                                    <div className="flex gap-3">
                                        {['无', '有'].map(opt => (
                                            <button 
                                                key={opt}
                                                onClick={() => setTmjData({...tmjData, clicking: opt})}
                                                className={`flex-1 py-2 rounded-lg border text-sm ${tmjData.clicking === opt ? 'bg-blue-50 border-blue-500 text-blue-700 font-bold' : 'bg-white border-gray-200 text-gray-600'}`}
                                            >{opt}</button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">关节区压痛</label>
                                    <div className="flex gap-3">
                                        {['无', '有'].map(opt => (
                                            <button 
                                                key={opt}
                                                onClick={() => setTmjData({...tmjData, tenderness: opt})}
                                                className={`flex-1 py-2 rounded-lg border text-sm ${tmjData.tenderness === opt ? 'bg-blue-50 border-blue-500 text-blue-700 font-bold' : 'bg-white border-gray-200 text-gray-600'}`}
                                            >{opt}</button>
                                        ))}
                                    </div>
                                </div>
                             </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Unified Action Console (Fixed Bottom) */}
            <div className="bg-white border-t border-gray-200 p-4 shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        
                        {/* Left: Selected Context */}
                        <div className="flex items-center gap-3 min-w-[180px]">
                            {(activeTask === 1 || activeTask === 2) && (
                                selectedTooth ? (
                                    <>
                                        <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center text-xl font-bold font-mono">
                                            {selectedTooth}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            正在录入<br/>
                                            <span className="font-bold text-gray-800 text-sm">#{selectedTooth} 检查结果</span>
                                        </div>
                                    </>
                                ) : (
                                    <div className="flex items-center gap-2 text-gray-400 text-sm italic">
                                        <AlertCircle size={16} /> 等待选择牙位...
                                    </div>
                                )
                            )}
                            {activeTask === 3 && <div className="text-sm font-bold text-gray-800">全口牙周状况录入</div>}
                            {activeTask === 4 && <div className="text-sm font-bold text-gray-800">颞下颌关节 (TMJ) 检查</div>}
                        </div>

                        {/* Center: Decision Buttons */}
                        <div className="flex-1 flex justify-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                             {/* Task 1: Pulp Test */}
                             {currentTask?.id === 1 && (
                                <>
                                    <OptionButton label="正常" onClick={() => recordFinding("正常", "normal")} active={getFinding(selectedTooth!) === "正常"} disabled={!selectedTooth} />
                                    <OptionButton label="敏感 (+)" onClick={() => recordFinding("敏感", "warning")} active={getFinding(selectedTooth!) === "敏感"} color="orange" disabled={!selectedTooth} />
                                    <OptionButton label="无反应 (坏死)" onClick={() => recordFinding("无反应 (坏死)", "critical")} active={getFinding(selectedTooth!) === "无反应 (坏死)"} color="red" disabled={!selectedTooth} />
                                </>
                            )}
                            {/* Task 2: Percussion */}
                            {currentTask?.id === 2 && (
                                <>
                                    <OptionButton label="无 (-)" onClick={() => recordFinding("-", "normal")} active={getFinding(selectedTooth!) === "-"} disabled={!selectedTooth} />
                                    <OptionButton label="不适 (±)" onClick={() => recordFinding("±", "warning")} active={getFinding(selectedTooth!) === "±"} color="orange" disabled={!selectedTooth} />
                                    <OptionButton label="痛 (+)" onClick={() => recordFinding("+", "warning")} active={getFinding(selectedTooth!) === "+"} color="orange" disabled={!selectedTooth} />
                                    <OptionButton label="剧痛 (++)" onClick={() => recordFinding("++", "critical")} active={getFinding(selectedTooth!) === "++"} color="red" disabled={!selectedTooth} />
                                </>
                            )}
                        </div>

                        {/* Right: Confirmation */}
                        <div>
                             <button 
                                onClick={completeTask}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-all font-medium flex items-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                                disabled={
                                    (activeTask === 3 && !perioData.bi) || 
                                    (activeTask === 4 && !tmjData.opening)
                                }
                            >
                                <Save size={18} />
                                确认并继续
                            </button>
                        </div>

                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

// --- Sub-components ---

const OptionButton = ({ label, onClick, active, color = 'blue', disabled }: any) => {
    let baseClass = "px-4 py-3 rounded-lg border text-sm font-medium transition-all min-w-[100px] flex items-center justify-center text-center";
    let colorClass = "";
    
    if (disabled) {
        colorClass = "bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed";
    } else if (color === 'red') {
        colorClass = active ? "bg-red-600 text-white border-red-600 shadow-md transform scale-105" : "bg-white text-red-700 border-red-100 hover:bg-red-50 hover:border-red-200";
    } else if (color === 'orange') {
        colorClass = active ? "bg-orange-500 text-white border-orange-500 shadow-md transform scale-105" : "bg-white text-orange-700 border-orange-100 hover:bg-orange-50 hover:border-orange-200";
    } else {
        colorClass = active ? "bg-blue-600 text-white border-blue-600 shadow-md transform scale-105" : "bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50";
    }

    return (
        <button onClick={onClick} disabled={disabled} className={`${baseClass} ${colorClass}`}>
            {label}
        </button>
    );
};

const Tooth = ({ id, isSuggested, isSelected, finding, onClick }: any) => {
    const toothPath = "M10,2 C5,2 2,6 2,12 L4,35 C4,38 6,40 10,40 L22,40 C26,40 28,38 28,35 L30,12 C30,6 27,2 22,2 Z";
    
    // Existing Double Root Path (for molars: 6, 7, 8)
    const doubleRootPath = "M6,35 L10,55 C11,58 13,58 14,55 L16,40 L18,55 C19,58 21,58 22,55 L26,35";
    
    // New Single Root Path (for incisors, canines, premolars: 1-5)
    // Tapering to a single apex roughly at x=16, y=55
    const singleRootPath = "M8,35 L14,55 C15,58 17,58 18,55 L24,35";

    let fillClass = "fill-white";
    let strokeClass = "stroke-gray-300";
    let glowClass = "";

    if (finding) {
        if (finding.includes('++') || finding.includes('坏死') || finding.includes('≥6mm')) {
             fillClass = "fill-red-100";
             strokeClass = "stroke-red-500";
        } else if (finding.includes('+') || finding.includes('敏感') || finding.includes('±') || finding.includes('4-5mm')) {
             fillClass = "fill-orange-100";
             strokeClass = "stroke-orange-400";
        } else {
             fillClass = "fill-blue-50";
             strokeClass = "stroke-blue-400";
        }
    } else if (isSelected) {
        fillClass = "fill-blue-100";
        strokeClass = "stroke-blue-600";
    } else if (isSuggested) {
        fillClass = "fill-white";
        strokeClass = "stroke-blue-400";
        glowClass = "drop-shadow-[0_0_6px_rgba(59,130,246,0.6)]";
    }

    // Determine root type based on FDI number (last digit)
    const toothPosition = id % 10;
    // Teeth 1-5 have single root, 6-8 have double roots
    const rootPath = toothPosition >= 6 ? doubleRootPath : singleRootPath;

    return (
        <div 
            onClick={onClick}
            className={`relative flex flex-col items-center group cursor-pointer transition-transform duration-300 ${isSelected ? 'scale-110 z-10 -translate-y-2' : 'hover:scale-105 hover:-translate-y-1'}`}
        >   
            <div className="text-[10px] text-gray-400 mb-1 font-medium">{id}</div>
            <svg width="32" height="60" viewBox="0 0 32 60" className={`transition-all duration-300 ${glowClass}`}>
                <path d={rootPath} className="fill-gray-50 stroke-gray-200" strokeWidth="1" />
                <path d={toothPath} className={`${fillClass} ${strokeClass} transition-colors duration-300`} strokeWidth={isSelected ? 2 : 1.5} />
            </svg>
            
            {/* Finding Badge */}
            {finding && (
                <div className={`absolute -bottom-2 text-[9px] px-1.5 py-0.5 rounded-md text-white font-bold whitespace-nowrap z-20 shadow-sm
                    ${finding.includes('normal') || finding === '正常' || finding === '-' || finding.includes('≤3') ? 'bg-green-600' : 
                      finding.includes('++') || finding.includes('坏死') ? 'bg-red-600' : 'bg-orange-500'}`
                }>
                    {finding.includes('(') ? finding.split('(')[0] : finding.substring(0,3)}
                </div>
            )}
        </div>
    );
};

export default Step3_ToDo;
