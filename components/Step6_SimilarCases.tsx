import React from 'react';
import { ArrowRight, FileText, Tag, Sparkles, BookOpen, AlertTriangle, CheckCircle2, GitMerge, Activity, User, Calendar } from 'lucide-react';

interface Props {
  onNext: () => void;
}

interface CaseItem {
  id: string;
  similarity: number;
  tags: string[];
  features: { label: string; value: string }[];
  followUp: { text: string; status: 'success' | 'warning' | 'neutral' };
  aiInsight: string;
}

const CASES: CaseItem[] = [
  {
    id: "Patient_082",
    similarity: 96,
    tags: ["最佳对照"],
    features: [
      { label: "基础信息", value: "35岁女性 / 紧咬牙史(10年+)" },
      { label: "修复方式", value: "全口氧化锆修复" },
      { label: "风险特征", value: "III级重度磨耗" }
    ],
    followUp: { text: "术后5年修复体完整，零崩瓷", status: 'success' },
    aiInsight: "该病例在夜磨牙高风险背景下采用了全锆修复方案，长期随访数据显示其抗折裂性能优异，可作为当前患者材料选择安全性的对照参考。"
  },
  {
    id: "Patient_104",
    similarity: 92,
    tags: ["路径参考"],
    features: [
      { label: "基础信息", value: "重度磨耗伴关节弹响" },
      { label: "治疗路径", value: "颌垫过渡 + 全冠序列治疗" },
      { label: "配合度", value: "依从性良好" }
    ],
    followUp: { text: "术后3年关节弹响消失，咬合稳定", status: 'success' },
    aiInsight: "该病例验证了先颌垫治疗后固定修复的序列治疗路径，其术后关节症状的改善过程与当前方案预期的功能重建目标一致。"
  },
  {
    id: "Patient_099",
    similarity: 89,
    tags: ["风险警示"],
    features: [
      { label: "基础信息", value: "局部磨损 / 依从性差" },
      { label: "修复方式", value: "PFM (烤瓷) 修复" },
      { label: "风险因素", value: "未坚持佩戴夜磨牙垫" }
    ],
    followUp: { text: "术后2年切端出现崩瓷 (机械并发症)", status: 'warning' },
    aiInsight: "该病例作为对照样本，展示了在类似风险因素（依从性差）及不同材料选择下，可能面临的机械并发症风险，建议重点关注。"
  },
  {
    id: "Patient_115",
    similarity: 85,
    tags: ["VDO参考"],
    features: [
      { label: "基础信息", value: "面下1/3过短" },
      { label: "核心操作", value: "垂直距离 (VDO) 抬高重建" },
      { label: "适应性", value: "过渡期无肌肉酸痛" }
    ],
    followUp: { text: "术后3年重建高度稳定，无肌肉不适", status: 'success' },
    aiInsight: "该病例涉及大幅度垂直距离（VDO）抬高，其过渡期肌肉适应性及最终咬合稳定性数据，可为当前重建幅度的设定提供参考。"
  }
];

const Step6_SimilarCases: React.FC<Props> = ({ onNext }) => {
  return (
    <div className="max-w-5xl mx-auto p-6 fade-in pb-20">
      <div className="mb-8">
         <h1 className="text-2xl font-normal text-gray-800">相似病例检索</h1>
         <p className="text-gray-500 mt-2 text-sm">检索数据库历史病例，为当前方案提供对照参考</p>
      </div>

      <div className="space-y-6">
          {CASES.map((caseItem) => (
            <div key={caseItem.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-5">
                    {/* Header: ID & Similarity */}
                    <div className="flex justify-between items-center mb-5 border-b border-gray-50 pb-4">
                        <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 flex items-center justify-center">
                                <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                    <path className="text-gray-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                    <path className={`${caseItem.similarity >= 90 ? 'text-blue-600' : 'text-blue-400'}`} strokeDasharray={`${caseItem.similarity}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                </svg>
                                <span className="text-xs font-bold text-gray-800">{caseItem.similarity}%</span>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                                    {caseItem.id}
                                </h3>
                                <div className="text-xs text-gray-400">相似度匹配</div>
                            </div>
                        </div>
                        <button className="text-blue-600 text-sm font-medium hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
                            查看完整病历 <ArrowRight size={16} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Left: Key Features & Follow-up */}
                        <div className="lg:col-span-7 space-y-4">
                            <div className="space-y-2">
                                {caseItem.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-start gap-3 text-sm">
                                        <span className="text-gray-400 w-16 shrink-0 text-xs uppercase tracking-wide pt-0.5">{feature.label}</span>
                                        <span className="text-gray-700 font-medium">{feature.value}</span>
                                    </div>
                                ))}
                            </div>
                            
                            <div className={`mt-3 inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium w-full ${
                                caseItem.followUp.status === 'success' ? 'bg-green-50 text-green-700 border border-green-100' :
                                caseItem.followUp.status === 'warning' ? 'bg-orange-50 text-orange-700 border border-orange-100' :
                                'bg-gray-50 text-gray-700'
                            }`}>
                                {caseItem.followUp.status === 'success' && <CheckCircle2 size={16} />}
                                {caseItem.followUp.status === 'warning' && <AlertTriangle size={16} />}
                                <span>随访结果：{caseItem.followUp.text}</span>
                            </div>
                        </div>

                        {/* Right: AI Insight */}
                        <div className="lg:col-span-5 bg-gray-50/80 rounded-lg p-4 border border-gray-100 relative">
                            <div className="flex items-center gap-2 mb-2 text-blue-600">
                                <Sparkles size={14} />
                                <span className="text-xs font-bold uppercase">AI 参考视角</span>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed text-justify">
                                {caseItem.aiInsight}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
          ))}
      </div>

      <div className="mt-12 flex justify-center">
          <button
            onClick={onNext}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-3 text-lg"
          >
            <FileText size={20} className="text-blue-100"/> 
            生成诊疗报告
            <ArrowRight size={20} className="text-blue-200" />
          </button>
      </div>
    </div>
  );
};

export default Step6_SimilarCases;