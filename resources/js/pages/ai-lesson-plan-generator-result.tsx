import { getLessonPlanById } from "@/api/action";
import HeaderTeacher from "@/components/HeaderTeacher";
import Footer from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Clock, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/auth-store";
import { useLoginMutation } from "@/api/loginMutation";
import AppLayout from "@/layout/AppLayout";

/* =======================
   Unicode Decode Helper
======================= */
const decodeUnicode = (text?: string) => {
    if (!text) return text;
    return text.replace(/\\u([\dA-Fa-f]{4})/g, (_, hex) =>
        String.fromCharCode(parseInt(hex, 16))
    );
};

/* =======================
   UI Helpers
======================= */

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className="mb-12">
        <div className="flex items-center gap-3 mb-4">
            <div className="w-1.5 h-6 bg-[var(--wwf-primary)] rounded" />
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 custom-border-slate-200 p-6 space-y-4">
            {children}
        </div>
    </section>
);

const BulletList = ({ items }: { items: any[] }) => (
    <ul className="list-disc pl-6 space-y-2 text-gray-800">
        {items.map((item, i) => (
            <li key={i}>
                {typeof item === "string" ? (
                    decodeUnicode(item)
                ) : (
                    <span>
                        <strong>{decodeUnicode(item.name)}: </strong>
                        {decodeUnicode(item.description)}
                    </span>
                )}
            </li>
        ))}
    </ul>
);

const Block = ({ title, duration, components }: any) => (
    <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
            {duration && (
                <span className="flex items-center gap-1 text-sm text-gray-600 bg-gray-100 custom-border-slate-100 px-3 py-1 rounded-full">
                    <Clock size={14} />
                    {duration} min
                </span>
            )}
        </div>

        <div className="space-y-6">
            {components?.map((c: any, i: number) => (
                <div
                    key={i}
                    className="border border-gray-200 custom-border-slate-200 rounded-xl p-5 bg-[#FAFAFA]"
                >
                    <h4 className="font-semibold text-lg text-gray-900 mb-2">
                        {decodeUnicode(c.component_name)}
                        {c.duration_minutes && (
                            <span className="text-sm text-gray-500 ml-2">
                                ({c.duration_minutes} min)
                            </span>
                        )}
                    </h4>

                    {c.materials_used?.length > 0 && (
                        <div className="mt-3">
                            <p className="font-bold text-gray-700 mb-1">
                                Materials
                            </p>
                            <BulletList items={c.materials_used} />
                        </div>
                    )}

                    {c.implementation_script && (
                        <div className="mt-3">
                            <p className="font-bold text-gray-700 mb-1">
                                Implementation
                            </p>
                            <pre className="bg-white border rounded-lg p-4 text-sm whitespace-pre-wrap leading-relaxed">
                                {decodeUnicode(c.implementation_script)}
                            </pre>
                        </div>
                    )}

                    {c.formative_questions?.length > 0 && (
                        <div className="mt-3">
                            <p className="font-bold text-gray-700 mb-1">
                                Formative Questions
                            </p>
                            <BulletList items={c.formative_questions} />
                        </div>
                    )}

                    {c.expected_responses?.length > 0 && (
                        <div className="mt-3">
                            <p className="font-bold text-gray-700 mb-1">
                                Expected Responses
                            </p>
                            <BulletList items={c.expected_responses} />
                        </div>
                    )}

                    {c.teacher_notes && (
                        <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="font-bold text-gray-800 mb-1">
                                Teacher Notes
                            </p>
                            <p className="text-gray-700">
                                {decodeUnicode(c.teacher_notes)}
                            </p>
                        </div>
                    )}
                </div>
            ))}
        </div>
    </div>
);

/* =======================
   Result Page
======================= */

export default function ResultPage({ lessonID }: { lessonID: string }) {
    const [pdfLoading, setPdfLoading] = useState(false);
    const { token } = useAuthStore();
    const login = useLoginMutation();
    useEffect(() => {
        if (!token && !login.isPending) {
            login.mutate();
        }
    }, [token]);

    const { data, isLoading } = useQuery({
    queryKey: ["lesson-plan", lessonID],
    queryFn: () => getLessonPlanById(lessonID),
    enabled: !!lessonID,
    staleTime: 10_000,
    gcTime: 10 * 60_000,
    refetchOnWindowFocus: false,
    refetchInterval: (query) => {
        const status = query.state.data?.data?.status;
        if (status === "Completed" || status === "Failed") return false;
        return 10_000;
    },
});



    const downloadPdf = async () => {
        setPdfLoading(true);

        const token = localStorage.getItem("token");
        if (!token) {
            console.error("Token missing");
            setPdfLoading(false);
            return;
        }

        try {
            const response = await fetch(
                `/api/lesson-plan/${lessonID}/pdf`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "X-Auth-Token": token,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch PDF");
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            window.open(url, "_blank");
        } catch (error) {
            console.error("PDF download failed:", error);
        } finally {
            setPdfLoading(false);
        }
    };

    const lesson = data?.data;
    const status = lesson?.status;

    if (!lesson) return null;

    if (isLoading || status !== "Completed") {
        return (
            <div className="h-screen flex items-center justify-center flex-col gap-2">
                <Loader2 className="animate-spin w-8 h-8 text-[var(--wwf-primary)]" />
                <p className="text-gray-600 text-sm">
                    Generating lesson plan…
                </p>
            </div>
        );
    }

    if (status === "Failed") {
        return (
            <div className="h-screen flex items-center justify-center text-red-600">
                Failed to generate lesson plan. Please try again.
            </div>
        );
    }

    const subjectMatter = lesson.subject_matter;
    const learning = lesson.learning_standards;
    const alignment = lesson.alignment;
    const content = lesson.content_generation;
    const blocks = alignment?.instructional_blocks || {};

    return (
        <div className="bg-[#F3F4F6] min-h-screen">
            {/* <HeaderTeacher /> */}

            <div className="max-w-5xl mx-auto my-12 bg-white rounded-2xl shadow-xl p-12">

                {/* HEADER */}
                <div className="border-b custom-border-bottom-1 pb-6 mb-10 flex justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900">
                            Lesson Plan: {decodeUnicode(lesson.topic)}
                        </h1>
                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-600">
                            <span>{lesson.subject?.name}</span>
                            <span>•</span>
                            <span>{lesson.grade?.name}</span>
                            <span>•</span>
                            <span>{lesson.board?.name}</span>
                            <span>•</span>
                            <span>{lesson.duration_minutes} minutes</span>
                        </div>
                    </div>

                    {/* PDF BUTTON */}
                    <button
                        onClick={downloadPdf}
                        disabled={pdfLoading}
                        className="h-fit flex items-center gap-2 bg-[var(--wwf-primary)] text-white px-4 py-2 rounded-lg disabled:opacity-60 cursor-pointer"
                    >
                        {pdfLoading ? (
                            <>
                                <Loader2 className="animate-spin w-4 h-4" />
                                Generating…
                            </>
                        ) : (
                            <>
                                <Download size={16} />
                                Download PDF
                            </>
                        )}
                    </button>
                </div>

                {/* OBJECTIVE */}
                <Section title="Objective">
                    <BulletList
                        items={
                            learning.smart_learning_objectives.objects
                                .ai_recommendations
                        }
                    />
                </Section>

                {/* MATERIALS */}
                <Section title="Materials">
                    <BulletList
                        items={[
                            ...(alignment.materials_options?.[0]?.[0]
                                ?.ai_recommendations || []),
                            ...(alignment.materials_options?.[0]?.[0]
                                ?.additional_recommendations || []),
                        ]}
                    />
                </Section>

                {/* SUBJECT MATTER */}
                <Section title="Subject Matter">
                    <p className="font-semibold">Topics to be Covered</p>
                    <BulletList
                        items={[
                            ...subjectMatter.topics_to_be_covered.topic
                                .ai_recommendations,
                            ...subjectMatter.topics_to_be_covered.topic
                                .additional_recommendations,
                        ]}
                    />

                    <p className="font-semibold mt-4">Key Concepts</p>
                    <BulletList
                        items={[
                            ...subjectMatter.key_concepts_and_subconcepts
                                .concepts.ai_recommendations,
                            ...subjectMatter.key_concepts_and_subconcepts
                                .concepts.additional_recommendations,
                        ]}
                    />

                    <p className="font-semibold mt-4">
                        Prerequisite Knowledge
                    </p>
                    <BulletList
                        items={[
                            ...subjectMatter.prerequisite_knowledge.prerequisite
                                .ai_recommendations,
                            ...subjectMatter.prerequisite_knowledge.prerequisite
                                .additional_recommendations,
                        ]}
                    />
                </Section>

                {/* INSTRUCTIONAL FLOW */}
                <Section title="Instructional Flow">
                    {content.introduction_block?.components && (
                        <Block
                            title="Introduction"
                            duration={blocks.introduction?.duration}
                            components={content.introduction_block.components}
                        />
                    )}

                    {content.development_block?.components && (
                        <Block
                            title="Direct Instruction"
                            duration={blocks.development?.duration}
                            components={content.development_block.components}
                        />
                    )}

                    {content.guided_practice_block?.components && (
                        <Block
                            title="Guided Practice"
                            duration={blocks.guided_practice?.duration}
                            components={
                                content.guided_practice_block.components
                            }
                        />
                    )}

                    {content.independent_practice_block?.components && (
                        <Block
                            title="Independent Practice"
                            duration={blocks.independent_practice?.duration}
                            components={
                                content.independent_practice_block.components
                            }
                        />
                    )}

                    {content.closure_block?.components && (
                        <Block
                            title="Closure"
                            duration={blocks.closure?.duration}
                            components={content.closure_block.components}
                        />
                    )}

                    {content.assessment_block?.components && (
                        <Block
                            title="Assessment"
                            duration={blocks.summative_assessment?.duration}
                            components={content.assessment_block.components}
                        />
                    )}
                </Section>

                <div className="mt-20 text-center text-sm text-gray-400">
                    — End of Lesson Plan —
                </div>
            </div>

            <Footer />
        </div>
    );
};


ResultPage.layout = (page: React.ReactNode) => <AppLayout children={page} />;