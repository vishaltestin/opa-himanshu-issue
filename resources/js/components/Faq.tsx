import { useQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, HelpCircle, LucideIcon } from "lucide-react";
import { useState } from "react";
import axios from "@/lib/api"
import { HtmlContent } from "./HtmlContent";

interface FAQItem {
  question: string;
  answer: string;
}


interface SectionBadgeProps {
  icon: LucideIcon;
  text: string;
  colorClass?: string;
  bgClass?: string;
  borderClass?: string;
}

const SectionBadge: React.FC<SectionBadgeProps> = ({
  icon: Icon,
  text,
  colorClass = "text-[var(--wwf-primary)]",
  bgClass = "bg-blue-50",
  borderClass = "border-[var(--wwf-primary)]"
}) => (
  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${bgClass} border ${borderClass} ${colorClass} text-sm font-bold tracking-wider uppercase cursor-default shadow-sm`}>
    <Icon className={`w-4 h-4 ${colorClass}`} />
    <span>{text}</span>
  </div>
);

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      const res = await axios.post("/contentbycategory", {
        category_id: 4,
      });

      return res.data; // adjust if backend key differs
    },
    staleTime: 1000 * 60 * 5,
  });

  const faqs = data?.ContentData;

  // const faqs: FAQItem[] = [
  //   {
  //     question: "How does the AI create lesson plans?",
  //     answer: "Our AI analyzes your inputs (subject, grade level, topic, and teaching methods) and uses educational best practices to generate comprehensive lesson plans. Each plan includes learning objectives, activities, assessment strategies, and materials list - all customized to your needs in seconds."
  //   },
  //   {
  //     question: "Can I edit the generated lesson plans?",
  //     answer: "Yes, absolutely! Once the lesson plan is generated, you have full editing capabilities. You can tweak objectives, swap out activities, modify time allocations, or add your own personal teaching notes before exporting or saving."
  //   },
  //   {
  //     question: "Is the content aligned with educational standards?",
  //     answer: "We support major educational frameworks including Common Core (US) and National Curriculum (UK). You can specify your required standards during the setup process, and the AI will ensure the generated content aligns with those specific learning goals."
  //   }
  // ];



  return (
    <section className="w-full max-w-7xl mx-auto pb-16 px-4 md:pb-28 relative z-10">
      <div className="text-center mb-12">
        <span className="px-3 py-1 rounded-full bg-[var(--wwf-secondry)]/10 text-[var(--wwf-secondry)] text-xs font-bold">
          Help & FAQs
        </span>
        {/* <SectionBadge icon={HelpCircle} text="Frequently Asked Questions" colorClass="text-blue-700" bgClass="bg-[var(--wwf-primary)]" borderClass="border-blue-200" /> */}
        {/* <SectionBadge icon={HelpCircle} text="Frequently Asked Questions" colorClass="text-blue-600" bgClass="bg-blue-50" borderClass="border-blue-100" /> */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-wwf mb-4 leading-snug font-normal">
          Educator FAQs & Support
        </h2>
        <p className="sm:text-lg leading-relaxed md:max-w-prose mx-auto font-medium">
          A helpful guide to support your teaching journey with clear, simple answers.
        </p>
      </div>

      <div className="space-y-4 max-w-5xl mx-auto">
        {faqs?.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`
          demo-border rounded-2xl transition-all duration-300 overflow-hidden 
          ${isOpen
                  ? 'demo-border-open shadow-lg shadow-[var(--wwf-primary)]/5 bg-white'
                  : 'demo-border-hover bg-white'
                }
        `}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className={`w-full flex items-center justify-between p-3 sm:p-6 text-left transition-colors ${isOpen ? 'bg-blue-50/50' : 'bg-white'
                  }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen
                      ? 'bg-[var(--wwf-primary)] text-white'
                      : 'bg-[var(--wwf-primary)]/20 text-[var(--wwf-primary)]'
                      }`}
                  >
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <span
                    className={`font-bold sm:text-lg ${isOpen ? 'text-slate-900' : 'text-slate-700'
                      }`}
                  >
                    {faq.title}
                  </span>
                </div>

                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-[var(--wwf-primary)]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
              >
                <HtmlContent html={faq.article_description} className="p-4 sm:p-6 pt-2 sm:pl-[4.5rem] text-slate-600 leading-relaxed [&_a]:text-blue-500 [&_a]:hover:text-blue-600 [&_a]:hover:underline" />
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};

export default FAQSection;