import axios from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Check, ChevronDown, Upload, X } from 'lucide-react';
import Input from './form/input/Input';
import { toast } from 'sonner';

// 1. Zod schema updated for Arrays
const lessonSchema = z.object({
    title: z
        .string()
        .min(3, 'Title must be at least 3 characters')
        .max(255, 'Title cannot exceed 255 characters') // Add max limit
        .trim(), // Remove leading/trailing spaces
    class: z.string().min(1, 'Please select a grade/class'),
    duration_time: z.string().min(1, 'Please select a duration'),
    subject: z.array(z.string()).min(1, 'Please select at least one subject'),
    goal: z.array(z.string()).min(1, 'Please select at least one SDG goal'),
});

type LessonFormData = z.infer<typeof lessonSchema>;

const SDG_OPTIONS = [
    'SDG 2',
    'SDG 3',
    'SDG 4',
    'SDG 5',
    'SDG 6',
    'SDG 7',
    'SDG 8',
    'SDG 9',
    'SDG 10',
    'SDG 11',
    'SDG 12',
    'SDG 13',
    'SDG 14',
    'SDG 15',
    'SDG 16',
    'SDG 17',
];

const SUBJECT_OPTIONS = ['English', 'Mathematics', 'Science', 'History', 'Geography', 'Arts', 'Physical Education', 'Computer Science'];

export function LessonFormDialog() {
    const [files, setFiles] = useState<{ pdf?: File }>({});
    const [fileError, setFileError] = useState<string>('');

    const { user } = useAuthStore();
    const queryClient = useQueryClient();

    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<LessonFormData>({
        resolver: zodResolver(lessonSchema),
        defaultValues: {
            title: '',
            class: '',
            duration_time: '',
            subject: [],
            goal: [],
        },
    });

    const submitMutation = useMutation({
        mutationFn: async (formData: FormData) => {
            const res = await axios.post('/submit-lessonplan', formData);
            return res.data;
        },
        onSuccess: (data) => {
            // 2. Handle Backend Validation Array Errors (Status 200 OK)
            if (data?.error) {
                if (Array.isArray(data.error) && data.error.length > 0) {
                    toast.error(data.error[0]); // Show the first validation error
                } else {
                    toast.error('Validation failed. Please check your inputs.');
                }
                return;
            }

            // 3. Handle Success
            if (data?.success) {
                toast.success(data.message || 'Lesson plan submitted successfully!');
                queryClient.invalidateQueries({ queryKey: ['lessonPlans', user?.id] });
                reset();
                setFiles({});
            } else {
                toast.error(data?.message || 'Failed to submit lesson plan.');
            }
        },
        onError: (err: any) => {
            // 4. Handle Axios Errors (e.g., your custom 422 MIME type response)
            const errorData = err?.response?.data;
            if (errorData?.message) {
                toast.error(errorData.message);
            } else if (errorData?.error && Array.isArray(errorData.error)) {
                toast.error(errorData.error[0]);
            } else {
                toast.error('An error occurred while submitting. Please try again.');
            }
        },
    });

    const onSubmit = (data: LessonFormData) => {
        if (!user?.id) return;

        if (!files.pdf) {
            setFileError('A PDF or Word document is required to create a lesson plan.');
            return;
        }
        setFileError('');

        const formData = new FormData();
        formData.append('user_id', user.id.toString());
        formData.append('title', data.title);
        formData.append('class', data.class);
        formData.append('duration_time', data.duration_time);

        // Convert arrays to comma-separated strings for Laravel validator ('string')
        formData.append('subject', data.subject.join(', '));
        formData.append('goal', data.goal.join(', '));

        formData.append('file', files.pdf);

        submitMutation.mutate(formData);
    };

    return (
        <div className="relative rounded-2xl border border-slate-200/60 bg-white p-4 shadow-xl shadow-slate-200/50 md:rounded-[2.5rem] md:p-12">
            <h2 className="mb-3 text-center text-2xl font-semibold tracking-tight text-black sm:text-3xl md:text-4xl">Upload Lesson Plans</h2>
            <p className="mb-10 text-center md:text-lg">Upload and organize lesson plans here to streamline your teaching process.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
                    <div className="space-y-2 md:col-span-2">
                        <Input
                            label="Lesson title"
                            id="title"
                            maxLength={255}
                            autoComplete="off"
                            placeholder="Enter lesson title"
                            {...register('title')}
                        />
                        {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
                    </div>
                    <div className="space-y-2">
                        {/* <Label className="mb-1 inline-block text-sm font-medium text-gray-500">Grade/Class</Label> */}
                        <Controller
                            name="class"
                            control={control}
                            render={({ field }) => (
                                <Select value={field.value} onValueChange={field.onChange}>
                                    <SelectTrigger className="!h-12 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] focus:shadow-md data-[placeholder]:text-black md:!h-16">
                                        <SelectValue placeholder="Select grade..." />
                                    </SelectTrigger>
                                    <SelectContent className="z-[9999]">
                                        <SelectItem value="Grade 1-5">Grade 1-5</SelectItem>
                                        <SelectItem value="Grade 6-8">Grade 6-8</SelectItem>
                                        <SelectItem value="Grade 9-12">Grade 9-12</SelectItem>
                                        <SelectItem value="Undergraduate">Undergraduate</SelectItem>
                                        <SelectItem value="Postgraduate">Postgraduate</SelectItem>
                                        <SelectItem value="Educators">Educators</SelectItem>
                                        <SelectItem value="Others">Others</SelectItem>
                                    </SelectContent>
                                </Select>
                            )}
                        />
                        {errors.class && <p className="text-xs text-red-500">{errors.class.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
                    <div className="space-y-2">
                        <Label className="mb-1 inline-block text-sm font-medium text-gray-500">Lesson Duration</Label>
                        <Controller
                            name="duration_time"
                            control={control}
                            render={({ field }) => (
                                <Select value={field.value} onValueChange={field.onChange}>
                                    <SelectTrigger className="!h-12 w-full rounded-md border-gray-400 focus:border-[var(--wwf-primary)] focus:shadow-md data-[placeholder]:text-black md:!h-16">
                                        <SelectValue placeholder="Select duration..." />
                                    </SelectTrigger>
                                    <SelectContent className="z-[9999]">
                                        <SelectItem value="5-10 minutes">5-10 minutes</SelectItem>
                                        <SelectItem value="10-15 minutes">10-15 minutes</SelectItem>
                                        <SelectItem value="15-30 minutes">15-30 minutes</SelectItem>
                                        <SelectItem value="30-45 minutes">30-45 minutes</SelectItem>
                                        <SelectItem value="45-60 minutes">45-60 minutes</SelectItem>
                                        <SelectItem value="1-2 hours">1-2 hours</SelectItem>
                                        <SelectItem value="2-3 hours">2-3 hours</SelectItem>
                                        <SelectItem value="3-4 hours">3-4 hours</SelectItem>
                                        <SelectItem value="4-5 hours">4-5 hours</SelectItem>
                                        <SelectItem value="Flexible">Flexible</SelectItem>
                                    </SelectContent>
                                </Select>
                            )}
                        />
                        {errors.duration_time && <p className="text-xs text-red-500">{errors.duration_time.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label className="mb-1 inline-block text-sm font-medium text-gray-500">Subjects</Label>
                        <Controller
                            name="subject"
                            control={control}
                            render={({ field }) => (
                                <CustomMultiSelect
                                    options={SUBJECT_OPTIONS}
                                    selected={field.value}
                                    onChange={field.onChange}
                                    placeholder="Select subjects..."
                                />
                            )}
                        />
                        {errors.subject && <p className="text-xs text-red-500">{errors.subject.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label className="mb-1 inline-block text-sm font-medium text-gray-500">SDG Goals</Label>
                        <Controller
                            name="goal"
                            control={control}
                            render={({ field }) => (
                                <CustomMultiSelect
                                    options={SDG_OPTIONS}
                                    selected={field.value}
                                    onChange={field.onChange}
                                    placeholder="Select SDG goals..."
                                />
                            )}
                        />
                        {errors.goal && <p className="text-xs text-red-500">{errors.goal.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="pdf" className="text-sm font-semibold">
                            PDF File
                        </Label>
                        <div className="relative">
                            <ImageUpload
                                onFileSelect={(file) => {
                                    setFiles((prev) => ({ ...prev, pdf: file }));
                                    setFileError('');
                                }}
                                acceptedFormats=".pdf,.doc,.docx"
                                maxSize={10 * 1024 * 1024}
                                type="pdf"
                            />
                            {files.pdf && <p className="text-sm font-medium text-green-600">Attached: {files.pdf.name}</p>}

                            {/* 3. ADD THIS: Display the file error right under the dropzone */}
                            {fileError && <p className="mt-2 text-sm font-medium text-red-500">{fileError}</p>}
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex justify-center">
                    <Button variant="orgOutline" size="lg2" type="submit" className="px-10" disabled={submitMutation.isPending}>
                        {submitMutation.isPending ? 'Creating...' : 'Create Lesson'}
                    </Button>
                </div>
            </form>
        </div>
    );
}

// ----------------------------------------------------------------------
// Custom MultiSelect Component (Matches Shadcn Select Styling)
// ----------------------------------------------------------------------

interface MultiSelectProps {
    options: string[];
    selected: string[];
    onChange: (selected: string[]) => void;
    placeholder?: string;
}

function CustomMultiSelect({ options, selected = [], onChange, placeholder = 'Select...' }: MultiSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleOption = (option: string) => {
        const isSelected = selected.includes(option);
        if (isSelected) {
            onChange(selected.filter((item) => item !== option));
        } else {
            onChange([...selected, option]);
        }
    };

    return (
        <div className="relative w-full" ref={containerRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    'flex h-12 w-full items-center justify-between rounded-md border border-gray-400 bg-white px-3 py-2 text-sm focus:shadow-md focus:ring-1 focus:ring-[var(--wwf-primary)] focus:outline-none md:h-16',
                    selected.length === 0 && 'text-muted-foreground',
                )}
            >
                <span className="truncate pr-4 text-black">{selected.length > 0 ? selected.join(', ') : placeholder}</span>
                <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
            </button>

            {isOpen && (
                <div className="absolute top-[calc(100%+4px)] left-0 z-[9999] w-full min-w-[8rem] animate-in overflow-hidden rounded-md border bg-white text-popover-foreground shadow-md fade-in-80">
                    <div className="max-h-60 overflow-y-auto p-1">
                        {options.map((option) => (
                            <div
                                key={option}
                                onClick={() => toggleOption(option)}
                                className={cn(
                                    'relative flex w-full cursor-pointer items-center rounded-sm py-2 pr-2 pl-8 text-sm outline-none select-none hover:bg-gray-100 focus:bg-accent focus:text-accent-foreground',
                                    selected.includes(option) ? 'font-medium text-accent-foreground' : 'text-black',
                                )}
                            >
                                <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                                    {selected.includes(option) && <Check className="h-4 w-4" />}
                                </span>
                                {option}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// ----------------------------------------------------------------------
// ImageUpload Component
// ----------------------------------------------------------------------

interface ImageUploadProps {
    onFileSelect: (file: File) => void;
    acceptedFormats: string;
    maxSize: number;
    type: 'image' | 'pdf';
}

function ImageUpload({ onFileSelect, acceptedFormats, maxSize, type }: ImageUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragEnter = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const validateFile = (file: File): boolean => {
        // 1. Check Size
        if (file.size > maxSize) {
            setError(`File size must be less than ${Math.round(maxSize / (1024 * 1024))}MB`);
            return false;
        }

        // 2. Check MIME Type (The actual file signature)
        const validMimeTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
        ];

        if (!validMimeTypes.includes(file.type)) {
            setError('Invalid file type. Please upload a genuine PDF or Word document.');
            return false;
        }

        // 3. Check Extension (Backup check)
        const formats = acceptedFormats.split(',').map((f) => f.trim());
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();

        if (!formats.includes(fileExtension)) {
            setError(`Accepted formats: ${acceptedFormats}`);
            return false;
        }

        setError('');
        return true;
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            const file = files[0];
            if (validateFile(file)) {
                onFileSelect(file);
            }
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.currentTarget.files;
        if (files && files.length > 0) {
            const file = files[0];
            if (validateFile(file)) {
                onFileSelect(file);
            }
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div>
            <div
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={handleClick}
                className={cn(
                    'custom-dashed-border-secondry relative cursor-pointer rounded-lg p-8 py-8 text-center transition-all duration-200',
                    'hover:bg-green-50/50',
                    isDragging ? 'border-green-500 bg-green-50 shadow-lg' : 'border-gray-300 bg-gray-50/50',
                )}
            >
                <input ref={fileInputRef} type="file" accept={acceptedFormats} onChange={handleFileChange} className="hidden" />

                <div className="flex flex-col items-center gap-3">
                    <div
                        className={cn(
                            'rounded-lg p-3 transition-colors duration-200',
                            isDragging ? 'bg-green-200 text-green-700' : 'bg-gray-200 text-gray-600',
                        )}
                    >
                        <Upload size={24} />
                    </div>
                    <div>
                        <p className="font-semibold text-gray-700">Drag and drop your file here</p>
                        <p className="mt-1 text-sm text-gray-500">or click to browse</p>
                        <p className='mt-2 text-sm text-red-500'>only .pdf, .doc, .docx supported</p>
                    </div>
                </div>
            </div>

            {error && (
                <div className="mt-2 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3">
                    <X size={18} className="mt-0.5 flex-shrink-0 text-red-600" />
                    <p className="text-sm text-red-700">{error}</p>
                </div>
            )}
        </div>
    );
}
