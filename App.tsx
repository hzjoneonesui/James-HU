
import React, { useState } from 'react';
import { Step, PatientImages } from './types';
import Step1_InfoEntry from './components/Step1_InfoEntry';
import Step2_Analysis from './components/Step2_Analysis';
import Step3_ToDo from './components/Step3_ToDo';
import Step4_Diagnosis from './components/Step4_Diagnosis';
import Step5_QnA from './components/Step5_QnA';
import Step6_SimilarCases from './components/Step6_SimilarCases';
import Step7_Report from './components/Step7_Report';
import { APP_LOGOS } from './demoData';
import { Loader2, Database, BrainCircuit, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  // Track the furthest step reached to allow "rewind" but prevent "fast forward" into empty states
  const [furthestStep, setFurthestStep] = useState<Step>(Step.InfoEntry);
  const [currentStep, setCurrentStep] = useState<Step>(Step.InfoEntry);
  
  // Loading State
  const [isProcessing, setIsProcessing] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  
  // State to hold user uploaded images - Lifted state ensures data persists on navigation
  const [patientImages, setPatientImages] = useState<PatientImages>({
    face: null,
    oral: null,
    panoramic: null,
    cbct: null,
    lateral: null,
    periapical: null,
    oralScan: null,
    faceScan: null
  });

  const updateStep = (newStep: Step) => {
    setCurrentStep(newStep);
    if (newStep > furthestStep) {
      setFurthestStep(newStep);
    }
    window.scrollTo(0, 0);
  };

  const handleNextWithTransition = () => {
      // Transition from Step 1 -> 2 (Analysis)
      if (currentStep === Step.InfoEntry) {
          setLoadingText("正在进行多模态影像智能分析...");
          setIsProcessing(true);
          setTimeout(() => {
              setIsProcessing(false);
              updateStep(Step.ImageAnalysis);
          }, 2000);
          return;
      }

      // Transition from Step 3 -> 4 (Planning)
      if (currentStep === Step.ToDoPrompts) {
          setLoadingText("正在综合临床数据生成治疗规划...");
          setIsProcessing(true);
          setTimeout(() => {
              setIsProcessing(false);
              updateStep(Step.DiagnosisPlan);
          }, 2500);
          return;
      }

      // Default next step
      if (currentStep < Step.ReportGeneration) {
          updateStep(currentStep + 1);
      }
  };
  
  const prevStep = () => {
    if (currentStep > Step.InfoEntry) {
        updateStep(currentStep - 1);
    }
  }

  const goToStep = (step: Step) => {
      if (step <= furthestStep + 1 && !isProcessing) {
          setCurrentStep(step);
          window.scrollTo(0, 0);
      }
  };

  const reset = () => {
    setCurrentStep(Step.InfoEntry);
    setFurthestStep(Step.InfoEntry);
    setPatientImages({ 
      face: null, 
      oral: null, 
      panoramic: null,
      cbct: null,
      lateral: null,
      periapical: null,
      oralScan: null,
      faceScan: null
    });
    window.scrollTo(0, 0);
  };

  const renderStep = () => {
    switch (currentStep) {
      case Step.InfoEntry:
        return (
          <Step1_InfoEntry 
            onNext={handleNextWithTransition} 
            images={patientImages} 
            setImages={setPatientImages} 
          />
        );
      case Step.ImageAnalysis:
        return (
          <Step2_Analysis 
            onNext={handleNextWithTransition} 
            images={patientImages} 
          />
        );
      case Step.ToDoPrompts:
        return <Step3_ToDo onNext={handleNextWithTransition} />;
      case Step.DiagnosisPlan:
        return <Step4_Diagnosis onNext={handleNextWithTransition} />;
      case Step.DecisionSupport:
        return <Step5_QnA onNext={handleNextWithTransition} />;
      case Step.SimilarCases:
        return <Step6_SimilarCases onNext={handleNextWithTransition} />;
      case Step.ReportGeneration:
        return <Step7_Report onReset={reset} images={patientImages} />;
      default:
        return <div>Error: Unknown Step</div>;
    }
  };

  // Progress indicator logic
  const steps = [
      { id: Step.InfoEntry, label: '病例录入' },
      { id: Step.ImageAnalysis, label: '智能分析' },
      { id: Step.ToDoPrompts, label: '临床检查' },
      { id: Step.DiagnosisPlan, label: '治疗规划' },
      { id: Step.DecisionSupport, label: '辅助决策' },
      { id: Step.SimilarCases, label: '病例检索' },
      { id: Step.ReportGeneration, label: '诊疗报告' },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 font-sans flex flex-col relative">
      
      {/* Minimalist Loading Overlay */}
      {isProcessing && (
          <div className="fixed inset-0 z-[100] bg-white/60 backdrop-blur-sm flex items-center justify-center fade-in transition-all duration-300">
              <div className="bg-white px-8 py-6 rounded-2xl shadow-2xl border border-gray-100 flex items-center gap-4 max-w-sm w-full mx-4">
                  <div className="relative shrink-0">
                      <div className="w-10 h-10 border-3 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                          <Sparkles size={12} className="text-blue-600 animate-pulse" />
                      </div>
                  </div>
                  <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-gray-800 truncate">{loadingText}</h3>
                      <p className="text-xs text-gray-400 mt-0.5 animate-pulse">AI Engine Processing...</p>
                  </div>
              </div>
          </div>
      )}

      {/* Top Navigation Bar - Interactive for "Time Machine" navigation */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm transition-all">
        {/* Increased height to h-20 (80px) to accommodate larger logos */}
        <div className="max-w-[1600px] mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* Logo Area - Configurable via demoData.ts */}
          <div className="flex items-center gap-6 cursor-pointer hover:opacity-90 transition-opacity" onClick={() => goToStep(Step.InfoEntry)}>
             {/* Logo Slot 1 - Increased size */}
             <img src={APP_LOGOS.logo1} alt="Logo 1" className="h-14 object-contain" />
             
             {/* Visual Separator - Increased size */}
             <div className="h-10 w-px bg-gray-300 mx-1"></div>

             {/* Logo Slot 2 - Increased size */}
             <img src={APP_LOGOS.logo2} alt="Logo 2" className="h-12 object-contain" />
          </div>
          
          {/* Stepper Navigation */}
          <div className="hidden xl:flex items-center gap-1 text-sm font-medium text-gray-500 overflow-x-auto no-scrollbar">
             {steps.map((s) => {
                 const isVisited = s.id <= furthestStep;
                 const isActive = currentStep === s.id;
                 const isClickable = s.id <= furthestStep + 1;

                 return (
                    <button 
                        key={s.id}
                        onClick={() => isClickable && goToStep(s.id)}
                        disabled={!isClickable || isProcessing}
                        className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap flex items-center gap-2 ${
                            isActive 
                                ? 'bg-blue-50 text-blue-700 font-bold shadow-inner' 
                                : isVisited 
                                    ? 'text-gray-700 hover:bg-gray-100 hover:text-blue-600' 
                                    : 'text-gray-300 cursor-not-allowed'
                        }`}
                    >
                        <span className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] ${isActive ? 'bg-blue-600 text-white' : isVisited ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
                            {s.id}
                        </span>
                        {s.label}
                    </button>
                 );
             })}
          </div>

          <div className="flex items-center gap-4">
             {currentStep > Step.InfoEntry && (
                 <button onClick={prevStep} disabled={isProcessing} className="text-gray-500 hover:text-gray-900 text-sm font-medium hidden md:flex items-center gap-1 transition-colors disabled:opacity-50">
                     <span>←</span> 回退查看
                 </button>
             )}
             <div className="text-xs text-gray-400 font-mono bg-gray-50 px-2 py-1 rounded border border-gray-100">
                Step {currentStep} / 7
             </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="h-0.5 w-full bg-gray-100">
           <div 
             className="h-full bg-blue-600 transition-all duration-500 ease-out" 
             style={{ width: `${((currentStep) / 7) * 100}%` }}
           ></div>
        </div>
      </div>

      {/* Main Content Area */}
      {/* Dynamic padding: Remove top padding for Step 1 to allow full-bleed background */}
      <main className={`flex-1 ${currentStep === Step.InfoEntry ? 'p-0' : 'py-8'}`}>
        {renderStep()}
      </main>
    </div>
  );
};

export default App;
