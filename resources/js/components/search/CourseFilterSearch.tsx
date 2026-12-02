import React from "react";
import { Search, ListFilter, RotateCcw } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface CourseFilterSearchProps {
    openItem: string | undefined;
    setOpenItem: (value: string | undefined) => void;
    filters: any;
    setFilters: (filters: any) => void;
}

export const CourseFilterSearch = ({ openItem, setOpenItem, filters, setFilters }: CourseFilterSearchProps) => {
    const handleChange = (key: string, value: string) => {
        setFilters((prev: any) => ({ ...prev, [key]: value }));
    };
    const handleReset = () => {
        setFilters({
            query: "",
            tag: "",
            grade: "",
            sdg: "",
        });
    };
    return (
        // <Accordion
        //     type="single"
        //     collapsible
        //     value={openItem}
        //     onValueChange={setOpenItem}
        //     className="mt-8 border-none"
        // >
        //     <AccordionItem value="item-1" className="border-none">
        //         <AccordionContent className="overflow-visible">
        //             <div className="flex flex-wrap">
        //                 <div className="w-full">
        //                     <div className="bg-gray-100 rounded-full px-3 py-2 border border-gray-300 shadow-sm">
        //                         <form
        //                             className="flex items-center gap-4 flex-nowrap"
        //                             onSubmit={(e) => e.preventDefault()}
        //                         >
        //                             <button
        //                                 type="button"
        //                                 aria-label="Menu"
        //                                 className="bg-white border-none p-3 rounded-full text-gray-800 transition-all duration-200 flex items-center justify-center min-w-[50px] h-[50px] text-xl flex-shrink-0 leading-none"
        //                             >
        //                                 <svg
        //                                     width="16"
        //                                     height="16"
        //                                     fill="currentColor"
        //                                     viewBox="0 0 16 16"
        //                                 >
        //                                     <path d="M6 10.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5z" />
        //                                 </svg>
        //                             </button>
        //                             <div className="relative max-w-[400px] p-2 pl-3 pr-3 bg-white w-full rounded-full flex gap-4 justify-between items-center shadow-inner">

        //                                 <Input
        //                                     value={filters.query}
        //                                     onChange={(e) => handleChange("query", e.target.value)}
        //                                     placeholder="What are you looking for?"
        //                                     className="flex-1 border-none outline-none focus-visible:ring-0 shadow-none text-sm text-gray-600 bg-transparent"
        //                                 />
        //                             </div>

        //                             {/* Divider Label */}
        //                             <div className="text-gray-400 text-sm font-medium whitespace-nowrap mx-2 flex items-center gap-2">
        //                                 <ListFilter size={16} />
        //                                 Filter By
        //                             </div>

        //                             {/* Select Options Grid */}
        //                             <div className="grid grid-cols-3 w-full flex-1 gap-2.5">
        //                                 <FilterDropdown
        //                                     value={filters.tag}
        //                                     onValueChange={(val: any) => handleChange("tag", val)}
        //                                     placeholder="Select Tags"
        //                                     options={[
        //                                         "Biodiversity",
        //                                         "Biodiversity & Ecosystems",
        //                                         "Circular Economy",
        //                                         "Art & Culture",
        //                                         "Climate",
        //                                         "Education",
        //                                         "Energy",
        //                                         "Food",
        //                                         "Health",
        //                                         "Pollution",
        //                                         "Sustainable Living",
        //                                         "Waste",
        //                                         "Water"
        //                                     ]}
        //                                 />
        //                                 <FilterDropdown
        //                                     value={filters.grade}
        //                                     onValueChange={(val: any) => handleChange("grade", val)}
        //                                     placeholder="Select Grades"
        //                                     options={[
        //                                         "Grade 1-5",
        //                                         "Grade 6-8",
        //                                         "Grade 9-12",
        //                                         "Undergraduate",
        //                                         "Postgraduate",
        //                                         "Educators",
        //                                         "Others"
        //                                     ]}
        //                                 />
        //                                 <FilterDropdown
        //                                     value={filters.sdg}
        //                                     onValueChange={(val: any) => handleChange("sdg", val)}
        //                                     placeholder="Select SDG Goal"
        //                                     options={[
        //                                         "SDG 2",
        //                                         "SDG 3",
        //                                         "SDG 4",
        //                                         "SDG 5",
        //                                         "SDG 6",
        //                                         "SDG 7",
        //                                         "SDG 8",
        //                                         "SDG 9",
        //                                         "SDG 10",
        //                                         "SDG 11",
        //                                         "SDG 12",
        //                                         "SDG 13",
        //                                         "SDG 14",
        //                                         "SDG 15",
        //                                         "SDG 16",
        //                                         "SDG 17"
        //                                     ]}
        //                                 />
        //                             </div>
        //                             <button
        //                                 type="button"
        //                                 onClick={handleReset}
        //                                 className="bg-[var(--wwf-primary)] cursor-pointer hover:bg-black text-white border-none rounded-full p-4 transition-all duration-200 flex items-center justify-center shadow-md group"
        //                                 title="Reset Filters"
        //                             >
        //                                 <RotateCcw size={18} className="group-hover:-rotate-360 transition-transform duration-500" />
        //                             </button>
        //                         </form>
        //                     </div>
        //                 </div>
        //             </div>
        //         </AccordionContent>
        //     </AccordionItem>
        // </Accordion>
        <Accordion
            type="single"
            collapsible
            value={openItem}
            onValueChange={setOpenItem}
            className="mt-8 border-none"
        >
            <AccordionItem value="item-1" className="border-none">
                <AccordionContent className="overflow-visible">
                    <div className="flex flex-wrap">
                        <div className="w-full">
                            <div className="bg-gray-100 rounded-3xl lg:rounded-full p-4 lg:px-3 lg:py-2 border border-gray-300 shadow-sm w-full">
                                <form
                                    className="flex flex-col lg:flex-row items-center gap-4 w-full"
                                    onSubmit={(e) => e.preventDefault()}
                                >
                                    {/* ROW 1 (Mobile): Menu Button + Search Input */}
                                    <div className="flex w-full lg:w-auto items-center gap-4">
                                        <button
                                            type="button"
                                            aria-label="Menu"
                                            className="bg-white border-none p-3 rounded-full text-gray-800 transition-all duration-200 flex items-center justify-center min-w-[50px] h-[50px] text-xl flex-shrink-0 leading-none shadow-sm"
                                        >
                                            <svg
                                                width="16"
                                                height="16"
                                                fill="currentColor"
                                                viewBox="0 0 16 16"
                                            >
                                                <path d="M6 10.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5z" />
                                            </svg>
                                        </button>

                                        <div className="relative flex-1 lg:w-auto lg:max-w-[400px] p-2 pl-3 pr-3 bg-white rounded-full flex gap-4 justify-between items-center shadow-inner h-[50px]">
                                            <Input
                                                value={filters?.query || ""}
                                                onChange={(e) => handleChange("query", e.target.value)}
                                                placeholder="What are you looking for?"
                                                className="flex-1 border-none outline-none focus-visible:ring-0 shadow-none text-sm text-gray-600 bg-transparent h-full"
                                            />
                                        </div>
                                    </div>

                                    {/* Divider Label - Hidden on mobile to preserve the clean 3-row grid, visible on desktop */}
                                    <div className="hidden lg:flex text-gray-400 text-sm font-medium whitespace-nowrap mx-2 items-center gap-2">
                                        <ListFilter size={16} />
                                        Filter By
                                    </div>

                                    {/* ROW 2 (Mobile): Tags + Grades */}
                                    <div className="grid grid-cols-2 gap-2.5 w-full lg:flex lg:flex-1">
                                        <FilterDropdown
                                            value={filters.tag}
                                            onValueChange={(val: any) => handleChange("tag", val)}
                                            placeholder="Select Tags"
                                            options={[
                                                "Biodiversity",
                                                "Biodiversity & Ecosystems",
                                                "Circular Economy",
                                                "Art & Culture",
                                                "Climate",
                                                "Education",
                                                "Energy",
                                                "Food",
                                                "Health",
                                                "Pollution",
                                                "Sustainable Living",
                                                "Waste",
                                                "Water"
                                            ]}
                                        />
                                        <FilterDropdown
                                            value={filters.grade}
                                            onValueChange={(val: any) => handleChange("grade", val)}
                                            placeholder="Select Grades"
                                            options={[
                                                "Grade 1-5",
                                                "Grade 6-8",
                                                "Grade 9-12",
                                                "Undergraduate",
                                                "Postgraduate",
                                                "Educators",
                                                "Others"
                                            ]}
                                        />
                                    </div>

                                    {/* ROW 3 (Mobile): SDG + Reset Button */}
                                    <div className="grid grid-cols-3 gap-2.5 w-full lg:flex lg:w-auto">
                                        <div className="col-span-2">
                                            <FilterDropdown
                                                value={filters.sdg}
                                                onValueChange={(val: any) => handleChange("sdg", val)}
                                                placeholder="Select SDG Goal"
                                                options={[
                                                    "SDG 2",
                                                    "SDG 3",
                                                    "SDG 4",
                                                    "SDG 5",
                                                    "SDG 6",
                                                    "SDG 7",
                                                    "SDG 8",
                                                    "SDG 9",
                                                    "SDG 10",
                                                    "SDG 11",
                                                    "SDG 12",
                                                    "SDG 13",
                                                    "SDG 14",
                                                    "SDG 15",
                                                    "SDG 16",
                                                    "SDG 17"
                                                ]}
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleReset}
                                            className="bg-[var(--wwf-primary)] w-full lg:w-[50px] h-[50px] cursor-pointer hover:bg-black text-white border-none rounded-full flex items-center justify-center shadow-md group transition-all duration-200"
                                            title="Reset Filters"
                                        >
                                            <RotateCcw size={18} className="group-hover:-rotate-360 transition-transform duration-500" />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
};

/** Internal helper to keep the main component clean */
const FilterDropdown = ({ placeholder, options, value, onValueChange }: any) => (
    // If value is null or empty string, force it to undefined to show placeholder
    <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="py-6 px-4 text-gray-500 bg-white border-none rounded-full focus:ring-0 w-full shadow-sm">
            <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
            {/* Keeping "all" allows users to manually clear a single filter */}
            <SelectItem value="all">All Options</SelectItem>

            {options.map((opt: string) => (
                <SelectItem key={opt} value={opt}>
                    {opt}
                </SelectItem>
            ))}
        </SelectContent>
    </Select>
);