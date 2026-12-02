// import React, { useEffect, useState } from 'react';
// import {
//     BookOpen,
//     Clock,
//     Upload,
//     CheckCircle,
//     Sparkles,
//     GraduationCap,
//     FileText,
//     ChevronRight,
//     Loader2,
//     Layers,
//     MessageSquare,
//     CheckSquare,
//     Square,
//     Wand2,
//     Info,
//     Plus,
//     Trash2,
//     AlertCircle,
//     FileQuestion,
//     Brain,
//     Target,
//     BarChart3,
//     Type
// } from 'lucide-react';
// import { useMutation, useQuery } from '@tanstack/react-query';
// import { useAuthStore } from '@/store/auth-store';
// import { Button } from '@/components/ui/button';
// import {
//     generateWorksheet,
//     finalizeWorksheet,
//     generateWorksheetFinal
// } from '@/api/action';
// import { FullScreenLoader } from './ai-lesson-plan-generator';
// import { router } from '@inertiajs/react';
// import HeaderTeacher from '@/components/HeaderTeacher';
// import Footer from '@/components/Footer';
// import AppLayout from '@/layout/AppLayout';

// // --- Types & Data ---

// interface FormData {
//     board: string;
//     grade: string;
//     subject: string;
//     topic: string;
//     section: string;
//     number_of_questions: number;
//     question_distribution: {
//         mcq_single_answer: number;
//         mcq_multiple_answer: number;
//         true_false: number;
//         fill_in_the_blanks: number;
//         very_short_answer: number;
//         short_answer: number;
//         long_answer: number;
//         match_the_column: number;
//     };
//     difficulty_level_distribution: {
//         easy: number;
//         medium: number;
//         hard: number;
//     };
//     bloom_taxonomy_distribution: {
//         remember: number;
//         understand: number;
//         apply: number;
//         analyze: number;
//         evaluate: number;
//         create: number;
//     };
//     documents: File[];
//     audio: File | null;
// }

// interface Board {
//     id: string;
//     name: string;
// }

// interface Grade {
//     id: string;
//     name: string;
// }

// interface Subject {
//     id: string;
//     name: string;
// }

// interface QuestionType {
//     id: keyof FormData['question_distribution'];
//     title: string;
//     description: string;
//     icon: any;
// }

// interface TeachingMethod {
//     id: string;
//     title: string;
//     description: string;
// }

// const QUESTION_TYPES: QuestionType[] = [
//     {
//         id: 'mcq_single_answer',
//         title: 'MCQ (Single Answer)',
//         description: 'Multiple choice questions with one correct answer',
//         icon: CheckCircle
//     },
//     {
//         id: 'mcq_multiple_answer',
//         title: 'MCQ (Multiple Answers)',
//         description: 'Multiple choice questions with multiple correct answers',
//         icon: CheckSquare
//     },
//     {
//         id: 'true_false',
//         title: 'True/False',
//         description: 'Questions requiring true or false responses',
//         icon: Square
//     },
//     {
//         id: 'fill_in_the_blanks',
//         title: 'Fill in the Blanks',
//         description: 'Questions with missing words to be filled',
//         icon: Type
//     },
//     {
//         id: 'very_short_answer',
//         title: 'Very Short Answer',
//         description: 'Brief one or two word answers',
//         icon: FileText
//     },
//     {
//         id: 'short_answer',
//         title: 'Short Answer',
//         description: 'Questions requiring short paragraph answers',
//         icon: FileText
//     },
//     {
//         id: 'long_answer',
//         title: 'Long Answer',
//         description: 'Questions requiring detailed explanations',
//         icon: FileText
//     },
//     {
//         id: 'match_the_column',
//         title: 'Match the Column',
//         description: 'Matching items between two columns',
//         icon: Layers
//     }
// ];

// const BLOOM_TAXONOMY_LEVELS = [
//     { id: 'remember', title: 'Remember', description: 'Recall facts and basic concepts' },
//     { id: 'understand', title: 'Understand', description: 'Explain ideas or concepts' },
//     { id: 'apply', title: 'Apply', description: 'Use information in new situations' },
//     { id: 'analyze', title: 'Analyze', description: 'Draw connections among ideas' },
//     { id: 'evaluate', title: 'Evaluate', description: 'Justify a stand or decision' },
//     { id: 'create', title: 'Create', description: 'Produce new or original work' }
// ];

// // --- Helper Components ---

// const Hero = () => {
//     return (
//         <section className="relative w-full overflow-hidden bg-[#f8fafc]">
//             <div className="absolute inset-0 bg-[radial-gradient(at_top_left,_#f36c4210_0%,_transparent_50%),_radial-gradient(at_top_right,_#f36c4220_0%,_transparent_50%),_radial-gradient(at_bottom_left,_#f36c4215_0%,_transparent_50%),_radial-gradient(at_bottom_right,_#f36c4205_0%,_transparent_50%)]"></div>

//             {/* Animated Shapes Background */}
//             <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
//                 {/* Blurry Orbs */}
//                 <div className="absolute top-10 left-10 w-32 h-32 bg-[#f36c42] rounded-full opacity-[0.06] animate-float-slow blur-xl"></div>
//                 <div className="absolute bottom-20 right-10 w-56 h-56 bg-[#f36c42] rounded-full opacity-[0.06] animate-float-medium blur-xl"></div>

//                 {/* Floating Geometric Shapes */}
//                 <div className="absolute top-[20%] right-[15%] w-16 h-16 border-4 border-[#f36c42]/20 rounded-xl rotate-12 animate-float-fast"></div>
//                 <div className="absolute bottom-[30%] left-[10%] w-20 h-20 border-8 border-orange-200/30 rounded-full animate-float-medium"></div>

//                 {/* Triangle (CSS) */}
//                 <div className="absolute top-[15%] left-[25%] w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[26px] border-b-[#f36c42]/20 rotate-45 animate-float-slow"></div>

//                 {/* Dotted Grid */}
//                 <div className="absolute right-[5%] bottom-[10%] grid grid-cols-4 gap-3 opacity-20 animate-float-slow">
//                     {[...Array(16)].map((_, i) => (
//                         <div key={i} className="w-1.5 h-1.5 bg-[#f36c42] rounded-full"></div>
//                     ))}
//                 </div>

//                 <div className="grid-pattern absolute inset-0 opacity-[0.03]"></div>
//             </div>

//             <div className="py-24 flex flex-col items-center justify-center text-center px-4 relative z-10">
//                 <div className="relative z-10 max-w-4xl mx-auto animate-fade-in-up">
//                     <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm border border-slate-200/50 text-[var(--wwf-primary)] font-bold text-xs tracking-wide uppercase">
//                         <Sparkles size={14} />
//                         <span>AI Worksheet Generator</span>
//                     </div>
//                     <h1 className="text-4xl font-wwf md:text-7xl text-slate-900 leading-snug mb-2">
//                         Create Custom Worksheets in <span className="text-[var(--wwf-secondry)]">Minutes</span>
//                     </h1>
//                     <p className="text-xl text-slate-600 mx-auto leading-relaxed">
//                         Generate personalized worksheets with AI-powered questions, tailored to your curriculum, difficulty levels, and learning objectives.
//                     </p>
//                 </div>
//             </div>
//         </section>
//     );
// };

// const CardTitle = ({ title, icon: Icon, required = false }: { title: string, icon?: any, required?: boolean }) => (
//     <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
//         {Icon && <div className="p-2 bg-orange-50 rounded-lg text-[var(--wwf-primary)]"><Icon size={20} /></div>}
//         <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
//             {title}
//             {required && <span className="text-black text-xs bg-gray-200 px-2 py-0.5 rounded-full">Required</span>}
//         </h3>
//     </div>
// );

// const DistributionCard = ({ title, description, value, onChange, min = 0, max = 100, step = 1, showPercentage = true }: {
//     title: string;
//     description: string;
//     value: number;
//     onChange: (value: number) => void;
//     min?: number;
//     max?: number;
//     step?: number;
//     showPercentage?: boolean;
// }) => (
//     <div className="bg-white border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors">
//         <div className="flex justify-between items-start mb-2">
//             <div>
//                 <h4 className="font-semibold text-slate-900">{title}</h4>
//                 <p className="text-sm text-slate-500 mt-1">{description}</p>
//             </div>
//             <div className="text-right">
//                 <div className="text-2xl font-bold text-slate-900">{value}{showPercentage && '%'}</div>
//                 {showPercentage && <div className="text-xs text-slate-400 mt-1">percentage</div>}
//             </div>
//         </div>
//         <div className="mt-4">
//             <input
//                 type="range"
//                 min={min}
//                 max={max}
//                 step={step}
//                 value={value}
//                 onChange={(e) => onChange(parseInt(e.target.value))}
//                 className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[var(--wwf-primary)]"
//             />
//             <div className="flex justify-between text-xs text-slate-400 mt-2">
//                 <span>{min}{showPercentage && '%'}</span>
//                 <span>{max}{showPercentage && '%'}</span>
//             </div>
//         </div>
//     </div>
// );

// const QuestionTypeCard = ({ type, count, onChange }: {
//     type: QuestionType;
//     count: number;
//     onChange: (count: number) => void;
// }) => (
//     <div className="bg-white border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors">
//         <div className="flex items-start justify-between mb-3">
//             <div className="flex items-center gap-3">
//                 <div className="p-2 bg-slate-50 rounded-lg">
//                     <type.icon className="w-5 h-5 text-slate-600" />
//                 </div>
//                 <div>
//                     <h4 className="font-semibold text-slate-900">{type.title}</h4>
//                     <p className="text-sm text-slate-500 mt-1">{type.description}</p>
//                 </div>
//             </div>
//             <div className="flex items-center gap-2">
//                 <button
//                     onClick={() => onChange(Math.max(0, count - 1))}
//                     className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
//                 >
//                     <span className="text-slate-600">-</span>
//                 </button>
//                 <span className="text-xl font-bold text-slate-900 min-w-[40px] text-center">{count}</span>
//                 <button
//                     onClick={() => onChange(count + 1)}
//                     className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
//                 >
//                     <span className="text-slate-600">+</span>
//                 </button>
//             </div>
//         </div>
//         <input
//             type="range"
//             min="0"
//             max="50"
//             value={count}
//             onChange={(e) => onChange(parseInt(e.target.value))}
//             className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[var(--wwf-primary)]"
//         />
//     </div>
// );

// // --- Main Component ---

// export default function WorksheetGenerator() {
//     const { token } = useAuthStore();
//     // const navigate = useNavigate();

//     const [formData, setFormData] = useState<FormData>({
//         board: "",
//         grade: "",
//         subject: "",
//         topic: "",
//         section: "",
//         number_of_questions: 10,
//         question_distribution: {
//             mcq_single_answer: 2,
//             mcq_multiple_answer: 3,
//             true_false: 1,
//             fill_in_the_blanks: 0,
//             very_short_answer: 1,
//             short_answer: 1,
//             long_answer: 2,
//             match_the_column: 0
//         },
//         difficulty_level_distribution: {
//             easy: 30,
//             medium: 50,
//             hard: 20
//         },
//         bloom_taxonomy_distribution: {
//             remember: 30,
//             understand: 30,
//             apply: 30,
//             analyze: 10,
//             evaluate: 0,
//             create: 0
//         },
//         documents: [],
//         audio: null
//     });

//     const [currentStep, setCurrentStep] = useState(1);
//     const [worksheetId, setWorksheetId] = useState<string | null>(null);
//     const [isGenerating, setIsGenerating] = useState(false);

//     // Calculate totals
//     const questionSum = Object.values(formData.question_distribution).reduce((a, b) => a + b, 0);
//     const difficultySum = Object.values(formData.difficulty_level_distribution).reduce((a, b) => a + b, 0);
//     const bloomSum = Object.values(formData.bloom_taxonomy_distribution).reduce((a, b) => a + b, 0);

//     const isFormValid =
//         formData.board !== "" &&
//         formData.grade !== "" &&
//         formData.subject !== "" &&
//         formData.topic.trim() !== "" &&
//         questionSum === formData.number_of_questions &&
//         difficultySum === 100 &&
//         bloomSum === 100;

//     // Fetch boards
//     const { data: boards = [], isLoading: boardsLoading } = useQuery({
//         queryKey: ['boards'],
//         queryFn: async () => {
//             const response = await fetch('https://opa.digitalfueled.in/api/boards', {
//                 headers: {
//                     'Authorization': `Bearer ${token}`
//                 }
//             });
//             if (!response.ok) throw new Error('Failed to fetch boards');
//             return response.json();
//         },
//         enabled: !!token
//     });

//     // Fetch grades based on selected board
//     const { data: grades = [], isLoading: gradesLoading } = useQuery({
//         queryKey: ['grades', formData.board],
//         queryFn: async () => {
//             const response = await fetch(`https://opa.digitalfueled.in/api/grades/${formData.board}`, {
//                 headers: {
//                     'Authorization': `Bearer ${token}`
//                 }
//             });
//             if (!response.ok) throw new Error('Failed to fetch grades');
//             return response.json();
//         },
//         enabled: !!formData.board && !!token
//     });

//     // Fetch subjects based on selected board and grade
//     const { data: subjects = [], isLoading: subjectsLoading } = useQuery({
//         queryKey: ['subjects', formData.board, formData.grade],
//         queryFn: async () => {
//             const response = await fetch(`https://opa.digitalfueled.in/api/subjects/${formData.board}/${formData.grade}`, {
//                 headers: {
//                     'Authorization': `Bearer ${token}`
//                 }
//             });
//             if (!response.ok) throw new Error('Failed to fetch subjects');
//             return response.json();
//         },
//         enabled: !!formData.board && !!formData.grade && !!token
//     });

//     const handleInputChange = (field: keyof FormData, value: any) => {
//         setFormData(prev => {
//             if (field === 'board') {
//                 return { ...prev, [field]: value, grade: "", subject: "" };
//             }
//             if (field === 'grade') {
//                 return { ...prev, [field]: value, subject: "" };
//             }
//             if (field === 'number_of_questions') {
//                 return { ...prev, [field]: parseInt(value) };
//             }
//             return { ...prev, [field]: value };
//         });
//     };

//     const handleQuestionDistributionChange = (type: keyof FormData['question_distribution'], value: number) => {
//         setFormData(prev => ({
//             ...prev,
//             question_distribution: {
//                 ...prev.question_distribution,
//                 [type]: Math.max(0, value)
//             }
//         }));
//     };

//     const handleDifficultyChange = (level: keyof FormData['difficulty_level_distribution'], value: number) => {
//         setFormData(prev => ({
//             ...prev,
//             difficulty_level_distribution: {
//                 ...prev.difficulty_level_distribution,
//                 [level]: Math.max(0, Math.min(100, value))
//             }
//         }));
//     };

//     const handleBloomChange = (level: keyof FormData['bloom_taxonomy_distribution'], value: number) => {
//         setFormData(prev => ({
//             ...prev,
//             bloom_taxonomy_distribution: {
//                 ...prev.bloom_taxonomy_distribution,
//                 [level]: Math.max(0, Math.min(100, value))
//             }
//         }));
//     };

//     const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//         if (e.target.files) {
//             const newFiles = Array.from(e.target.files);
//             setFormData(prev => ({
//                 ...prev,
//                 documents: [...prev.documents, ...newFiles]
//             }));
//         }
//     };

//     const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//         if (e.target.files && e.target.files[0]) {
//             setFormData(prev => ({ ...prev, audio: e.target.files![0] }));
//         }
//     };

//     const removeDocument = (index: number) => {
//         setFormData(prev => ({
//             ...prev,
//             documents: prev.documents.filter((_, i) => i !== index)
//         }));
//     };

//     const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

//     // Mutation for generating worksheet metadata
//     const { mutate, isPending: isCreating } = useMutation({
//         mutationFn: generateWorksheet,
//         onSuccess: async (data) => {
//             if (data) {
//                 console.log('Worksheet metadata generated:', data);
//                 const metadata = {
//                     subject_matter: {
//                         topics_to_be_covered: {
//                             topic: {
//                                 ai_recommendations: [
//                                     `Focus on core concepts of ${formData.topic || 'the subject'}`,
//                                     `Include practical applications related to ${formData.topic || 'the topic'}`,
//                                     `Cover theoretical foundations thoroughly`,
//                                     `Address common misconceptions students may have`
//                                 ],
//                                 additional_recommendations: [
//                                     `Ensure alignment with ${formData.board} curriculum standards`,
//                                     `Adapt content for ${formData.grade} grade level`,
//                                     `Include examples from real-world scenarios`
//                                 ]
//                             }
//                         },
//                         prerequisite_knowledge: {
//                             prerequisite: {
//                                 ai_recommendations: [
//                                     `Review basic terminology related to ${formData.topic}`,
//                                     `Assess understanding of foundational concepts`,
//                                     `Identify prerequisites for advanced topics`,
//                                     `Gauge student readiness through diagnostic questions`
//                                 ],
//                                 additional_recommendations: [
//                                     `Conduct pre-assessment to identify knowledge gaps`,
//                                     `Provide review materials for struggling students`,
//                                     `Differentiate instruction based on prerequisite knowledge`
//                                 ]
//                             }
//                         },
//                         key_concepts_and_subconcepts: {
//                             concepts: {
//                                 ai_recommendations: [
//                                     `Break down complex topics into manageable chunks`,
//                                     `Identify relationships between different concepts`,
//                                     `Highlight cause-effect relationships within the topic`,
//                                     `Emphasize patterns and systems thinking`
//                                 ],
//                                 additional_recommendations: [
//                                     `Use visual aids to represent concepts`,
//                                     `Provide concrete examples for abstract ideas`,
//                                     `Connect new concepts to prior student knowledge`
//                                 ]
//                             }
//                         }
//                     },
//                     learning_standards: {
//                         learning_outcomes: {
//                             outcomes: {
//                                 ai_recommendations: [
//                                     `Students will demonstrate understanding of ${formData.topic} principles`,
//                                     `Students will apply knowledge to solve related problems`,
//                                     `Students will analyze relationships within the topic`,
//                                     `Students will evaluate different approaches to problem-solving`
//                                 ],
//                                 additional_recommendations: [
//                                     `Focus on measurable and observable outcomes`,
//                                     `Align outcomes with grade-level expectations`,
//                                     `Include both short-term and long-term learning goals`
//                                 ]
//                             }
//                         },
//                         smart_learning_objectives: {
//                             objects: {
//                                 ai_recommendations: [
//                                     `By completing the worksheet, students will be able to explain 3 key concepts with 80% accuracy`,
//                                     `Students will demonstrate proficiency by solving problems within given parameters`,
//                                     `Students will apply concepts to new scenarios with appropriate guidance`,
//                                     `Students will create solutions demonstrating comprehensive understanding`
//                                 ],
//                                 additional_recommendations: [
//                                     `Ensure objectives are specific and time-bound`,
//                                     `Make objectives achievable within the worksheet scope`,
//                                     `Connect objectives to real-world applications`,
//                                     `Include both individual and collaborative objectives`
//                                 ]
//                             }
//                         },
//                         competencies: {
//                             competency_list: [
//                                 {
//                                     name: "Conceptual Understanding",
//                                     description: "Demonstrate comprehensive understanding of core concepts and principles"
//                                 },
//                                 {
//                                     name: "Practical Application",
//                                     description: "Apply knowledge to solve problems and complete tasks effectively"
//                                 },
//                                 {
//                                     name: "Critical Analysis",
//                                     description: "Analyze and evaluate different aspects of the topic"
//                                 },
//                                 {
//                                     name: "Problem Solving",
//                                     description: "Develop and implement effective solutions to complex problems"
//                                 }
//                             ]
//                         }
//                     }
//                 };
//                 await delay(25000);
//                 const res = await finalizeWorksheet({
//                     worksheetID: data.detail[0].id,
//                     config: metadata
//                 });
//                 await delay(25000);
//                 const totalQuestions = formData.number_of_questions;
//                 const questionConfig = {
//                     question_type_summary: Object.entries(formData.question_distribution)
//                         .map(([type, count]) => ({
//                             question_type: type,
//                             count: count
//                         }))
//                         .filter(item => item.count > 0),
//                     bloom_summary: Object.entries(formData.bloom_taxonomy_distribution)
//                         .map(([bloom, percentage]) => ({
//                             bloom: bloom.charAt(0).toUpperCase() + bloom.slice(1),
//                             question_count: Math.round((percentage / 100) * totalQuestions)
//                         }))
//                         .filter(item => item.question_count > 0),
//                     difficulty_summary: Object.entries(formData.difficulty_level_distribution)
//                         .map(([difficulty, percentage]) => ({
//                             difficulty: difficulty,
//                             question_count: Math.round((percentage / 100) * totalQuestions)
//                         }))
//                         .filter(item => item.question_count > 0),
//                     question_summary: Object.entries(formData.question_distribution)
//                         .map(([type, count]) => ({
//                             question_type: type,
//                             learning_objectives: `Assess understanding of ${formData.topic} through ${type.replace('_', ' ')}`,
//                             bloom: "Remember",
//                             difficulty: "medium",
//                             question_count: count
//                         }))
//                         .filter(item => item.question_count > 0)
//                 };
//                 console.log(res, " Finalization response");
//                 const res3 = await generateWorksheetFinal({
//                     worksheetID: res.detail[0].id,
//                     config: questionConfig
//                 })
//                 await delay(5000);
//                 router.visit(`/worksheet-result/${res3.detail[0].id}`);
//             } else {
//                 throw new Error('Failed to generate worksheet metadata');
//             }
//         },
//         onError: (error) => {
//             console.error('Error generating worksheet:', error);
//             alert('Failed to generate worksheet. Please try again.');
//             setIsGenerating(false);
//         }
//     });


//     const handleSubmit = () => {
//         if (!isFormValid) return;
//         const payload = {
//             board: formData.board,
//             grade: formData.grade,
//             subject: formData.subject,
//             number_of_questions: formData.number_of_questions,
//             question_distribution: JSON.stringify(formData.question_distribution),
//             difficulty_level_distribution: JSON.stringify(formData.difficulty_level_distribution),
//             bloom_taxonomy_distribution: JSON.stringify(formData.bloom_taxonomy_distribution),
//             topic: formData.topic || '',
//             section: formData.section || '',
//             documents: formData.documents,
//             audio: formData.audio
//         };
//         mutate(payload);
//     };

//     const cardClass = "bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-300";

//     const getStepTitle = () => {
//         switch (currentStep) {
//             case 1:
//                 return "Configure Your Worksheet";
//             case 2:
//                 return "Finalizing Configuration...";
//             case 3:
//                 return "Generating Questions...";
//             default:
//                 return "Configure Your Worksheet";
//         }
//     };

//     const TEACHING_METHODS: TeachingMethod[] = [
//         {
//             id: "Easy",
//             title: "Easy",
//             description: "Basic recall and understanding."
//         },
//         {
//             id: "Medium",
//             title: "Medium",
//             description: "Application and analysis."
//         },
//         {
//             id: "Hard",
//             title: "Hard",
//             description: "Evaluation and creation."
//         },
//     ];

//     return (
//         <>
//             {/* <HeaderTeacher /> */}
//             <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
//                 {/* Hero Section */}
//                 {/* <section className="relative w-full overflow-hidden bg-gradient-to-br from-slate-50 to-orange-50">
//                 <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
//                 <div className="py-16 flex flex-col items-center justify-center text-center px-4 relative z-10">
//                     <div className="max-w-4xl mx-auto animate-fade-in-up">
//                         <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-sm shadow-sm border border-slate-200/50 text-[var(--wwf-primary)] font-bold text-xs tracking-wide uppercase mb-6">
//                             <Sparkles size={14} />
//                             <span>AI Worksheet Generator</span>
//                         </div>
//                         <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-4">
//                             Create Custom Worksheets in <span className="text-[var(--wwf-primary)]">Minutes</span>
//                         </h1>
//                         <p className="text-xl text-slate-600 mx-auto leading-relaxed max-w-3xl">
//                             Generate personalized worksheets with AI-powered questions, tailored to your curriculum, difficulty levels, and learning objectives.
//                         </p>
//                     </div>
//                 </div>
//             </section> */}
//                 <Hero />

//                 {isCreating && <FullScreenLoader />}
//                 {/* Main Form Section */}
//                 <section className="w-full py-10 bg-[#F7F8FA]">
//                     <div className="max-w-6xl mx-auto px-4">
//                         <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200/60 p-8 md:p-12 relative overflow-hidden">
//                             <div className="absolute top-0 right-0 w-96 h-96 bg-orange-50 rounded-full filter blur-3xl opacity-40 -translate-y-1/2 translate-x-1/3"></div>
//                             <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full filter blur-3xl opacity-40 translate-y-1/2 -translate-x-1/3"></div>

//                             <div className="relative z-10">
//                                 <h2 className="text-3xl md:text-4xl font-semibold text-black mb-10 text-center tracking-tight">
//                                     {getStepTitle()}
//                                 </h2>

//                                 <div className='space-y-4'>
//                                     {/* Basic Information */}
//                                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                                         {/* Board Selection */}
//                                         <div className={cardClass}>
//                                             <CardTitle title="Education Board" icon={GraduationCap} required />
//                                             <div className="relative">
//                                                 <select
//                                                     value={formData.board}
//                                                     onChange={(e) => handleInputChange('board', e.target.value)}
//                                                     disabled={boardsLoading || !token}
//                                                     className="w-full appearance-none bg-white border border-slate-200 text-slate-700 py-4 pl-5 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all font-medium cursor-pointer hover:border-[var(--wwf-primary)]/50 disabled:opacity-50 disabled:cursor-not-allowed"
//                                                 >
//                                                     <option value="" disabled>Select board...</option>
//                                                     {boards.map((board: Board) => (
//                                                         <option key={board.id} value={board.id}>{board.name}</option>
//                                                     ))}
//                                                 </select>
//                                                 {boardsLoading && (
//                                                     <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin" />
//                                                 )}
//                                                 {!boardsLoading && (
//                                                     <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
//                                                 )}
//                                             </div>
//                                         </div>

//                                         {/* Grade Selection */}
//                                         <div className={cardClass}>
//                                             <CardTitle title="Grade Level" icon={GraduationCap} required />
//                                             <div className="relative">
//                                                 <select
//                                                     value={formData.grade}
//                                                     onChange={(e) => handleInputChange('grade', e.target.value)}
//                                                     disabled={!formData.board || gradesLoading}
//                                                     className="w-full appearance-none bg-white border border-slate-200 text-slate-700 py-4 pl-5 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all font-medium cursor-pointer hover:border-[var(--wwf-primary)]/50 disabled:opacity-50 disabled:cursor-not-allowed"
//                                                 >
//                                                     <option value="" disabled>Select grade...</option>
//                                                     {grades.map((grade: Grade) => (
//                                                         <option key={grade.id} value={grade.id}>{grade.name}</option>
//                                                     ))}
//                                                 </select>
//                                                 {gradesLoading && (
//                                                     <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin" />
//                                                 )}
//                                                 {!gradesLoading && (
//                                                     <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
//                                                 )}
//                                             </div>
//                                         </div>

//                                         {/* Subject Selection */}
//                                         <div className={cardClass}>
//                                             <CardTitle title="Subject" icon={BookOpen} required />
//                                             <div className="relative">
//                                                 <select
//                                                     value={formData.subject}
//                                                     onChange={(e) => handleInputChange('subject', e.target.value)}
//                                                     disabled={!formData.grade || subjectsLoading}
//                                                     className="w-full appearance-none bg-white border border-slate-200 text-slate-700 py-4 pl-5 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all font-medium cursor-pointer hover:border-[var(--wwf-primary)]/50 disabled:opacity-50 disabled:cursor-not-allowed"
//                                                 >
//                                                     <option value="" disabled>Select subject...</option>
//                                                     {subjects.map((subject: Subject) => (
//                                                         <option key={subject.id} value={subject.id}>{subject.name}</option>
//                                                     ))}
//                                                 </select>
//                                                 {subjectsLoading && (
//                                                     <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin" />
//                                                 )}
//                                                 {!subjectsLoading && (
//                                                     <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
//                                                 )}

//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Topic and Section */}
//                                     <div className={cardClass}>
//                                         <CardTitle title="Worksheet Details" icon={FileText} />
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                                             <div>
//                                                 <label className="block text-sm font-semibold text-slate-700 mb-2">Topic</label>
//                                                 <input
//                                                     type="text"
//                                                     placeholder="e.g., Photosynthesis, Algebra Basics"
//                                                     value={formData.topic}
//                                                     onChange={(e) => handleInputChange('topic', e.target.value)}
//                                                     className="w-full bg-white border border-slate-200 text-slate-700 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all font-medium placeholder:text-slate-400 hover:border-slate-300"
//                                                 />
//                                             </div>
//                                             <div>
//                                                 <label className="block text-sm font-semibold text-slate-700 mb-2">Section (Optional)</label>
//                                                 <input
//                                                     type="text"
//                                                     placeholder="e.g., A, B, Morning Batch"
//                                                     value={formData.section}
//                                                     onChange={(e) => handleInputChange('section', e.target.value)}
//                                                     className="w-full bg-white border border-slate-200 text-slate-700 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--wwf-primary)]/20 focus:border-[var(--wwf-primary)] transition-all font-medium placeholder:text-slate-400 hover:border-slate-300"
//                                                 />
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Number of Questions */}
//                                     <div className={cardClass}>
//                                         <CardTitle title="Number of Questions" icon={FileQuestion} required />
//                                         <div className="space-y-6">
//                                             <div className="flex items-center justify-between">
//                                                 <div>
//                                                     <h4 className="text-lg font-semibold text-slate-900">Total Questions</h4>
//                                                     <p className="text-sm text-slate-500 mt-1">Adjust the total number of questions for your worksheet</p>
//                                                 </div>
//                                                 <div className="text-right">
//                                                     <div className="text-4xl font-bold text-[var(--wwf-primary)]">{formData.number_of_questions}</div>
//                                                     <div className="text-sm text-slate-400 mt-1">questions</div>
//                                                 </div>
//                                             </div>
//                                             <div>
//                                                 <input
//                                                     type="range"
//                                                     min="5"
//                                                     max="50"
//                                                     step="1"
//                                                     value={formData.number_of_questions}
//                                                     onChange={(e) => handleInputChange('number_of_questions', e.target.value)}
//                                                     className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[var(--wwf-primary)]"
//                                                 />
//                                                 <div className="flex justify-between text-sm text-slate-500 mt-3">
//                                                     <span>5 questions</span>
//                                                     <span>25 questions</span>
//                                                     <span>50 questions</span>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Question Type Distribution */}
//                                     <div className={cardClass}>
//                                         <CardTitle title="Question Type Distribution" icon={Type} required />
//                                         <div className="space-y-4">
//                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                                 {QUESTION_TYPES.map((type) => (
//                                                     <QuestionTypeCard
//                                                         key={type.id}
//                                                         type={type}
//                                                         count={formData.question_distribution[type.id]}
//                                                         onChange={(value) => handleQuestionDistributionChange(type.id, value)}
//                                                     />
//                                                 ))}
//                                             </div>
//                                             <div className={`p-4 rounded-lg ${questionSum === formData.number_of_questions ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
//                                                 <div className="flex items-center justify-between">
//                                                     <div className="flex items-center gap-2">
//                                                         {questionSum === formData.number_of_questions ? (
//                                                             <CheckCircle className="w-5 h-5 text-green-600" />
//                                                         ) : (
//                                                             <AlertCircle className="w-5 h-5 text-red-600" />
//                                                         )}
//                                                         <span className={`font-medium ${questionSum === formData.number_of_questions ? 'text-green-700' : 'text-red-700'}`}>
//                                                             {questionSum === formData.number_of_questions
//                                                                 ? 'Perfect! Question distribution matches total'
//                                                                 : `Adjust distribution: ${questionSum} / ${formData.number_of_questions} questions`
//                                                             }
//                                                         </span>
//                                                     </div>
//                                                     <span className={`text-lg font-bold ${questionSum === formData.number_of_questions ? 'text-green-700' : 'text-red-700'}`}>
//                                                         {questionSum} / {formData.number_of_questions}
//                                                     </span>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Difficulty Level Distribution */}
//                                     <div className={cardClass}>
//                                         <CardTitle title="Difficulty Level Distribution" icon={BarChart3} required />
//                                         {/* <div className="space-y-4">
//                                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                                                 <DistributionCard
//                                                     title="Easy"
//                                                     description="Basic recall and understanding"
//                                                     value={formData.difficulty_level_distribution.easy}
//                                                     onChange={(value) => handleDifficultyChange('easy', value)}
//                                                 />
//                                                 <DistributionCard
//                                                     title="Medium"
//                                                     description="Application and analysis"
//                                                     value={formData.difficulty_level_distribution.medium}
//                                                     onChange={(value) => handleDifficultyChange('medium', value)}
//                                                 />
//                                                 <DistributionCard
//                                                     title="Hard"
//                                                     description="Evaluation and creation"
//                                                     value={formData.difficulty_level_distribution.hard}
//                                                     onChange={(value) => handleDifficultyChange('hard', value)}
//                                                 />
//                                             </div>
//                                             <div className={`p-4 rounded-lg ${difficultySum === 100 ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
//                                                 <div className="flex items-center justify-between">
//                                                     <div className="flex items-center gap-2">
//                                                         {difficultySum === 100 ? (
//                                                             <CheckCircle className="w-5 h-5 text-green-600" />
//                                                         ) : (
//                                                             <AlertCircle className="w-5 h-5 text-red-600" />
//                                                         )}
//                                                         <span className={`font-medium ${difficultySum === 100 ? 'text-green-700' : 'text-red-700'}`}>
//                                                             {difficultySum === 100
//                                                                 ? 'Perfect! Difficulty levels sum to 100%'
//                                                                 : `Adjust levels: ${difficultySum}% / 100%`
//                                                             }
//                                                         </span>
//                                                     </div>
//                                                     <span className={`text-lg font-bold ${difficultySum === 100 ? 'text-green-700' : 'text-red-700'}`}>
//                                                         {difficultySum}%
//                                                     </span>
//                                                 </div>
//                                             </div>
//                                         </div> */}
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                             {TEACHING_METHODS.map(method => (
//                                                 <div
//                                                     key={method.id}
//                                                     className="
//       relative flex items-start p-5 rounded-xl border-2 cursor-pointer 
//       border-slate-200 bg-white hover:border-[var(--wwf-primary)]/50 hover:bg-slate-50/30
//       transition-all duration-200
//     "
//                                                 >
//                                                     <div className="mr-4 mt-1 shrink-0">
//                                                         <Square className="w-6 h-6 text-slate-300" />
//                                                     </div>

//                                                     <div className="flex-1">
//                                                         <h4 className="text-base font-bold mb-1 text-slate-700">
//                                                             {method.title}
//                                                         </h4>
//                                                         <p className="text-sm text-slate-500 leading-snug">
//                                                             {method.description}
//                                                         </p>
//                                                     </div>
//                                                 </div>
//                                             ))}


//                                         </div>
//                                     </div>

//                                     {/* Bloom's Taxonomy Distribution */}
//                                     {/* <div className={cardClass}>
//                                     <CardTitle title="Bloom's Taxonomy Distribution" icon={Brain} required />
//                                     <div className="space-y-4">
//                                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                                             {BLOOM_TAXONOMY_LEVELS.map((level) => (
//                                                 <DistributionCard
//                                                     key={level.id}
//                                                     title={level.title}
//                                                     description={level.description}
//                                                     value={formData.bloom_taxonomy_distribution[level.id as keyof FormData['bloom_taxonomy_distribution']]}
//                                                     onChange={(value) => handleBloomChange(level.id as keyof FormData['bloom_taxonomy_distribution'], value)}
//                                                 />
//                                             ))}
//                                         </div>
//                                         <div className={`p-4 rounded-lg ${bloomSum === 100 ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
//                                             <div className="flex items-center justify-between">
//                                                 <div className="flex items-center gap-2">
//                                                     {bloomSum === 100 ? (
//                                                         <CheckCircle className="w-5 h-5 text-green-600" />
//                                                     ) : (
//                                                         <AlertCircle className="w-5 h-5 text-red-600" />
//                                                     )}
//                                                     <span className={`font-medium ${bloomSum === 100 ? 'text-green-700' : 'text-red-700'}`}>
//                                                         {bloomSum === 100
//                                                             ? 'Perfect! Bloom levels sum to 100%'
//                                                             : `Adjust levels: ${bloomSum}% / 100%`
//                                                         }
//                                                     </span>
//                                                 </div>
//                                                 <span className={`text-lg font-bold ${bloomSum === 100 ? 'text-green-700' : 'text-red-700'}`}>
//                                                     {bloomSum}%
//                                                 </span>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div> */}

//                                     {/* Resources Upload */}
//                                     {/* <div className={cardClass}>
//                                     <CardTitle title="Resources (Optional)" icon={Upload} />
//                                     <div className="space-y-6">
//                                         <div>
//                                             <label className="block text-sm font-semibold text-slate-700 mb-3">Reference Documents</label>
//                                             <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 hover:border-slate-300 transition-colors">
//                                                 <div className="text-center">
//                                                     <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
//                                                     <p className="text-sm text-slate-600 font-medium mb-2">Drop your documents here or click to browse</p>
//                                                     <p className="text-xs text-slate-400 mb-4">Supports PDF, DOC, DOCX, TXT (Max 10MB each)</p>
//                                                     <input
//                                                         type="file"
//                                                         multiple
//                                                         accept=".pdf,.doc,.docx,.txt"
//                                                         onChange={handleDocumentUpload}
//                                                         className="hidden"
//                                                         id="document-upload"
//                                                     />
//                                                     <label
//                                                         htmlFor="document-upload"
//                                                         className="inline-block bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-6 rounded-lg cursor-pointer transition-colors"
//                                                     >
//                                                         Choose Files
//                                                     </label>
//                                                 </div>
//                                             </div>
//                                             {formData.documents.length > 0 && (
//                                                 <div className="mt-4 space-y-2">
//                                                     {formData.documents.map((doc, index) => (
//                                                         <div key={index} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
//                                                             <div className="flex items-center gap-3">
//                                                                 <FileText className="w-5 h-5 text-slate-500" />
//                                                                 <span className="text-sm text-slate-700 truncate max-w-xs">{doc.name}</span>
//                                                             </div>
//                                                             <button
//                                                                 onClick={() => removeDocument(index)}
//                                                                 className="text-slate-400 hover:text-red-500 transition-colors"
//                                                             >
//                                                                 <Trash2 className="w-4 h-4" />
//                                                             </button>
//                                                         </div>
//                                                     ))}
//                                                 </div>
//                                             )}
//                                         </div>

//                                         <div>
//                                             <label className="block text-sm font-semibold text-slate-700 mb-3">Audio File (Optional)</label>
//                                             <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 hover:border-slate-300 transition-colors">
//                                                 <div className="text-center">
//                                                     <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
//                                                     <p className="text-sm text-slate-600 font-medium mb-2">Upload an audio file for context</p>
//                                                     <p className="text-xs text-slate-400 mb-4">Supports MP3, WAV, M4A (Max 25MB)</p>
//                                                     <input
//                                                         type="file"
//                                                         accept="audio/*"
//                                                         onChange={handleAudioUpload}
//                                                         className="hidden"
//                                                         id="audio-upload"
//                                                     />
//                                                     <label
//                                                         htmlFor="audio-upload"
//                                                         className="inline-block bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-6 rounded-lg cursor-pointer transition-colors"
//                                                     >
//                                                         Choose Audio File
//                                                     </label>
//                                                 </div>
//                                             </div>
//                                             {formData.audio && (
//                                                 <div className="mt-4 p-3 bg-slate-50 rounded-lg">
//                                                     <div className="flex items-center gap-3">
//                                                         <FileText className="w-5 h-5 text-slate-500" />
//                                                         <span className="text-sm text-slate-700">{formData.audio.name}</span>
//                                                     </div>
//                                                 </div>
//                                             )}
//                                         </div>
//                                     </div>
//                                 </div> */}

//                                     {/* Validation and Submit */}
//                                     {/* <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6">
//                                         <div className="flex items-center gap-4 mb-6">
//                                             <Info className="w-6 h-6 text-[var(--wwf-primary)] shrink-0" />
//                                             <div>
//                                                 <h4 className="font-semibold text-slate-900 mb-1">Before You Generate</h4>
//                                                 <p className="text-sm text-slate-600">
//                                                     Ensure all distributions are properly configured. The system will validate your inputs before generating the worksheet.
//                                                 </p>
//                                             </div>
//                                         </div>

//                                         <div className="space-y-3 mb-6">
//                                             <div className={`flex items-center justify-between p-3 rounded-lg ${questionSum === formData.number_of_questions ? 'bg-green-50' : 'bg-red-50'}`}>
//                                                 <span className="font-medium">Question Type Distribution</span>
//                                                 <span className={`font-bold ${questionSum === formData.number_of_questions ? 'text-green-700' : 'text-red-700'}`}>
//                                                     {questionSum}/{formData.number_of_questions}
//                                                 </span>
//                                             </div>
//                                             <div className={`flex items-center justify-between p-3 rounded-lg ${difficultySum === 100 ? 'bg-green-50' : 'bg-red-50'}`}>
//                                                 <span className="font-medium">Difficulty Levels</span>
//                                                 <span className={`font-bold ${difficultySum === 100 ? 'text-green-700' : 'text-red-700'}`}>
//                                                     {difficultySum}%
//                                                 </span>
//                                             </div>
//                                             <div className={`flex items-center justify-between p-3 rounded-lg ${bloomSum === 100 ? 'bg-green-50' : 'bg-red-50'}`}>
//                                                 <span className="font-medium">Bloom's Taxonomy</span>
//                                                 <span className={`font-bold ${bloomSum === 100 ? 'text-green-700' : 'text-red-700'}`}>
//                                                     {bloomSum}%
//                                                 </span>
//                                             </div>
//                                         </div>

//                                         <Button
//                                             onClick={handleSubmit}
//                                             disabled={!isFormValid || isCreating}
//                                             className={`
//                                                 w-full py-4 text-lg font-bold rounded-xl transition-all duration-300 relative overflow-hidden
//                                                 ${isFormValid && !isGenerating
//                                                     ? 'bg-[var(--wwf-primary)] hover:bg-[var(--wwf-primary-dark)] text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5'
//                                                     : 'bg-slate-200 text-slate-400 cursor-not-allowed'}
//                                             `}
//                                         >
//                                             <div className="relative z-10 flex items-center justify-center gap-3">
//                                                 {isGenerating ? (
//                                                     <>
//                                                         <Loader2 className="w-6 h-6 animate-spin" />
//                                                         <span>Generating Worksheet...</span>
//                                                     </>
//                                                 ) : (
//                                                     <>
//                                                         <Wand2 className="w-6 h-6" />
//                                                         <span>Generate Worksheet</span>
//                                                         <ChevronRight className="w-5 h-5" />
//                                                     </>
//                                                 )}
//                                             </div>
//                                             {isFormValid && !isGenerating && (
//                                                 <div className="absolute inset-0 -translate-x-full hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent z-0"></div>
//                                             )}
//                                         </Button>

//                                         {!isFormValid && (
//                                             <p className="mt-4 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
//                                                 <AlertCircle className="w-4 h-4" />
//                                                 Please complete all required fields and ensure distributions are valid
//                                             </p>
//                                         )}
//                                     </div> */}
//                                     <div className="mt-12 flex flex-col items-center">
//                                         {/* Note Block */}
//                                         <div className="w-full bg-orange-50 border border-orange-100 p-4 rounded-xl mb-8 flex gap-4 items-start">
//                                             <Info className="w-5 h-5 text-[var(--wwf-primary)] shrink-0 mt-0.5" />
//                                             <div>
//                                                 <p className="text-sm text-slate-600 leading-relaxed">
//                                                     Include details about specific standards, accommodations for diverse learners, or particular focus areas for your lesson.
//                                                 </p>
//                                             </div>
//                                         </div>

//                                         {/* Main Action Button */}
//                                         <button
//                                             type="submit"
//                                             disabled={!isFormValid || isCreating}
//                                             className={`
//                                                                                     relative group overflow-hidden w-auto px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform shadow-xl
//                                                                                     ${!isFormValid || isCreating
//                                                     ? 'bg-[var(--wwf-primary)] text-white hover:shadow-xl hover:-translate-y-1 active:translate-y-0'
//                                                     : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'}
//                                                                                 `}
//                                         >
//                                             <div className="relative z-10 flex items-center justify-center gap-3">
//                                                 {isGenerating ? (
//                                                     <>
//                                                         <Loader2 className="w-6 h-6 animate-spin" />
//                                                         <span>Generating Worksheet...</span>
//                                                     </>
//                                                 ) : (
//                                                     <>
//                                                         <Wand2 className="w-6 h-6" />
//                                                         <span>Generate Worksheet</span>
//                                                         <ChevronRight className="w-5 h-5" />
//                                                     </>
//                                                 )}
//                                             </div>
//                                             {/* Shine Effect */}
//                                             {isFormValid && !isCreating && (
//                                                 <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent z-0"></div>
//                                             )}
//                                         </button>

//                                         {!isFormValid && (
//                                             <p className="mt-4 text-sm font-medium text-slate-400 flex items-center gap-2">
//                                                 <CheckCircle size={14} /> Please complete all required fields to continue
//                                             </p>
//                                         )}
//                                     </div>
//                                 </div>

//                             </div>
//                         </div>
//                     </div>
//                 </section>
//             </div>
//             <Footer />
//         </>
//     );
// }


// WorksheetGenerator.layout = (page: React.ReactNode) => <AppLayout children={page} />;