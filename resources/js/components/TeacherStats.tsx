import { ArrowUpRight, BookOpen, FileText, Sparkles, GraduationCap, LucideIcon, Users } from "lucide-react";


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
  colorClass = "text-blue-600", 
  bgClass = "bg-blue-50", 
  borderClass = "border-blue-100" 
}) => (
  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${bgClass} border ${borderClass} ${colorClass} text-sm font-bold tracking-wider uppercase cursor-default shadow-sm`}>
    <Icon className={`w-4 h-4 ${colorClass}`} />
    <span>{text}</span>
  </div>
);


interface StatItem {
  value: string;
  label: string;
  icon: React.ReactNode;
  sub: string;
}


const StatsSection: React.FC = () => {
  const stats: StatItem[] = [
    { value: "5k+", label: "Educators", icon: <GraduationCap className="w-6 h-6" />, sub: "Joined this month" },
    { value: "20k+", label: "Total Students", icon: <Users className="w-6 h-6" />, sub: "Active learners" },
    { value: "2k+", label: "Resources", icon: <BookOpen className="w-6 h-6" />, sub: "Verified content" },
    { value: "1k+", label: "Lesson Plans", icon: <FileText className="w-6 h-6" />, sub: "Ready to use" },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto pb-28 pt-16 relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <SectionBadge icon={Sparkles} text="Impact at Scale" colorClass="text-blue-600" bgClass="bg-blue-50" borderClass="border-blue-100" />
        <h2 className="text-5xl md:text-6xl font-wwf mb-4 leading-snug font-normal">
          Trusted by the world's
          best educators
        </h2>
        <p className="text-lg leading-relaxed max-w-prose mx-auto font-medium">
          Join thousands of satisfied teachers who have transformed their lesson planning process with our AI-powered tool
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="group relative bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-200 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="flex justify-between items-start mb-8">
                <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                  {stat.icon}
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 transition-colors duration-300" />
              </div>
              <div>
                <h3 className="text-5xl font-bold text-slate-900 mb-2 tracking-tighter group-hover:tracking-normal transition-all duration-500 group-hover:text-blue-700">{stat.value}</h3>
                <p className="text-slate-800 font-semibold text-lg tracking-wide">{stat.label}</p>
                {/* <p className="text-slate-400 text-sm mt-1 font-medium">{stat.sub}</p> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;