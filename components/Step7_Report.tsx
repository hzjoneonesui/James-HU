
import React, { useState } from 'react';
import { CheckCircle, Printer, Share2, User, Layers, ShieldAlert, Users, ScanFace, Camera, Monitor } from 'lucide-react';
import { APP_LOGOS, DEMO_CASE_DATA } from '../demoData';
import { PatientImages } from '../types';

interface Props {
  onReset: () => void;
  images: PatientImages;
}

const Step7_Report: React.FC<Props> = ({ onReset, images }) => {
  // Use demo data as fallback if images are missing (e.g. direct nav)
  const displayImages = {
      face: images.face || DEMO_CASE_DATA.face,
      oral: images.oral || DEMO_CASE_DATA.oral,
      panoramic: images.panoramic || DEMO_CASE_DATA.panoramic
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 fade-in pb-32">
      {/* Action Header */}
      <div className="flex justify-between items-center mb-8 no-print">
         <div>
            <h1 className="text-2xl font-normal text-gray-800">修复方案设计报告</h1>
            <p className="text-gray-500 mt-1 text-sm">综合患者信息、影像分析、核心诊断、治疗规划及预后管理</p>
         </div>
         <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-lg transition-all shadow-sm">
                <Printer size={16} /> <span className="text-sm font-medium">打印</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-lg transition-all shadow-sm">
                <Share2 size={16} /> <span className="text-sm font-medium">分享</span>
            </button>
         </div>
      </div>

      {/* Report Paper Container */}
      <div className="bg-white shadow-2xl shadow-gray-300/50 border border-gray-200 min-h-[1200px] relative mx-auto font-sans text-gray-800">
          
          {/* 1. Header Section */}
          <div className="px-12 py-10 border-b-4 border-gray-900 flex justify-between items-end bg-gray-50/30">
              <div>
                  {/* Single Large Hospital Logo */}
                  <img src={APP_LOGOS.logo1} alt="Hospital Logo" className="h-20 object-contain mb-6" />
                  <h2 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">口腔修复综合设计报告</h2>
                  <p className="text-sm text-gray-500 mt-1 uppercase tracking-widest font-medium">Comprehensive Restorative Treatment Plan</p>
              </div>
              <div className="text-right">
                  <div className="bg-gray-900 text-white px-4 py-1.5 rounded text-sm font-mono mb-2 inline-block shadow-sm">ID: P-20251115</div>
                  <div className="space-y-1 mt-2">
                    <p className="text-sm font-medium text-gray-900">日期: <span className="font-mono">2025-12-27</span></p>
                    <p className="text-sm text-gray-500">主治医师: <span className="font-medium text-gray-900">蒋医生</span></p>
                  </div>
              </div>
          </div>

          <div className="p-12 space-y-12">
            
            {/* 2. Patient Info & Diagnosis */}
            <section>
               <div className="flex items-center gap-3 mb-6 pb-2 border-b border-gray-100">
                    <div className="p-1.5 bg-blue-100 text-blue-700 rounded-md"><User size={20} /></div>
                    <h3 className="text-lg font-bold text-gray-900">患者概况与诊断</h3>
               </div>
               
               <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-8 shadow-sm">
                  {/* Basic Info */}
                  <div className="space-y-4 md:col-span-1 border-r border-gray-200 pr-4">
                      <div className="space-y-1">
                          <span className="text-xs text-gray-500 uppercase tracking-wide">患者姓名</span>
                          <div className="font-bold text-gray-900 text-lg">霍女士</div>
                      </div>
                      <div className="space-y-1">
                          <span className="text-xs text-gray-500 uppercase tracking-wide">性别 / 年龄</span>
                          <div className="font-medium text-gray-900">女 / 34岁</div>
                      </div>
                      <div className="space-y-1">
                          <span className="text-xs text-gray-500 uppercase tracking-wide">主诉</span>
                          <div className="font-medium text-gray-900">全口牙咀嚼效率下降数年</div>
                      </div>
                  </div>
                  
                  {/* Diagnosis */}
                  <div className="md:col-span-2 pl-2">
                      <span className="text-xs text-gray-500 uppercase tracking-wide block mb-3">核心诊断</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                          <div className="flex items-start gap-2 text-sm">
                             <span className="text-red-600 font-bold bg-red-50 px-1.5 rounded border border-red-100">1</span> 
                             <span className="font-medium text-gray-800">全口牙列重度磨损 (III级)</span>
                          </div>
                          <div className="flex items-start gap-2 text-sm">
                             <span className="text-red-600 font-bold bg-red-50 px-1.5 rounded border border-red-100">2</span> 
                             <span className="font-medium text-gray-800">牙髓坏死 / 根尖周炎 (多牙)</span>
                          </div>
                          <div className="flex items-start gap-2 text-sm">
                             <span className="text-gray-500 font-bold bg-gray-100 px-1.5 rounded border border-gray-200">3</span> 
                             <span className="text-gray-700">牙列缺损 (37, 47)</span>
                          </div>
                          <div className="flex items-start gap-2 text-sm">
                             <span className="text-gray-500 font-bold bg-gray-100 px-1.5 rounded border border-gray-200">4</span> 
                             <span className="text-gray-700">慢性牙周炎</span>
                          </div>
                      </div>
                  </div>
               </div>
            </section>

            {/* 3. Visual Analysis (Images) */}
            <section>
                <div className="flex items-center gap-3 mb-6 pb-2 border-b border-gray-100">
                    <div className="p-1.5 bg-indigo-100 text-indigo-700 rounded-md"><ScanFace size={20} /></div>
                    <h3 className="text-lg font-bold text-gray-900">影像学评估</h3>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {/* Face */}
                   <div className="group">
                       <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden border border-gray-200 mb-3 relative shadow-sm group-hover:shadow-md transition-shadow">
                           {displayImages.face ? (
                               <img src={displayImages.face} className="w-full h-full object-cover object-top" alt="面部照片" />
                           ) : (
                               <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50">无图像</div>
                           )}
                           <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm flex items-center gap-1">
                               <ScanFace size={10} /> 面部照片
                           </div>
                       </div>
                       <div className="space-y-1">
                           <h4 className="font-bold text-gray-800 text-sm">垂直距离 (VDO) 评估</h4>
                           <p className="text-xs text-red-600 bg-red-50 p-2 rounded border border-red-100">
                               面下1/3高度显著降低，口角下垂，提示咬合垂直距离丧失。
                           </p>
                       </div>
                   </div>

                   {/* Oral */}
                   <div className="group">
                       <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden border border-gray-200 mb-3 relative shadow-sm group-hover:shadow-md transition-shadow">
                           {displayImages.oral ? (
                               <img src={displayImages.oral} className="w-full h-full object-cover" alt="口内照片" />
                           ) : (
                               <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50">无图像</div>
                           )}
                           <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm flex items-center gap-1">
                               <Camera size={10} /> 口内照片
                           </div>
                       </div>
                       <div className="space-y-1">
                           <h4 className="font-bold text-gray-800 text-sm">磨损与缺损评估</h4>
                           <p className="text-xs text-red-600 bg-red-50 p-2 rounded border border-red-100">
                               全口牙列III级重度磨耗，牙本质广泛暴露；37、47缺失。
                           </p>
                       </div>
                   </div>

                   {/* Panoramic */}
                   <div className="group">
                       <div className="aspect-[4/3] bg-gray-900 rounded-lg overflow-hidden border border-gray-200 mb-3 relative shadow-sm group-hover:shadow-md transition-shadow">
                           {displayImages.panoramic ? (
                               <img src={displayImages.panoramic} className="w-full h-full object-contain" alt="全景影像" />
                           ) : (
                               <div className="w-full h-full flex items-center justify-center text-gray-600 bg-gray-800">无图像</div>
                           )}
                           <div className="absolute top-2 left-2 bg-white/20 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm flex items-center gap-1">
                               <Monitor size={10} /> 全景影像
                           </div>
                       </div>
                       <div className="space-y-1">
                           <h4 className="font-bold text-gray-800 text-sm">根尖与牙周评估</h4>
                           <p className="text-xs text-orange-600 bg-orange-50 p-2 rounded border border-orange-100">
                               34根尖低密度影，46根充欠佳；轻度牙槽骨吸收。
                           </p>
                       </div>
                   </div>
               </div>
            </section>

            {/* 4. Sequential Treatment Plan */}
            <section>
                <div className="flex items-center gap-3 mb-8 pb-2 border-b border-gray-100">
                    <div className="p-1.5 bg-blue-100 text-blue-700 rounded-md"><Layers size={20} /></div>
                    <h3 className="text-lg font-bold text-gray-900">治疗方案：可摘式颌垫修复 + 全冠固定修复</h3>
                </div>

                <div className="space-y-6 relative pl-6">
                    <div className="absolute left-[23px] top-6 bottom-6 w-0.5 bg-gray-200"></div>

                    {/* Phase I */}
                    <div className="flex gap-6 relative group">
                         <div className="w-12 h-12 rounded-xl bg-white border-2 border-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm z-10 shrink-0 shadow-sm group-hover:border-gray-400 group-hover:text-gray-800 transition-colors">I</div>
                         <div className="flex-1 bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                             <h4 className="text-base font-bold text-gray-900 mb-3 flex justify-between">
                                 第一阶段：炎症与疾病控制
                                 <span className="text-xs font-normal text-gray-400 uppercase">Phase I</span>
                             </h4>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4 text-sm text-gray-600">
                                 <p><span className="font-semibold text-gray-800">牙体牙髓:</span> 根管治疗 (25,26,34)；再治疗 (46)；充填 (24)</p>
                                 <p><span className="font-semibold text-gray-800">牙周基础:</span> 全口洁治、刮治，控制菌斑牙石</p>
                                 <p className="md:col-span-2"><span className="font-semibold text-gray-800">口腔外科:</span> 拔除36、46残根</p>
                             </div>
                             <div className="mt-3 text-orange-700 text-xs font-medium bg-orange-50 inline-block px-2 py-1 rounded border border-orange-100">
                                 ⚠️ 必须完成根管治疗后方可进行后续修复
                             </div>
                         </div>
                    </div>

                    {/* Phase II */}
                    <div className="flex gap-6 relative group">
                         <div className="w-12 h-12 rounded-xl bg-white border-2 border-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm z-10 shrink-0 shadow-sm group-hover:border-gray-400 group-hover:text-gray-800 transition-colors">II</div>
                         <div className="flex-1 bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                             <h4 className="text-base font-bold text-gray-900 mb-3 flex justify-between">
                                 第二阶段：过渡性治疗与评估
                                 <span className="text-xs font-normal text-gray-400 uppercase">Phase II</span>
                             </h4>
                             <div className="text-sm text-gray-600 space-y-2">
                                 <p><span className="font-semibold text-gray-800">咬合重建过渡:</span> 制作诊断性临时修复体 / 佩戴咬合垫，测试抬高后的垂直距离（VDO），确认颞下颌关节（TMJ）适应性</p>
                             </div>
                             <div className="mt-3 text-blue-700 text-xs font-medium bg-blue-50 inline-block px-2 py-1 rounded border border-blue-100">
                                 ⚠️ 建议观察周期 2-3 个月
                             </div>
                         </div>
                    </div>

                    {/* Phase III */}
                    <div className="flex gap-6 relative group">
                         <div className="w-12 h-12 rounded-xl bg-blue-600 border-2 border-blue-600 text-white flex items-center justify-center font-bold text-sm z-10 shrink-0 shadow-md">III</div>
                         <div className="flex-1 bg-blue-50/40 border border-blue-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                             <h4 className="text-base font-bold text-blue-900 mb-3 flex justify-between">
                                 第三阶段：功能重建 (核心)
                                 <span className="text-xs font-normal text-blue-400 uppercase">Phase III</span>
                             </h4>
                             <div className="space-y-3 text-sm">
                                 <div className="flex gap-2">
                                     <span className="font-bold text-blue-800 w-20 shrink-0">桩核修复</span>
                                     <span className="text-gray-700">16, 15, 14, 25, 26, 36, 34, 46 纤维桩+树脂核</span>
                                 </div>
                                 <div className="flex gap-2">
                                     <span className="font-bold text-blue-800 w-20 shrink-0">冠桥修复</span>
                                     <span className="text-gray-700">17-27, 34-35, 44-45 全冠修复（改善牙列不齐、关闭牙间隙、抬高咬合）</span>
                                 </div>
                                 <div className="flex gap-2">
                                     <span className="font-bold text-blue-800 w-20 shrink-0">缺失修复</span>
                                     <div className="text-gray-700">
                                         <p>36, 37, 46, 47 推荐 <span className="font-semibold">种植义齿修复</span> (功能最佳)</p>
                                         <p className="text-xs text-gray-500 mt-0.5">备选：可摘局部义齿修复 (经济)</p>
                                     </div>
                                 </div>
                             </div>
                         </div>
                    </div>

                    {/* Phase IV */}
                    <div className="flex gap-6 relative group">
                         <div className="w-12 h-12 rounded-xl bg-white border-2 border-green-600 text-green-700 flex items-center justify-center font-bold text-sm z-10 shrink-0 shadow-sm group-hover:bg-green-50 transition-colors">IV</div>
                         <div className="flex-1 bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                             <h4 className="text-base font-bold text-gray-900 mb-3 flex justify-between">
                                 第四阶段：预后管理
                                 <span className="text-xs font-normal text-gray-400 uppercase">Phase IV</span>
                             </h4>
                             <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                                 <li>定期牙周健康维护，建立有效口腔清洁习惯</li>
                                 <li><span className="font-bold text-gray-800">长期佩戴夜磨牙合垫</span>，改变紧咬牙习惯</li>
                                 <li>修复后 1、3、6、12 个月复查，此后每 6-12 个月定期复查</li>
                             </ul>
                         </div>
                    </div>
                </div>
            </section>

            {/* 5. Multidisciplinary & Risks Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Multidisciplinary */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm h-full flex flex-col">
                     <div className="flex items-center gap-2 mb-6 text-purple-700 bg-purple-50 w-fit px-3 py-1.5 rounded-lg border border-purple-100">
                        <Users size={18} />
                        <h3 className="font-bold text-sm uppercase tracking-wider">多学科协作要点</h3>
                     </div>
                     <div className="space-y-4 text-sm flex-1">
                         <div className="flex gap-4 items-start pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                             <span className="font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded text-xs w-20 text-center shrink-0 mt-0.5 border border-gray-200">牙周科</span>
                             <span className="text-gray-600 leading-relaxed">确保牙周健康后再进行复杂修复，重点关注牙龈退缩及牙根暴露情况。</span>
                         </div>
                         <div className="flex gap-4 items-start pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                             <span className="font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded text-xs w-20 text-center shrink-0 mt-0.5 border border-gray-200">正畸科</span>
                             <span className="text-gray-600 leading-relaxed">对于因重度磨损导致咬合空间不足者，可考虑辅助性正畸开辟修复空间。</span>
                         </div>
                         <div className="flex gap-4 items-start pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                             <span className="font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded text-xs w-20 text-center shrink-0 mt-0.5 border border-gray-200">口外科</span>
                             <span className="text-gray-600 leading-relaxed">对伴有严重颞下颌关节病者，需共同制定关节稳定化治疗与修复序列。</span>
                         </div>
                     </div>
                </div>

                {/* Risks */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm h-full flex flex-col">
                     <div className="flex items-center gap-2 mb-6 text-red-700 bg-red-50 w-fit px-3 py-1.5 rounded-lg border border-red-100">
                        <ShieldAlert size={18} />
                        <h3 className="font-bold text-sm uppercase tracking-wider">风险告知与医嘱</h3>
                     </div>
                     <div className="space-y-6 text-sm flex-1">
                         <div className="flex gap-4 items-start">
                             <span className="font-bold text-red-700 bg-red-50 px-3 py-1 rounded text-xs w-20 text-center shrink-0 mt-0.5 border border-red-100">风险告知</span>
                             <ul className="list-disc list-outside text-gray-600 space-y-2 ml-4 leading-relaxed">
                                 <li><span className="font-medium text-gray-900">36, 46 根管再治疗风险：</span> 根尖病变范围较大，冠方缺损近根分叉，存在远期根折风险。</li>
                                 <li><span className="font-medium text-gray-900">适应性风险：</span> 全口咬合重建后，关节及肌肉需 2-3 个月适应期。</li>
                             </ul>
                         </div>
                         <div className="flex gap-4 items-start pt-4 border-t border-gray-100">
                             <span className="font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded text-xs w-20 text-center shrink-0 mt-0.5 border border-blue-100">核心医嘱</span>
                             <ul className="list-disc list-outside text-gray-600 space-y-2 ml-4 leading-relaxed">
                                 <li><span className="font-medium text-gray-900">夜磨牙防护：</span> 务必<strong className="text-gray-800 underline decoration-gray-300">终身佩戴</strong>夜磨牙垫，防止修复体崩瓷及牙根折裂。</li>
                                 <li><span className="font-medium text-gray-900">复诊执行：</span> 严格遵守 1、3、6、12 个