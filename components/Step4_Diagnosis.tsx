import React, { useState } from 'react';
import { ArrowRight, Check, AlertOctagon, Clock, Layers, Star, ScanFace, Smile, Monitor } from 'lucide-react';

interface Props {
  onNext: () => void;
}

const Step4_Diagnosis: React.FC<Props> = ({ onNext }) => {
  const [expandedPlan, setExpandedPlan] = useState<number | null>(null);

  return (
    <div className="max-w-6xl mx-auto p-6 fade-in pb-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-normal text-gray-800">治疗规划</h1>
        <p className="text-gray-500 mt-2">综合影像诊断+临床检查，智能生成治疗规划</p>
      </div>

      {/* Diagnosis Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
         <h2 className="text-lg font-semibold text-gray-800 mb-4 border-l-4 border-blue-600 pl-3">核心诊断</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-red-50 text-red-800 px-4 py-3 rounded-lg border border-red-100 font-medium flex flex-col gap-2">
                <div className="flex items-center gap-2"><AlertOctagon size={18} /> 全口牙列重度磨损</div>
                <div className="flex items-center gap-1 text-[10px] text-red-600/70 bg-white/50 px-2 py-0.5 rounded w-fit"><Smile size={10} /> 来源: 口内照</div>
            </div>
            <div className="bg-red-50 text-red-800 px-4 py-3 rounded-lg border border-red-100 font-medium flex flex-col gap-2">
                <div className="flex items-center gap-2"><AlertOctagon size={18} /> 25,26,34,46 牙髓坏死</div>
                <div className="flex items-center gap-1 text-[10px] text-red-600/70 bg-white/50 px-2 py-0.5 rounded w-fit"><Monitor size={10} /> 来源: OPG + 临床检查</div>
            </div>
             <div className="bg-gray-50 text-gray-700 px-4 py-3 rounded-lg border border-gray-200 font-medium flex flex-col gap-2">
                <div>牙列缺损 (37, 47 缺失)</div>
                <div className="flex items-center gap-1 text-[10px] text-gray-500 bg-white/50 px-2 py-0.5 rounded w-fit"><Smile size={10} /> 来源: 口内照</div>
            </div>
             <div className="bg-gray-50 text-gray-700 px-4 py-3 rounded-lg border border-gray-200 font-medium flex flex-col gap-2">
                <div>慢性牙周炎</div>
                <div className="flex items-center gap-1 text-[10px] text-gray-500 bg-white/50 px-2 py-0.5 rounded w-fit"><Monitor size={10} /> 来源: OPG</div>
            </div>
         </div>
      </div>

      {/* Plans Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Plan 1 (Recommended) */}
        <div
            className={`border-2 rounded-2xl p-6 cursor-pointer transition-all relative overflow-hidden ${expandedPlan === 1 ? 'border-blue-600 bg-blue-50/30' : 'border-gray-200 bg-white hover:border-blue-300'}`}
            onClick={() => setExpandedPlan(1)}
        >
            {expandedPlan === 1 && <div className="absolute top-0 right-0 p-2 bg-blue-600 rounded-bl-xl"><Check className="text-white" size={20} /></div>}
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">方案一：可摘式颌垫修复+全冠固定修复</h3>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide flex items-center gap-1"><Star size={12} fill="currentColor"/> 推荐</span>
            </div>
            <ul className="space-y-2 text-gray-600 mb-4 text-sm">
                <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5"></div> <strong>目标：</strong>恢复垂直距离 (VDO)，重建牙列功能与美观</li>
                <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5"></div> <strong>手段：</strong>颌垫过渡 -> 全冠修复 + 种植/义齿</li>
            </ul>
        </div>

        {/* Plan 2 */}
        <div
            className={`border-2 rounded-2xl p-6 cursor-pointer transition-all ${expandedPlan === 2 ? 'border-blue-600 bg-blue-50/30' : 'border-gray-200 bg-white hover:border-blue-300'}`}
            onClick={() => setExpandedPlan(2)}
        >
             <h3 className="text-xl font-bold text-gray-800 mb-4">方案二：活动义齿修复 (RPD)</h3>
             <p className="text-gray-600 text-sm">利用金属颌面/混合颌垫恢复颌间距离。经济但舒适度较低，异物感明显。</p>
        </div>
      </div>

      {/* Detailed Timeline (Only if Plan 1 is selected) */}
      {expandedPlan === 1 && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden fade-in mb-8">
            <div className="px-8 py-6 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
                <Layers className="text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-800">序列治疗路径详解 (Sequential Treatment)</h3>
            </div>
            <div className="p-8 space-y-10 relative">
                {/* Vertical Line */}
                <div className="absolute left-[54px] top-12 bottom-12 w-0.5 bg-gray-200"></div>

                {/* Phase 1 */}
                <div className="flex gap-6 relative">
                    <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg z-10 shrink-0 border-4 border-white shadow-sm">I</div>
                    <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-900 mb-3">第一阶段：炎症与疾病控制 (Phase I)</h4>
                        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 space-y-3">
                             <p className="text-sm text-gray-600 mb-2"><strong>目标：</strong>控制感染源、消除炎症，为后续修复提供稳定的生物学基础。</p>
                             <div className="flex gap-2 text-sm"><span className="font-semibold w-28 shrink-0 text-gray-800">牙体牙髓治疗:</span> <span className="text-gray-600">根管治疗 (25、26、34); 根管再治疗 (46); 牙体充填治疗 (24)</span></div>
                             <div className="flex gap-2 text-sm"><span className="font-semibold w-28 shrink-0 text-gray-800">牙周基础治疗:</span> <span className="text-gray-600">全口牙周洁治与刮治; 系统性控制菌斑与牙石，改善牙周炎症环境</span></div>
                             <div className="flex gap-2 text-sm"><span className="font-semibold w-28 shrink-0 text-gray-800">口腔外科处理:</span> <span className="text-gray-600">拔除 36、46 残根</span></div>
                             <div className="mt-2 text-orange-700 text-xs font-medium bg-orange-50 inline-flex items-center gap-1 px-3 py-1.5 rounded border border-orange-100">⚠️ 需完成根管治疗及感染控制后，方可进入后续修复阶段</div>
                        </div>
                    </div>
                </div>

                {/* Phase 2 */}
                <div className="flex gap-6 relative">
                    <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg z-10 shrink-0 border-4 border-white shadow-sm">II</div>
                    <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-900 mb-3">第二阶段：过渡性治疗与评估 (Phase II)</h4>
                        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 space-y-3">
                             <p className="text-sm text-gray-600 mb-2"><strong>目标：</strong>在可逆阶段测试抬高咬合后的功能适应性，避免不可逆修复风险。</p>
                             <div className="space-y-1">
                                <div className="flex gap-2 text-sm"><span className="font-semibold w-28 shrink-0 text-gray-800">咬合重建过渡:</span> <span className="text-gray-600">制作诊断性临时修复体或佩戴咬合垫; 测试抬高后的垂直距离（VDO）</span></div>
                                <div className="flex gap-2 text-sm"><span className="font-semibold w-28 shrink-0 text-gray-800">功能评估:</span> <span className="text-gray-600">评估颞下颌关节（TMJ）及咀嚼肌的适应情况</span></div>
                             </div>
                             <div className="mt-2 text-blue-700 text-xs font-medium bg-blue-50 inline-flex items-center gap-1 px-3 py-1.5 rounded border border-blue-100">⚠️ 建议观察 2–3 个月，确认无关节不适或肌肉症状后再进入永久修复阶段</div>
                        </div>
                    </div>
                </div>

                {/* Phase 3 */}
                <div className="flex gap-6 relative">
                    <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg z-10 shrink-0 border-4 border-white shadow-sm">III</div>
                    <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-900 mb-3">第三阶段：功能重建 (Phase III)</h4>
                        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 space-y-3">
                             <p className="text-sm text-gray-600 mb-2"><strong>目标：</strong>在稳定的咬合关系下，重建咀嚼功能、美观及长期稳定性。</p>
                             <div className="flex gap-2 text-sm"><span className="font-semibold w-28 shrink-0 text-gray-800">桩核修复:</span> <span className="text-gray-600">16、15、14、25、26、36、34、46 (纤维桩 + 树脂核)</span></div>
                             <div className="flex gap-2 text-sm"><span className="font-semibold w-28 shrink-0 text-gray-800">冠桥修复 (全冠):</span> <span className="text-gray-600">17-27、34、35、44、45; 改善牙列不齐、关闭牙间隙、抬高并稳定咬合关系</span></div>
                             
                             <div className="mt-3 pt-3 border-t border-gray-200">
                                <span className="text-sm font-semibold text-gray-800 block mb-2">缺失牙修复方案 (36、37、46、47)</span>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div className="border border-blue-200 bg-blue-50 p-3 rounded text-sm text-blue-800">
                                        <strong className="block mb-1">方案 A：种植义齿修复</strong>
                                        <span className="text-xs opacity-90">理由：防止牙槽骨吸收，恢复咀嚼效率最佳</span>
                                    </div>
                                    <div className="border border-gray-200 bg-white p-3 rounded text-sm text-gray-600">
                                        <strong className="block mb-1">方案 B：可摘局部义齿修复 (RPD)</strong>
                                        <span className="text-xs opacity-90">理由：经济性较高，但舒适度与功能稳定性相对较低</span>
                                    </div>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Phase 4 */}
                <div className="flex gap-6 relative">
                    <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-lg z-10 shrink-0 border-4 border-white shadow-sm">IV</div>
                    <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-900 mb-3">第四阶段：预后管理与长期维护 (Phase IV)</h4>
                        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                             <p className="text-sm text-gray-600 mb-2"><strong>目标：</strong>维持修复效果，降低复发风险，延长修复体使用寿命。</p>
                             <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
                                <li>定期牙周健康维护，指导患者建立有效的口腔清洁习惯</li>
                                <li>夜磨牙合垫治疗，干预紧咬牙与磨牙行为</li>
                                <li>
                                    <strong className="text-gray-800">复查计划：</strong>修复完成后第 1、3、6、12 个月复查；此后每 6–12 个月定期复查
                                </li>
                                <li>
                                    <strong className="text-gray-800">复查内容：</strong>修复体完整性与边缘密合度、磨耗情况、牙髓活力与牙周健康、颞下颌关节及咀嚼肌功能
                                </li>
                                <li>
                                    <strong className="text-gray-800">建议行为及心理干预：</strong>减轻压力、心理咨询与放松训练；若磨牙症持续存在，需长期随访管理
                                </li>
                             </ul>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      )}

      {/* Button placed inline at bottom */}
      <div className="flex justify-center mt-10">
          <button
              disabled={expandedPlan !== 1}
              onClick={onNext}
              className={`font-medium px-8 py-3 rounded-full shadow-md transition-all flex items-center gap-2 ${expandedPlan === 1 ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
          >
              辅助决策 <ArrowRight size={18} />
          </button>
      </div>
    </div>
  );
};

export default Step4_Diagnosis;