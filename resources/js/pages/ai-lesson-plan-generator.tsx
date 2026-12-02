import { buildLessonPlanFramework, createLessonPlanMetadata, fetchBoards, fetchGradesByBoard, fetchSubjectsByBoardAndGrade, finalizeLessonPlanMetadata, getFinalizeLessonPlanMetadataStatus, getLessonPlanMetadataById, pollUntilCompleted } from '@/api/action';
import { useLoginMutation } from '@/api/loginMutation';
import Footer from '@/components/Footer';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layout/AppLayout';
import { useAuthStore } from '@/store/auth-store';
import { useAuthStore as useUserAuthStore } from '@/store/authStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from '@inertiajs/react';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
    AlertCircle,
    BookOpen,
    Check,
    CheckCircle,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronUp,
    Clock,
    FileEdit,
    FileText,
    GraduationCap,
    Layers,
    Lightbulb,
    Loader2,
    LucideIcon,
    PenTool,
    Plus,
    SlidersHorizontal,
    Sparkle,
    Sparkles,
    Star,
    Wand2,
    X
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// const lessonPlanSchema = z.object({
//     board: z.string().min(1, "Please select an education board"),
//     grade: z.string().min(1, "Please select a grade level"),
//     subject: z.string().min(1, "Please select a subject"),
//     topic: z.string().min(3, "Topic must be at least 3 characters"),
//     duration: z.number().min(15, "Minimum duration is 15 minutes").max(120, "Maximum duration is 120 minutes"),
//     image: z.instanceof(File).optional().nullable()
// });

const lessonPlanSchema = z.object({
    board: z.string().min(1, "Please select an education board").max(100),
    grade: z.string().min(1, "Please select a grade level").max(100),
    subject: z.string().min(1, "Please select a subject").max(100),
    topic: z.string()
        .min(3, "Topic must be at least 3 characters")
        .max(255, "Topic must be under 255 characters to ensure quality AI generation"),
    duration: z.number().min(15, "Minimum duration is 15 minutes").max(120, "Maximum duration is 120 minutes"),
    image: z.instanceof(File).optional().nullable()
});


const DEFAULT_BOARD_ID = "087c80b0-ac25-40ee-8657-28b694882ba8";

type LessonPlanFormData = z.infer<typeof lessonPlanSchema>;

interface Board {
    id: string;
    name: string;
}

interface Grade {
    id: string;
    name: string;
}

interface Subject {
    id: string;
    name: string;
}

interface SubjectMatter {
    topics_to_be_covered: {
        topic: {
            ai_recommendations: string[];
            additional_recommendations: string[];
        }
    };
    key_concepts_and_subconcepts: {
        concepts: {
            ai_recommendations: string[];
            additional_recommendations: string[];
        }
    };
    prerequisite_knowledge: {
        prerequisite: {
            ai_recommendations: string[];
            additional_recommendations: string[];
        }
    };
}

interface LearningStandards {
    learning_outcomes: {
        outcomes: {
            ai_recommendations: string[];
            additional_recommendations: string[];
        }
    };
    smart_learning_objectives: {
        objects: {
            ai_recommendations: string[];
            additional_recommendations: string[];
        }
    };
    competencies: {
        competency_list: Array<{
            name: string;
            description: string;
        }>;
    };
}

interface MetadataResponse {
    data: {
        id: string;
        subject_matter: SubjectMatter;
        learning_standards: LearningStandards;
    };
}

type Step = 'basic-info' | 'subject-selection';

export const FullScreenLoader = () => (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
        <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center min-w-[300px]">
                    <Loader2 className="w-8 h-8 text-[var(--wwf-primary)] animate-spin mx-auto mb-4" />
                    <p className="text-lg font-semibold text-gray-800">Generating Lesson Plan</p>
                    <p className="text-sm text-gray-600 mt-2">This may take a few moments...</p>
                    <div className="flex justify-center mt-4 space-x-1">
                        <div className="w-2 h-2 bg-[var(--wwf-primary)] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-[var(--wwf-primary)] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-[var(--wwf-primary)] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const Hero = () => {
    return (
        <section className="relative w-full overflow-hidden bg-[#f8fafc]">
            <div className="absolute inset-0 bg-[radial-gradient(at_top_left,_#f36c4210_0%,_transparent_50%),_radial-gradient(at_top_right,_#f36c4220_0%,_transparent_50%),_radial-gradient(at_bottom_left,_#f36c4215_0%,_transparent_50%),_radial-gradient(at_bottom_right,_#f36c4205_0%,_transparent_50%)]"></div>
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-10 left-10 w-32 h-32 bg-[#f36c42] rounded-full opacity-[0.06] animate-float-slow blur-xl"></div>
                <div className="absolute bottom-20 right-10 w-56 h-56 bg-[#f36c42] rounded-full opacity-[0.06] animate-float-medium blur-xl"></div>
                <div className="absolute top-[20%] right-[15%] w-16 h-16 border-4 border-[#f36c42]/20 rounded-xl rotate-12 animate-float-fast"></div>
                <div className="absolute bottom-[30%] left-[10%] w-20 h-20 border-8 border-orange-200/30 rounded-full animate-float-medium"></div>
                <div className="absolute top-[15%] left-[25%] w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[26px] border-b-[#f36c42]/20 rotate-45 animate-float-slow"></div>
                <div className="absolute right-[5%] bottom-[10%] grid grid-cols-4 gap-3 opacity-20 animate-float-slow">
                    {[...Array(16)].map((_, i) => (
                        <div key={i} className="w-1.5 h-1.5 bg-[#f36c42] rounded-full"></div>
                    ))}
                </div>
                <div className="grid-pattern absolute inset-0 opacity-[0.03]"></div>
            </div>
            <div className="py-12 sm:py-18 md:py-24 flex flex-col items-center justify-center text-center px-4 relative z-10">
                <div className="relative z-10 max-w-4xl mx-auto animate-fade-in-up">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm border border-slate-200/50 custom-border-slate-200 text-[var(--wwf-primary)] font-bold text-xs tracking-wide uppercase">
                        <Sparkles size={14} />
                        <span>AI Lesson Planner</span>
                    </div>
                    <h1 className="text-4xl font-wwf md:text-7xl text-slate-900 leading-snug mb-2">
                        Plan Your{' '}<span className="text-[var(--wwf-secondry)]">Instantly</span>{' '}with Ease and Care
                    </h1>
                    <p className="text-lg sm:text-xl text-slate-600 mx-auto leading-relaxed">
                        Create structured, curriculum-aligned lesson plans and worksheets in minutes using the AI-powered lesson plan builder. Enter your classroom needs and generate a plan you can review, adapt, and use.
                    </p>
                </div>
            </div>
        </section>
    );
};

const CardTitle = ({ title, icon: Icon, required = false }: { title: string, icon?: LucideIcon, required?: boolean }) => (
    <div className="flex items-center gap-3 mb-2 pb-4 border-b border-slate-100">
        {Icon && <div className="p-2 bg-orange-50 rounded-lg text-[var(--wwf-primary)]"><Icon size={20} /></div>}
        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            {title}
            {required && <span className="text-black text-xs bg-gray-200 px-2 py-0.5 rounded-full">Required</span>}
        </h3>
    </div>
);

const ErrorMessage = ({ message }: { message?: string }) => {
    if (!message) return null;
    return (
        <div className="mt-2 flex items-center gap-1 text-red-500 text-sm">
            <AlertCircle size={14} />
            <span>{message}</span>
        </div>
    );
};

const StepIndicator = ({ currentStep }: { currentStep: Step }) => {
    const steps = [
        { id: 'basic-info', label: 'Basic Information', number: 1 },
        { id: 'subject-selection', label: 'Subject Details', number: 2 }
    ];

    return (
        <div className="mb-12">
            <div className="flex items-center justify-center">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        <div className="flex flex-col sm:flex-row text-center sm:text-start gap-3 sm:gap-0 items-center">
                            <div className={`
                                flex items-center justify-center size-8 sm:size-10 md:size-12 rounded-full font-bold sm:text-lg transition-all duration-300
                                ${currentStep === step.id
                                    ? 'bg-[var(--wwf-primary)] text-white shadow-lg scale-110 border-2 border-[var(--wwf-primary)]'
                                    : step.number < steps.findIndex(s => s.id === currentStep) + 1
                                        ? 'bg-green-100 text-green-600 border-2 border-green-200'
                                        : 'bg-slate-100 text-slate-400 border-2 border-slate-200 custom-border-slate-200'
                                }
                            `}>
                                {step.number}
                            </div>
                            <div className="sm:ml-4">
                                <p className="text-xs sm:text-sm text-slate-500 font-medium">Step {step.number}</p>
                                <p className={`font-bold ${currentStep === step.id ? 'text-slate-900' : 'text-slate-400'}`}>
                                    {step.label}
                                </p>
                            </div>
                        </div>
                        {index < steps.length - 1 && (
                            <div className={`
                                w-16 sm:w-24 h-1 mx-3 sm:mx-6 transition-all duration-300
                                ${step.number < steps.findIndex(s => s.id === currentStep) + 1
                                    ? 'bg-green-400'
                                    : 'bg-slate-200'
                                }
                            `} />
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

const RecommendationItem = ({
    item,
    isSelected,
    onToggle,
    type = 'ai',
    index
}: {
    item: string;
    isSelected: boolean;
    onToggle: () => void;
    type?: 'ai' | 'additional';
    index: number;
}) => {
    return (
        <div
            className={`
                group relative p-4 rounded-xl transition-all duration-200 cursor-pointer mb-2
                ${isSelected
                    ? 'bg-gradient-to-r from-[var(--wwf-primary)]/10 to-orange-50 border-2 border-[var(--wwf-primary)]/30'
                    : 'bg-white border-2 border-slate-100 hover:border-slate-200 custom-border-slate-100 hover:bg-slate-50/50'
                }
            `}
            onClick={onToggle}
        >
            <div className="flex items-start gap-3">
                <div className={`
                    flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 mt-1
                    ${isSelected
                        ? 'bg-[var(--wwf-primary)] border-[var(--wwf-primary)] scale-110'
                        : 'border-slate-300 group-hover:border-slate-400'
                    }
                `}>
                    {isSelected && (
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                            <p className="text-sm text-slate-800 font-medium leading-relaxed">
                                {index + 1}. {item}
                            </p>
                        </div>

                        <div className={`
                            px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 shrink-0
                            ${type === 'ai'
                                ? 'bg-blue-100 text-blue-700 border border-blue-200'
                                : 'bg-amber-100 text-amber-700 border border-amber-200'
                            }
                        `}>
                            {type === 'ai' ? (
                                <>
                                    <Sparkle size={10} className="fill-current" />
                                    AI
                                </>
                            ) : (
                                <>
                                    <Lightbulb size={10} className="fill-current" />
                                    Suggestion
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CompetencyItem = ({
    competency,
    isSelected,
    onToggle,
    index
}: {
    competency: { name: string; description: string };
    isSelected: boolean;
    onToggle: () => void;
    index: number;
}) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            className={`
                group relative p-4 rounded-xl transition-all duration-200 cursor-pointer mb-2
                ${isSelected
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200'
                    : 'bg-white border-2 border-slate-100 hover:border-slate-200 custom-border-slate-100 hover:bg-slate-50/50'
                }
            `}
            onClick={onToggle}
        >
            <div className="flex items-start gap-3">
                <div className={`
                    flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 mt-1
                    ${isSelected
                        ? 'bg-green-500 border-green-500 scale-110'
                        : 'border-slate-300 custom-border-slate-300 group-hover:border-slate-400'
                    }
                `}>
                    {isSelected && (
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="px-2 py-0.5 bg-slate-900 text-white text-xs font-bold rounded">
                                    {competency.name}
                                </span>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsExpanded(!isExpanded);
                                    }}
                                    className="text-xs text-slate-500 hover:text-slate-700 font-medium flex items-center gap-1"
                                >
                                    {isExpanded ? (
                                        <>
                                            <ChevronUp size={12} />
                                            Hide details
                                        </>
                                    ) : (
                                        <>
                                            <ChevronDown size={12} />
                                            Show details
                                        </>
                                    )}
                                </button>
                            </div>

                            {isExpanded && (
                                <div className="mt-2">
                                    <p className="text-sm text-slate-700 leading-relaxed">
                                        {competency.description}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SelectionCard = ({
    title,
    aiRecommendations = [],
    additionalRecommendations = [],
    selectedItems,
    onToggle,
    customItems,
    onAddCustom,
    onRemoveCustom,
    type = 'default',
    competencyList = []
}: {
    title: string;
    aiRecommendations?: string[];
    additionalRecommendations?: string[];
    selectedItems: string[];
    onToggle: (item: string) => void;
    customItems: string[];
    onAddCustom: (item: string) => void;
    onRemoveCustom: (index: number) => void;
    type?: 'default' | 'competency';
    competencyList?: Array<{ name: string; description: string }>;
}) => {
    const [customInput, setCustomInput] = useState('');
    const [showAddInput, setShowAddInput] = useState(false);

    const handleAddCustom = () => {
        if (customInput.trim()) {
            onAddCustom(customInput.trim());
            setCustomInput('');
            setShowAddInput(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 custom-border-slate-200 hover:shadow-md transition-all duration-300 group mb-6">
            <div className="p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                    <div className="p-2 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg text-[var(--wwf-primary)]">
                        {type === 'competency' ? <GraduationCap className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                        <p className="text-sm text-slate-600 mt-1">
                            {type === 'competency'
                                ? 'Select curriculum competencies students will develop'
                                : `Select items to include in your lesson plan`
                            }
                        </p>
                    </div>
                </div>

                {/* All recommendations in one continuous list */}
                <div className="space-y-3">
                    {/* AI Recommendations */}
                    {aiRecommendations.length > 0 && (
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 mb-2">
                                <Sparkle className="w-4 h-4 text-blue-600" />
                                <h4 className="font-semibold text-slate-800">AI Recommendations</h4>
                            </div>
                            {aiRecommendations.map((item, index) => (
                                <RecommendationItem
                                    key={`ai-${index}`}
                                    item={item}
                                    isSelected={selectedItems.includes(item)}
                                    onToggle={() => onToggle(item)}
                                    type="ai"
                                    index={index}
                                />
                            ))}
                        </div>
                    )}

                    {/* Additional Recommendations */}
                    {additionalRecommendations.length > 0 && (
                        <div className="space-y-2 mt-4">
                            <div className="flex items-center gap-2 mb-2">
                                <Lightbulb className="w-4 h-4 text-amber-600" />
                                <h4 className="font-semibold text-slate-800">Additional Suggestions</h4>
                            </div>
                            {additionalRecommendations.map((item, index) => (
                                <RecommendationItem
                                    key={`additional-${index}`}
                                    item={item}
                                    isSelected={selectedItems.includes(item)}
                                    onToggle={() => onToggle(item)}
                                    type="additional"
                                    index={index}
                                />
                            ))}
                        </div>
                    )}

                    {/* Competency List */}
                    {type === 'competency' && competencyList.length > 0 && (
                        <div className="space-y-2 mt-4">
                            <div className="flex items-center gap-2 mb-2">
                                <GraduationCap className="w-4 h-4 text-green-600" />
                                <h4 className="font-semibold text-slate-800">Curriculum Competencies</h4>
                            </div>
                            {competencyList.map((competency, index) => (
                                <CompetencyItem
                                    key={`competency-${index}`}
                                    competency={competency}
                                    isSelected={selectedItems.includes(competency.name)}
                                    onToggle={() => onToggle(competency.name)}
                                    index={index}
                                />
                            ))}
                        </div>
                    )}

                    {/* Custom Items */}
                    {(customItems.length > 0 || showAddInput) && (
                        <div className="pt-4 border-t border-slate-100 mt-4">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                    <Plus size={14} />
                                    Custom Items
                                </h4>
                                <button
                                    type="button"
                                    onClick={() => setShowAddInput(true)}
                                    className="text-sm text-[var(--wwf-primary)] hover:text-[var(--wwf-primary-dark)] font-medium bg-[var(--wwf-primary)]/10 hover:bg-[var(--wwf-primary)]/20 px-3 py-1.5 rounded-lg transition-colors"
                                >
                                    Add Custom
                                </button>
                            </div>

                            {showAddInput && (
                                <div className="mb-3 p-3 bg-slate-50 rounded-xl border border-slate-200 custom-border-slate-200">
                                    <div className="flex gap-2 mb-2">
                                        <input
                                            type="text"
                                            value={customInput}
                                            onChange={(e) => setCustomInput(e.target.value)}
                                            placeholder="Enter custom item..."
                                            className="flex-1 px-3 py-2 text-sm border border-slate-300 custom-border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] bg-white"
                                            onKeyPress={(e) => e.key === 'Enter' && handleAddCustom()}
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAddCustom}
                                            className="px-4 py-2 bg-[var(--wwf-primary)] text-white text-sm font-medium rounded-lg hover:bg-[var(--wwf-primary-dark)] transition-colors shadow-sm"
                                        >
                                            Add
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowAddInput(false);
                                                setCustomInput('');
                                            }}
                                            className="px-3 py-2 border border-slate-300 custom-border-slate-300 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-2">
                                {customItems.map((item, index) => (
                                    <div
                                        key={`custom-${index}`}
                                        className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-orange-50/50 to-amber-50/50 border border-orange-100"
                                    >
                                        <div className="flex items-center gap-3 flex-1">
                                            <div className={`
                                                flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
                                                ${selectedItems.includes(item)
                                                    ? 'bg-[var(--wwf-primary)] border-[var(--wwf-primary)]'
                                                    : 'border-orange-300'
                                                }
                                            `}>
                                                {selectedItems.includes(item) && (
                                                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                                )}
                                            </div>
                                            <p
                                                className="text-sm text-slate-800 font-medium cursor-pointer flex-1"
                                                onClick={() => onToggle(item)}
                                            >
                                                {item}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => onRemoveCustom(index)}
                                            className="ml-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Add Custom Button when no custom items */}
                {customItems.length === 0 && !showAddInput && (
                    <div className="pt-4 border-t border-slate-100 mt-4">
                        <button
                            type="button"
                            onClick={() => setShowAddInput(true)}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm text-[var(--wwf-primary)] hover:text-[var(--wwf-primary-dark)] font-medium bg-[var(--wwf-primary)]/5 hover:bg-[var(--wwf-primary)]/10 rounded-lg border border-dashed border-[var(--wwf-primary)]/30 transition-colors"
                        >
                            <Plus size={16} />
                            Add Custom Item
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default function AiLessonPlanGenerator() {
    const { token } = useAuthStore();
    const { user } = useUserAuthStore();
    const authUserId = user?.id;
    const [currentStep, setCurrentStep] = useState<Step>('basic-info');
    const [lessonPlanId, setLessonPlanId] = useState<string | null>(null);
    const [metadata, setMetadata] = useState<MetadataResponse['data'] | null>(null);
    const [isLoadingMetadata, setIsLoadingMetadata] = useState(false);

    // State for selected items
    const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
    const [customTopics, setCustomTopics] = useState<string[]>([]);

    const [selectedConcepts, setSelectedConcepts] = useState<string[]>([]);
    const [customConcepts, setCustomConcepts] = useState<string[]>([]);

    const [selectedPrerequisites, setSelectedPrerequisites] = useState<string[]>([]);
    const [customPrerequisites, setCustomPrerequisites] = useState<string[]>([]);

    const [selectedOutcomes, setSelectedOutcomes] = useState<string[]>([]);
    const [customOutcomes, setCustomOutcomes] = useState<string[]>([]);

    const [selectedObjectives, setSelectedObjectives] = useState<string[]>([]);
    const [customObjectives, setCustomObjectives] = useState<string[]>([]);

    const [selectedCompetencies, setSelectedCompetencies] = useState<string[]>([]);
    const [customCompetencies, setCustomCompetencies] = useState<string[]>([]);

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors, isValid, isSubmitting }
    } = useForm<LessonPlanFormData>({
        resolver: zodResolver(lessonPlanSchema),
        defaultValues: {
            board: DEFAULT_BOARD_ID,
            grade: "",
            subject: "",
            topic: "",
            duration: 45,
            image: null
        },
        mode: "onChange"
    });

    const formData = watch();
    const login = useLoginMutation();

    const { data: boards = [], isLoading: boardsLoading } = useQuery({
        queryKey: ["boards"],
        queryFn: fetchBoards,
        enabled: !!token,
        staleTime: 24 * 60 * 60_000,
        gcTime: 24 * 60 * 60_000,
        refetchOnWindowFocus: false,
    });

    const { data: grades = [], isLoading: gradesLoading } = useQuery({
        queryKey: ["grades", formData.board],
        queryFn: () => fetchGradesByBoard(formData.board),
        enabled: !!formData.board && !!token,
        staleTime: 24 * 60 * 60_000,
        gcTime: 24 * 60 * 60_000,
        refetchOnWindowFocus: false,
    });

    const { data: subjects = [], isLoading: subjectsLoading } = useQuery({
        queryKey: ["subjects", formData.board, formData.grade],
        queryFn: () =>
            fetchSubjectsByBoardAndGrade(formData.board, formData.grade),
        enabled: !!formData.board && !!formData.grade && !!token,
        staleTime: 24 * 60 * 60_000,
        gcTime: 24 * 60 * 60_000,
        refetchOnWindowFocus: false,
    });

    useEffect(() => {
        if (boards.length === 1) {
            setValue("board", boards[0].id, { shouldValidate: true });
        }
    }, [boards, setValue]);

    const createLessonMutation = useMutation({
        mutationFn: createLessonPlanMetadata,
        onSuccess: async (initResponse) => {
            try {
                const lessonPlanId = initResponse?.detail?.[0]?.id;
                if (!lessonPlanId) {
                    throw new Error("Lesson Plan ID missing from metadata init response");
                }

                setLessonPlanId(lessonPlanId);
                setIsLoadingMetadata(true);

                // 1️⃣ Poll metadata generation
                const metadataResponse = await pollUntilCompleted(() =>
                    getLessonPlanMetadataById(lessonPlanId)
                );

                setMetadata(metadataResponse.data);
                setCurrentStep('subject-selection');
                setIsLoadingMetadata(false);
                setNavigationLock(false);
            } catch (error) {
                console.error("Failed to load metadata:", error);
                setIsLoadingMetadata(false);
                setNavigationLock(false);
            }
        },
    });

    const finalizeMutation = useMutation({
        mutationFn: async () => {
            if (!lessonPlanId || !metadata) {
                throw new Error("Missing lesson plan ID or metadata");
            }

            // Prepare subject_matter with selected items
            const subject_matter = {
                topics_to_be_covered: {
                    topic: {
                        ai_recommendations: metadata.subject_matter?.topics_to_be_covered?.topic?.ai_recommendations || [],
                        additional_recommendations: [
                            ...selectedTopics.filter(item =>
                                metadata.subject_matter?.topics_to_be_covered?.topic?.ai_recommendations?.includes(item) ||
                                metadata.subject_matter?.topics_to_be_covered?.topic?.additional_recommendations?.includes(item)
                            ),
                            ...customTopics
                        ]
                    }
                },
                key_concepts_and_subconcepts: {
                    concepts: {
                        ai_recommendations: metadata.subject_matter?.key_concepts_and_subconcepts?.concepts?.ai_recommendations || [],
                        additional_recommendations: [
                            ...selectedConcepts.filter(item =>
                                metadata.subject_matter?.key_concepts_and_subconcepts?.concepts?.ai_recommendations?.includes(item) ||
                                metadata.subject_matter?.key_concepts_and_subconcepts?.concepts?.additional_recommendations?.includes(item)
                            ),
                            ...customConcepts
                        ]
                    }
                },
                prerequisite_knowledge: {
                    prerequisite: {
                        ai_recommendations: metadata.subject_matter?.prerequisite_knowledge?.prerequisite?.ai_recommendations || [],
                        additional_recommendations: [
                            ...selectedPrerequisites.filter(item =>
                                metadata.subject_matter?.prerequisite_knowledge?.prerequisite?.ai_recommendations?.includes(item) ||
                                metadata.subject_matter?.prerequisite_knowledge?.prerequisite?.additional_recommendations?.includes(item)
                            ),
                            ...customPrerequisites
                        ]
                    }
                }
            };

            // Prepare learning_standards with selected items
            const learning_standards = {
                learning_outcomes: {
                    outcomes: {
                        ai_recommendations: metadata.learning_standards?.learning_outcomes?.outcomes?.ai_recommendations || [],
                        additional_recommendations: [
                            ...selectedOutcomes.filter(item =>
                                metadata.learning_standards?.learning_outcomes?.outcomes?.ai_recommendations?.includes(item) ||
                                metadata.learning_standards?.learning_outcomes?.outcomes?.additional_recommendations?.includes(item)
                            ),
                            ...customOutcomes
                        ]
                    }
                },
                smart_learning_objectives: {
                    objects: {
                        ai_recommendations: metadata.learning_standards?.smart_learning_objectives?.objects?.ai_recommendations || [],
                        additional_recommendations: [
                            ...selectedObjectives.filter(item =>
                                metadata.learning_standards?.smart_learning_objectives?.objects?.ai_recommendations?.includes(item) ||
                                metadata.learning_standards?.smart_learning_objectives?.objects?.additional_recommendations?.includes(item)
                            ),
                            ...customObjectives
                        ]
                    }
                },
                competencies: {
                    competency_list: [
                        ...(metadata.learning_standards?.competencies?.competency_list?.filter(comp =>
                            selectedCompetencies.includes(comp.name)
                        ) || []),
                        ...customCompetencies.map(name => ({
                            name,
                            description: `Custom competency: ${name}`
                        }))
                    ]
                }
            };

            // 2️⃣ Finalize metadata
            await finalizeLessonPlanMetadata(lessonPlanId, {
                subject_matter,
                learning_standards,
            });

            // 3️⃣ Poll finalize metadata
            const finalizedMeta = await pollUntilCompleted(() =>
                getFinalizeLessonPlanMetadataStatus(lessonPlanId)
            );

            const alignment = finalizedMeta.data?.alignment;
            if (!alignment) {
                throw new Error("Alignment missing");
            }

            // 4️⃣ Build instructional framework
            const frameworkResponse = await buildLessonPlanFramework(
                lessonPlanId,
                { alignment }
            );

            const finalLessonId = frameworkResponse?.data?.id ?? lessonPlanId;
            return finalLessonId;
        },
        onSuccess: (finalLessonId) => {
            router.visit(`/ai-lesson-plan-generator-result/${finalLessonId}`);
        },
        onError: (error) => {
            setNavigationLock(false);
            console.error("Failed to finalize lesson plan:", error);
        }
    });

    useEffect(() => {
        if (!token && !login.isPending) {
            login.mutate();
        }
    }, [token]);


    const [navigationLock, setNavigationLock] = useState(false);

    const isBusy =
        navigationLock ||
        createLessonMutation.isPending ||
        finalizeMutation.isPending ||
        isLoadingMetadata;
    const onSubmitStep1 = (data: LessonPlanFormData) => {
        if (navigationLock) return;

        setNavigationLock(true);
        const formData = new FormData();

        formData.append("board", data.board);
        formData.append("grade", data.grade);
        formData.append("subject", data.subject);
        formData.append("topic", data.topic);
        formData.append("duration", data.duration.toString());

        const selectedBoard = boards.find((b: Board) => b.id === data.board)?.name || data.board;
        const selectedGrade = grades.find((g: Grade) => g.id === data.grade)?.name || data.grade;
        const selectedSubject = subjects.find((s: Subject) => s.id === data.subject)?.name || data.subject;

        formData.append("board_name", selectedBoard);
        formData.append("grade_name", selectedGrade);
        formData.append("subject_name", selectedSubject);

        if (authUserId) {
            formData.append("user_id", authUserId.toString());
        }

        if (data.image) {
            formData.append("image", data.image);
        }

        createLessonMutation.mutate(formData);
    };

    const onSubmitStep2 = () => {
        if (navigationLock) return;
        setNavigationLock(true);
        finalizeMutation.mutate();
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setValue("image", e.target.files[0], { shouldValidate: true });
        }
    };

    const handleBoardChange = (value: string) => {
        setValue("board", value);
        setValue("grade", "");
        setValue("subject", "");
    };

    const handleGradeChange = (value: string) => {
        setValue("grade", value);
        setValue("subject", "");
    };

    const cardClass = "bg-white rounded-2xl shadow-sm border border-slate-200 custom-border-slate-200 p-4 hover:shadow-md transition-all duration-300 group";

    const renderStep1 = () => (
        <form onSubmit={handleSubmit(onSubmitStep1)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* <div className={cardClass}>
                    <CardTitle title="Education Board" icon={GraduationCap} required />
                    <div className="relative group/input">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <GraduationCap className="h-5 w-5 text-slate-400 group-focus-within/input:text-[var(--wwf-primary)] transition-colors" />
                        </div>
                        <select
                            {...register("board")}
                            value={formData.board}
                            onChange={(e) => handleBoardChange(e.target.value)}
                            disabled={boardsLoading || !token}
                            className="w-full appearance-none bg-white border border-slate-200 text-slate-700 py-4 pl-12 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all font-medium cursor-pointer hover:border-[var(--wwf-primary)]/50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <option value="" disabled>Select education board...</option>
                            {boards.map((board: Board) => (
                                <option key={board.id} value={board.id}>{board.name}</option>
                            ))}
                        </select>
                        {boardsLoading && (
                            <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin" />
                        )}
                        {!boardsLoading && (
                            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
                        )}
                    </div>
                    <ErrorMessage message={errors.board?.message} />
                </div> */}

                <div className={cardClass}>
                    <CardTitle title="Grade Level" icon={GraduationCap} required />
                    <div className="relative group/input">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <GraduationCap className="h-5 w-5 text-slate-400 group-focus-within/input:text-[var(--wwf-primary)] transition-colors" />
                        </div>
                        <select
                            {...register("grade")}
                            value={formData.grade}
                            onChange={(e) => handleGradeChange(e.target.value)}
                            disabled={!formData.board || gradesLoading}
                            className="w-full appearance-none bg-white border border-slate-200 custom-border-slate-200 text-slate-700 py-4 pl-12 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all font-medium cursor-pointer hover:border-[var(--wwf-primary)]/50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <option value="" disabled>Select a grade level...</option>
                            {grades.map((grade: Grade) => (
                                <option key={grade.id} value={grade.id}>{grade.name}</option>
                            ))}
                        </select>
                        {gradesLoading && (
                            <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin" />
                        )}
                        {!gradesLoading && (
                            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
                        )}
                    </div>
                    <ErrorMessage message={errors.grade?.message} />
                </div>

                <div className={cardClass}>
                    <CardTitle title="Subject" icon={BookOpen} required />
                    <div className="relative group/input">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <BookOpen className="h-5 w-5 text-slate-400 group-focus-within/input:text-[var(--wwf-primary)] transition-colors" />
                        </div>
                        <select
                            {...register("subject")}
                            value={formData.subject}
                            onChange={(e) => setValue("subject", e.target.value, { shouldValidate: true })}
                            disabled={!formData.grade || subjectsLoading}
                            className="w-full appearance-none bg-white border border-slate-200 custom-border-slate-200 text-slate-700 py-4 pl-12 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all font-medium cursor-pointer hover:border-[var(--wwf-primary)]/50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <option value="" disabled>Select a subject...</option>
                            {subjects.map((subject: Subject) => (
                                <option key={subject.id} value={subject.id}>{subject.name}</option>
                            ))}
                        </select>
                        {subjectsLoading && (
                            <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin" />
                        )}
                        {!subjectsLoading && (
                            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
                        )}
                    </div>
                    <ErrorMessage message={errors.subject?.message} />
                </div>

                <div className={`${cardClass} md:col-span-2`}>
                    <CardTitle title="Lesson Details" icon={Layers} required />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                            <label className="block text-sm font-bold text-slate-700">Topic</label>
                            <div className="relative group/input">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FileText className="h-5 w-5 text-slate-400 group-focus-within/input:text-[var(--wwf-primary)] transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="e.g. The Water Cycle, Introduction to Fractions"
                                    {...register("topic")}
                                    className="w-full bg-white border border-slate-200 custom-border-slate-200 text-slate-700 py-4 pl-12 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all font-medium placeholder:text-slate-400 hover:border-[var(--wwf-primary)]/50"
                                />
                            </div>
                            <ErrorMessage message={errors.topic?.message} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-end">
                                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                                    <Clock size={16} className="text-slate-400" /> Lesson Duration
                                </label>
                                <span className="text-black font-semibold bg-gray-200 px-3 py-1 rounded-lg text-sm shadow-sm">
                                    {formData.duration} min
                                </span>
                            </div>
                            <div className="px-1 pt-4 pb-2">
                                <input
                                    type="range"
                                    min="15"
                                    max="120"
                                    step="5"
                                    {...register("duration", { valueAsNumber: true })}
                                    onChange={(e) => setValue("duration", parseInt(e.target.value), { shouldValidate: true })}
                                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900 hover:accent-slate-700 transition-colors"
                                />
                                <div className="flex justify-between text-xs text-slate-400 font-medium mt-2 px-1">
                                    <span>15m</span>
                                    <span>60m</span>
                                    <span>120m</span>
                                </div>
                            </div>
                            <ErrorMessage message={errors.duration?.message} />
                        </div>
                    </div>
                </div>

                {/* Commented out Reference Material section - can be re-enabled later */}
                {/* <div className={cardClass}>
                    <CardTitle title="Reference Material" icon={Upload} />
                    <div className="relative group/upload h-[180px]">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="w-full h-full border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-center transition-all duration-200 group-hover/upload:border-[var(--wwf-primary)] group-hover/upload:bg-orange-50/20 bg-white">
                            {formData.image ? (
                                <div className="text-[var(--wwf-primary)] flex flex-col items-center gap-3 font-bold p-6 animate-fade-in">
                                    <div className="p-3 bg-slate-50 rounded-full shadow-md">
                                        <CheckCircle size={32} />
                                    </div>
                                    <span className="truncate max-w-[200px] text-sm">{formData.image.name}</span>
                                    <span className="text-xs font-normal text-slate-500 bg-slate-50 px-2 py-1 rounded-md">Click to replace</span>
                                </div>
                            ) : (
                                <div className="p-4">
                                    <div className="bg-slate-50 p-4 rounded-full shadow-sm mb-4 inline-flex group-hover/upload:scale-110 transition-transform duration-300">
                                        <Upload className="w-8 h-8 text-slate-400 group-hover/upload:text-[var(--wwf-primary)]" />
                                    </div>
                                    <p className="text-sm text-slate-600 font-bold">Click or drag to upload</p>
                                    <p className="text-xs text-slate-400 mt-1">Supports JPG, PNG</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div> */}

                {/* Commented out Special Requirements section - can be re-enabled later */}
                {/* <div className={cardClass}>
                    <CardTitle title="Special Requirements" icon={MessageSquare} />
                    <div className="relative h-[180px]">
                        <textarea
                            {...register("specialRequirements")}
                            placeholder="Any specific standards, learner accommodations, or focus areas?"
                            className="w-full h-full bg-white border border-slate-200 text-slate-700 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all resize-none text-sm font-medium placeholder:text-slate-400 leading-relaxed hover:border-[var(--wwf-primary)]/50"
                        ></textarea>
                    </div>
                </div> */}
            </div>

            <div className="mt-12 flex flex-col items-center">
                <button
                    type="submit"
                    disabled={!isValid || isBusy}
                    className={`
    relative group overflow-hidden cursor-pointer w-auto px-5 py-3 sm:px-10 sm:py-5 rounded-xl sm:rounded-2xl font-bold sm:text-lg
    transition-all duration-300 transform shadow-xl

    ${!isValid || isBusy
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                            : 'bg-[var(--wwf-primary)] text-white hover:shadow-[0_12px_20px_rgba(135,181,64,0.4)] hover:-translate-y-1 active:translate-y-0'
                        }
  `}
                >
                    <div className="relative z-10 flex items-center justify-center gap-3">
                        {isBusy ? (
                            <>
                                <Loader2 className="animate-spin w-6 h-6 hidden sm:block" />
                                <span>Generating Recommendations...</span>
                            </>
                        ) : (
                            <>
                                <Wand2 className="w-6 h-6 hidden sm:block" />
                                <span>Continue to Subject Details</span>
                                <ChevronRight className=" hidden sm:block w-5 h-5 opacity-70 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </div>

                    {!isBusy && isValid && (
                        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent z-0" />
                    )}
                </button>
                {!isValid && (
                    <p className="mt-4 text-sm font-medium text-slate-400 flex gap-2">
                        <CheckCircle size={14} className='mt-1 shrink-0' /> Please complete all required fields to continue
                    </p>
                )}
            </div>
        </form>
    );

    const renderStep2 = () => {
        if (!metadata) return null;

        const totalSelectedItems =
            selectedTopics.length + selectedConcepts.length + selectedPrerequisites.length +
            selectedOutcomes.length + selectedObjectives.length + selectedCompetencies.length +
            customTopics.length + customConcepts.length + customPrerequisites.length +
            customOutcomes.length + customObjectives.length + customCompetencies.length;

        return (
            <div className="space-y-8">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">AI Recommendations Ready!</h3>
                            <p className="text-slate-600">Select items from each category to include in your lesson plan.</p>
                        </div>
                        <div className="bg-white px-4 py-2 rounded-lg border border-blue-200 shadow-sm">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-[var(--wwf-primary)]">{totalSelectedItems}</div>
                                <div className="text-xs text-slate-500 font-medium">Items Selected</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Single column layout for all selection cards */}
                <div className="space-y-6">
                    {/* Topics to be Covered */}
                    <SelectionCard
                        title="Topics to be Covered"
                        aiRecommendations={metadata.subject_matter?.topics_to_be_covered?.topic?.ai_recommendations || []}
                        additionalRecommendations={metadata.subject_matter?.topics_to_be_covered?.topic?.additional_recommendations || []}
                        selectedItems={selectedTopics}
                        onToggle={(item) => {
                            setSelectedTopics(prev =>
                                prev.includes(item)
                                    ? prev.filter(i => i !== item)
                                    : [...prev, item]
                            );
                        }}
                        customItems={customTopics}
                        onAddCustom={(item) => {
                            setCustomTopics(prev => [...prev, item]);
                            setSelectedTopics(prev => [...prev, item]);
                        }}
                        onRemoveCustom={(index) => {
                            const item = customTopics[index];
                            setCustomTopics(prev => prev.filter((_, i) => i !== index));
                            setSelectedTopics(prev => prev.filter(i => i !== item));
                        }}
                    />

                    {/* Key Concepts & Subconcepts */}
                    <SelectionCard
                        title="Key Concepts & Subconcepts"
                        aiRecommendations={metadata.subject_matter?.key_concepts_and_subconcepts?.concepts?.ai_recommendations || []}
                        additionalRecommendations={metadata.subject_matter?.key_concepts_and_subconcepts?.concepts?.additional_recommendations || []}
                        selectedItems={selectedConcepts}
                        onToggle={(item) => {
                            setSelectedConcepts(prev =>
                                prev.includes(item)
                                    ? prev.filter(i => i !== item)
                                    : [...prev, item]
                            );
                        }}
                        customItems={customConcepts}
                        onAddCustom={(item) => {
                            setCustomConcepts(prev => [...prev, item]);
                            setSelectedConcepts(prev => [...prev, item]);
                        }}
                        onRemoveCustom={(index) => {
                            const item = customConcepts[index];
                            setCustomConcepts(prev => prev.filter((_, i) => i !== index));
                            setSelectedConcepts(prev => prev.filter(i => i !== item));
                        }}
                    />

                    {/* Prerequisite Knowledge */}
                    <SelectionCard
                        title="Prerequisite Knowledge"
                        aiRecommendations={metadata.subject_matter?.prerequisite_knowledge?.prerequisite?.ai_recommendations || []}
                        additionalRecommendations={metadata.subject_matter?.prerequisite_knowledge?.prerequisite?.additional_recommendations || []}
                        selectedItems={selectedPrerequisites}
                        onToggle={(item) => {
                            setSelectedPrerequisites(prev =>
                                prev.includes(item)
                                    ? prev.filter(i => i !== item)
                                    : [...prev, item]
                            );
                        }}
                        customItems={customPrerequisites}
                        onAddCustom={(item) => {
                            setCustomPrerequisites(prev => [...prev, item]);
                            setSelectedPrerequisites(prev => [...prev, item]);
                        }}
                        onRemoveCustom={(index) => {
                            const item = customPrerequisites[index];
                            setCustomPrerequisites(prev => prev.filter((_, i) => i !== index));
                            setSelectedPrerequisites(prev => prev.filter(i => i !== item));
                        }}
                    />

                    {/* Learning Outcomes */}
                    <SelectionCard
                        title="Learning Outcomes"
                        aiRecommendations={metadata.learning_standards?.learning_outcomes?.outcomes?.ai_recommendations || []}
                        additionalRecommendations={metadata.learning_standards?.learning_outcomes?.outcomes?.additional_recommendations || []}
                        selectedItems={selectedOutcomes}
                        onToggle={(item) => {
                            setSelectedOutcomes(prev =>
                                prev.includes(item)
                                    ? prev.filter(i => i !== item)
                                    : [...prev, item]
                            );
                        }}
                        customItems={customOutcomes}
                        onAddCustom={(item) => {
                            setCustomOutcomes(prev => [...prev, item]);
                            setSelectedOutcomes(prev => [...prev, item]);
                        }}
                        onRemoveCustom={(index) => {
                            const item = customOutcomes[index];
                            setCustomOutcomes(prev => prev.filter((_, i) => i !== index));
                            setSelectedOutcomes(prev => prev.filter(i => i !== item));
                        }}
                    />

                    {/* Smart Learning Objectives */}
                    <SelectionCard
                        title="Smart Learning Objectives"
                        aiRecommendations={metadata.learning_standards?.smart_learning_objectives?.objects?.ai_recommendations || []}
                        additionalRecommendations={metadata.learning_standards?.smart_learning_objectives?.objects?.additional_recommendations || []}
                        selectedItems={selectedObjectives}
                        onToggle={(item) => {
                            setSelectedObjectives(prev =>
                                prev.includes(item)
                                    ? prev.filter(i => i !== item)
                                    : [...prev, item]
                            );
                        }}
                        customItems={customObjectives}
                        onAddCustom={(item) => {
                            setCustomObjectives(prev => [...prev, item]);
                            setSelectedObjectives(prev => [...prev, item]);
                        }}
                        onRemoveCustom={(index) => {
                            const item = customObjectives[index];
                            setCustomObjectives(prev => prev.filter((_, i) => i !== index));
                            setSelectedObjectives(prev => prev.filter(i => i !== item));
                        }}
                    />

                    {/* Competencies */}
                    <SelectionCard
                        title="Competencies"
                        selectedItems={selectedCompetencies}
                        onToggle={(item) => {
                            setSelectedCompetencies(prev =>
                                prev.includes(item)
                                    ? prev.filter(i => i !== item)
                                    : [...prev, item]
                            );
                        }}
                        customItems={customCompetencies}
                        onAddCustom={(item) => {
                            setCustomCompetencies(prev => [...prev, item]);
                            setSelectedCompetencies(prev => [...prev, item]);
                        }}
                        onRemoveCustom={(index) => {
                            const item = customCompetencies[index];
                            setCustomCompetencies(prev => prev.filter((_, i) => i !== index));
                            setSelectedCompetencies(prev => prev.filter(i => i !== item));
                        }}
                        type="competency"
                        competencyList={metadata.learning_standards?.competencies?.competency_list || []}
                    />
                </div>

                <div className="sticky bottom-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200 custom-border-slate-200 p-6 mt-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-2">
                            <div className="flex items-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => setCurrentStep('basic-info')}
                                    disabled={isBusy}
                                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                                >
                                    <ChevronLeft size={20} />
                                    Back to Basic Info
                                </button>
                                <div className="text-sm text-slate-600">
                                    <span className="font-bold text-[var(--wwf-primary)]">
                                        {totalSelectedItems}
                                    </span> items selected
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onSubmitStep2}
                            disabled={finalizeMutation.isPending}
                            className={`
                                relative group overflow-hidden cursor-pointer px-5 py-3 sm:px-10 sm:py-5 rounded-xl sm:rounded-2xl font-bold sm:text-lg transition-all duration-300 transform shadow-xl min-w-[240px]
                                ${finalizeMutation.isPending
                                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                    : 'bg-[var(--wwf-primary)] text-white hover:shadow-[0_12px_20px_rgba(135,181,64,0.4)] hover:-translate-y-1 active:translate-y-0'
                                }
                            `}
                        >
                            <div className="relative z-10 flex items-center justify-center gap-3">
                                {finalizeMutation.isPending ? (
                                    <>
                                        <Loader2 className="animate-spin w-6 h-6 hidden sm:block" />
                                        <span>Finalizing Lesson Plan...</span>
                                    </>
                                ) : (
                                    <>
                                        <Wand2 className="w-6 h-6 hidden sm:block" />
                                        <span>Generate Final Lesson Plan</span>
                                        <ChevronRight className="w-5 h-5 hidden sm:block opacity-70 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </div>
                            {!finalizeMutation.isPending && (
                                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent z-0"></div>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            {/* <HeaderTeacher /> */}
            <div className={`min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-[var(--wwf-primary)] selection:text-white ${isBusy ? 'pointer-events-none select-none opacity-70' : ''}`}>
                <Hero />

                {(createLessonMutation.isPending || finalizeMutation.isPending) && <FullScreenLoader />}

                <section className="w-full py-10 bg-[#F7F8FA]">
                    <div className="max-w-6xl mx-auto px-4 relative">
                        <div className="absolute -top-5 right-10 md:right-24 z-20 hidden md:block">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Link href="/resource/lessons" className="group cursor-pointer relative bg-white hover:bg-[var(--wwf-primary)] transition-colors duration-300 py-2.5 px-6 rounded-full custom-border-2-primary flex items-center gap-3">
                                        <div className="bg-[var(--wwf-primary)]/10 p-1.5 rounded-full text-[var(--wwf-primary)] group-hover:bg-white transition-all duration-300 shadow-sm">
                                            <Star size={16} className="fill-current" />
                                        </div>
                                        <div className="flex flex-col items-start">
                                            <span className="font-bold text-slate-800 leading-none group-hover:text-white transition-colors duration-300">Approved Lessons</span>
                                        </div>
                                        <div className="absolute inset-0 rounded-full overflow-hidden">
                                            <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[25deg] group-hover:animate-shine" />
                                        </div>
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent side='top' className='shadow-xl py-2'>
                                    <p className='text-base'>Check out our approved lessons by our expert teachers</p>
                                </TooltipContent>
                            </Tooltip>
                        </div>
                        <div className="bg-white rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-200/60 custom-border-slate-200 p-4 sm:p-8 md:p-12 relative">
                            {/* <div className="absolute top-0 right-0 w-96 h-96 bg-orange-50 rounded-full filter blur-3xl opacity-40 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div> */}
                            <div className="relative z-10">
                                <div className="flex w-full items-center justify-center md:justify-between mb-10">
                                    <h2 className="text-xl sm:text-3xl md:text-4xl font-semibold text-black text-center tracking-tight">
                                        Create Your Lesson Plan
                                    </h2>
                                </div>

                                <StepIndicator currentStep={currentStep} />

                                {currentStep === 'basic-info' ? renderStep1() : renderStep2()}
                            </div>
                        </div>
                    </div>
                </section>
                <div>
                    <ProcessSection />
                </div>
            </div>
            <Footer />
        </>
    );
};



AiLessonPlanGenerator.layout = (page: React.ReactNode) => <AppLayout children={page} />;

const ProcessSection = () => {
    const steps = [
        {
            id: 1,
            title: "Start with your classroom",
            description: "Add your grade, subject, topic, and the ideal duration of your lesson. You can also include any notes or specific needs.",
            icon: <GraduationCap className="w-8 h-8 text-white" />,
            features: [
                "Multiple education boards supported",
                "All grade levels from kindergarten to high school",
                "Curriculum-aligned subjects",
                "Standards-based selection"
            ]
        },
        {
            id: 2,
            title: "Create your lesson",
            description: "Our AI generates a lesson plan or worksheet based on your inputs, drawing on One Planet Academy resources and established teaching approaches.",
            icon: <SlidersHorizontal className="w-8 h-8 text-white" />,
            features: [
                "Flexible lesson duration from 10-120 minutes",
                "Specific topic customization",
                "Optional special requirements or notes",
                "Reference material upload"
            ]
        },
        {
            id: 3,
            title: "Make it your own",
            description: "You know your students best! Review the plan, adjust it as needed, and use it in a way that works well for your students. ",
            icon: <PenTool className="w-8 h-8 text-white" />,
            features: [
                "AI-generated topic recommendations",
                "Key concepts and prerequisites",
                "Learning outcomes and objectives",
                "Customizable selections"
            ]
        },
        // {
        //     id: 4,
        //     title: "Generate & Customize",
        //     description: "Review your generated lesson plan, make any necessary adjustments, and export it in your preferred format for immediate use.",
        //     icon: <FileEdit className="w-8 h-8 text-white" />,
        //     features: [
        //         "Complete lesson structure with timing",
        //         "Detailed materials list",
        //         "Assessment methods and success criteria",
        //         "Differentiation strategies included"
        //     ]
        // }
    ];

    return (
        <div className="pt-14 md:pt-20 pb-16 md:pb-28 px-4">
            <div className="max-w-7xl mx-auto w-full">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-wwf mb-4 text-4xl flex-shrink-0 leading-snug font-normal sm:text-4xl md:mb-4 md:text-6xl md:leading-[1.3]">
                        How It Works
                    </h2>
                    <p className="text-lg leading-relaxed mx-auto font-medium">
                        Create professional lesson plans in just four simple steps with our AI-powered generator
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 relative">
                    <div className="hidden md:block absolute top-24 left-0 w-full h-1 bg-[var(--wwf-primary)]/20"><div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-[var(--wwf-primary)] to-[var(--wwf-primary)]/70" style={{ clipPath: "polygon(0px 0px, 100% 0px, 85% 100%, 0% 100%)" }}></div></div>
                    {steps.map((step) => (
                        <div key={step.id} className="flex flex-col items-center">
                            <div className="flex justify-center mb-6">
                                <div className="flex items-center text-[var(--wwf-primary)] justify-center w-16 h-16 rounded-full bg-[var(--wwf-primary)] shadow-lg hover:shadow-xl hover:scale-110 duration-300 transition-all">
                                    {step.icon}
                                </div>
                            </div>
                            <div
                                className="bg-white z-1 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col h-full"
                            >
                                <div className="p-6 flex flex-col h-full">
                                    <div className="flex items-center mb-4">
                                        <div className="mr-3">
                                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--wwf-primary)]/20 text-[var(--wwf-primary)] font-bold text-sm">
                                                {step.id}
                                            </span>
                                        </div>

                                        {/* <div className="md:hidden mb-4 text-purple-500">
                                            {React.cloneElement(step.icon, { className: "w-10 h-10 text-purple-500" })}
                                        </div> */}

                                        <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                                            {step.title}
                                        </h3>
                                    </div>

                                    <p className="text-gray-600 mb-4 font-medium">
                                        {step.description}
                                    </p>

                                    <ul className="space-y-2">
                                        {step.features.map((feature, index) => (
                                            <li key={index} className="flex items-start">
                                                <div className="flex-shrink-0 mt-1 mr-2">
                                                    <Check className="w-4 h-4 text-[var(--wwf-primary)] font-bold" strokeWidth={3} />
                                                </div>
                                                <span className="text-sm text-gray-700">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
