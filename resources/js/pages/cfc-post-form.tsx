import { Head, Link } from '@inertiajs/react';
import React, { useCallback, useMemo, useState } from 'react';
// import { highlightText } from '@/components/HighlightText';
// import { HtmlContent } from '@/components/HtmlContent';
// import { useContentByAlias } from '@/hooks/useContent';
import { FormCard, FormField, FormSection, FormSelect, FormTextarea } from '@/components/cfc-form';
import Footer from '@/components/Footer';
import InfoBanner from '@/components/InfoBanner';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { Separator } from '@radix-ui/react-select';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ArrowLeft, Building2, Car, Download, Droplets, Home, Loader2, RotateCcw, Send, ShieldAlert, Sparkles, Trash2, TreePine, Wind, Zap } from 'lucide-react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

// Zod validation schema
const formSchema = z.object({
    school: z.string().min(1, 'School is required'),
    event: z.string().min(1, 'Event is required'),
    contactName: z.string().min(1, 'Contact name is required'),
    contactMobile: z
        .string()
        .min(10, 'Mobile number must be at least 10 digits')
        .regex(/^[0-9]+$/, 'Mobile number must contain only digits'),
    contactEmail: z.string().email('Invalid email address'),
    eventDate: z.string().min(1, 'Event date is required'),
    eventDuration: z
        .string()
        .min(1, 'Event duration is required')
        .refine((val) => !isNaN(Number(val)) && Number(val) > 0, 'Must be a positive number'),
    participantsCount: z
        .string()
        .min(1, 'Participants count is required')
        .refine((val) => !isNaN(Number(val)) && Number(val) > 0, 'Must be a positive number'),
    electricityType: z.enum(['grid', 'renewable', 'na']),
    electricityUnits: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    generatorType: z.enum(['diesel', 'petrol', 'cng', 'na']),
    generatorLiters: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    dieselUsage: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    petrolUsage: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    cngUsage: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    publicTransportUsers: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    carpoolUsers: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    privateVehicleUsers: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    cycleWalkUsers: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    wasteSegregation: z.enum(['Yes', 'No']),
    wasteComposting: z.enum(['Yes', 'No']),
    landfillWaste: z
        .string()
        .refine((val) => !val || !isNaN(Number(val)), 'Must be a number')
        .optional(),
    otherEfforts: z
        .string()
        .max(500, 'Description cannot exceed 500 characters')
        .regex(/^[^<>]*$/, 'HTML tags and angle brackets are not allowed')
        .optional(),
});

type FormData = z.infer<typeof formSchema>;

// Query keys for React Query
const queryKeys = {
    schools: ['schools', 'post-event'],
    events: (schoolName: string) => ['events', schoolName, 'post-event'],
    eventDetails: (schoolName: string, eventName: string) => ['eventDetails', schoolName, eventName],
};

// API Fetchers
const fetchSchools = async (): Promise<{ schoolName: string }[]> => {
    const response = await axios.get('/carbon-schools');
    return response.data;
};

const fetchSchoolEvents = async (schoolName: string): Promise<{ eventName: string }[]> => {
    if (!schoolName) return [];
    const response = await axios.get('/carbon-school-events', {
        params: { schoolName },
    });
    return response.data;
};

const fetchEventDetails = async (schoolName: string, eventName: string): Promise<any> => {
    if (!schoolName || !eventName) return null;
    const response = await axios.get('/carbon-event-details', {
        params: { schoolName, eventName },
    });
    return response.data;
};

export default function PostForm() {
    const [selectedSchool, setSelectedSchool] = useState<string>('');
    const [selectedEvent, setSelectedEvent] = useState<string>('');
    const { executeRecaptcha } = useGoogleReCaptcha();

    const {
        register,
        handleSubmit,
        control,
        watch,
        setError,
        clearErrors,
        setValue,
        reset,
        formState: { errors, isDirty },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            school: '',
            event: '',
            contactName: '',
            contactMobile: '',
            contactEmail: '',
            eventDate: '',
            eventDuration: '',
            participantsCount: '',
            electricityType: 'grid',
            electricityUnits: '',
            generatorType: 'diesel',
            generatorLiters: '',
            dieselUsage: '',
            petrolUsage: '',
            cngUsage: '',
            publicTransportUsers: '',
            carpoolUsers: '',
            privateVehicleUsers: '',
            cycleWalkUsers: '',
            wasteSegregation: 'Yes',
            wasteComposting: 'Yes',
            landfillWaste: '',
            otherEfforts: '',
        },
        mode: 'onChange',
    });

    const watchSchool = watch('school');
    const watchEvent = watch('event');

    // Fetch schools from Laravel API
    const { data: schoolsData, isLoading: isSchoolsLoading } = useQuery({
        queryKey: queryKeys.schools,
        queryFn: fetchSchools,
        staleTime: 5 * 60 * 1000,
    });

    // Fetch events for the selected school
    const { data: eventsData, isLoading: isEventsLoading } = useQuery({
        queryKey: queryKeys.events(watchSchool),
        queryFn: () => fetchSchoolEvents(watchSchool),
        enabled: !!watchSchool,
        staleTime: 5 * 60 * 1000,
    });

    // Fetch specific event details to autofill the form
    const { data: eventDetailsData } = useQuery({
        queryKey: queryKeys.eventDetails(watchSchool, watchEvent),
        queryFn: () => fetchEventDetails(watchSchool, watchEvent),
        enabled: !!watchSchool && !!watchEvent,
        staleTime: 5 * 60 * 1000,
    });

    // Auto-fill form fields when event details are fetched
    React.useEffect(() => {
        if (eventDetailsData) {
            setValue('contactName', eventDetailsData.contactName || '', { shouldValidate: true });
            setValue('contactMobile', eventDetailsData.contactMobile || '', { shouldValidate: true });
            setValue('contactEmail', eventDetailsData.contactEmail || '', { shouldValidate: true });
            setValue('eventDate', eventDetailsData.eventDate || '', { shouldValidate: true });
            setValue('eventDuration', eventDetailsData.eventDuration || '', { shouldValidate: true });
            setValue('participantsCount', eventDetailsData.participantsCount || '', { shouldValidate: true });
        }
    }, [eventDetailsData, setValue]);

    // Submit form mutation mapped to Laravel API
    const submitFormMutation = useMutation({
        mutationFn: async ({ data, token }: { data: FormData; token: string }) => {
            const payload = {
                schoolName: data.school,
                eventName: data.event,
                eventStage: 'Post-event',
                contactName: data.contactName,
                contactEmail: data.contactEmail,
                contactMobile: data.contactMobile,
                eventDate: data.eventDate,
                eventDuration: data.eventDuration,
                participantsCount: data.participantsCount,
                electricityType: data.electricityType,
                electricityUnits: data.electricityUnits || '',
                generatorType: data.generatorType,
                generatorLiters: data.generatorLiters || '',
                dieselUsage: data.dieselUsage || '',
                petrolUsage: data.petrolUsage || '',
                cngUsage: data.cngUsage || '',
                publicTransportUsers: data.publicTransportUsers || '',
                carpoolUsers: data.carpoolUsers || '',
                privateVehicleUsers: data.privateVehicleUsers || '',
                cycleWalkUsers: data.cycleWalkUsers || '',
                wasteSegregation: data.wasteSegregation,
                wasteComposting: data.wasteComposting,
                landfillWaste: data.landfillWaste || '',
                otherEfforts: data.otherEfforts || '',
                'g-recaptcha-response': token,
            };

            const response = await axios.post('/save-postform', payload);
            if (response.data?.error || response.data?.status === 0 || response.data?.success === false) {
                const errorMsg = Array.isArray(response.data.error)
                    ? response.data.error[0]
                    : response.data.message || response.data.error || 'Submission failed';
                throw new Error(errorMsg);
            }
            return response.data;
        },
        onSuccess: () => {
            toast.success('Thank you! We will analyse the submitted data and get back to you.', { duration: 5000 });
            reset();
            setSelectedSchool('');
            setSelectedEvent('');
        },
        onError: (error: any) => {
            console.error('Submission error:', error);
            const errorMsg =
                error?.response?.data?.message || error?.response?.data?.error?.[0] || error?.message || 'Failed to submit form. Please try again.';
            const lowerMsg = String(errorMsg).toLowerCase();

            if (lowerMsg.includes('captcha') || lowerMsg.includes('recaptcha') || lowerMsg.includes('bot')) {
                setError('root.captcha', {
                    type: 'server',
                    message: 'Security Validation Failed. Please try again.',
                });
            } else {
                toast.error(errorMsg);
            }
        },
    });

    const handlePrint = useCallback(() => window.print(), []);

    // const onSubmit = useCallback(
    //     (data: FormData) => {
    //         submitFormMutation.mutate(data);
    //     },
    //     [submitFormMutation],
    // );
    const onSubmit = async (data: FormData) => {
        clearErrors('root');

        if (!executeRecaptcha) {
            setError('root.captcha', {
                type: 'manual',
                message: 'Security check is still loading. Please wait a moment and try again.',
            });
            return;
        }

        try {
            const token = await executeRecaptcha('cfc');
            if (!token) throw new Error('reCAPTCHA token missing');

            submitFormMutation.mutate({ data, token });
        } catch (error) {
            console.error('reCAPTCHA Error:', error);
            setError('root.captcha', {
                type: 'manual',
                message: 'Unable to verify security check. Please disable strict ad-blockers and try again.',
            });
        }
    };

    const handleSchoolChange = useCallback(
        (value: string) => {
            setValue('school', value, { shouldValidate: true });
            setValue('event', '', { shouldValidate: true });
            setSelectedSchool(value);
            setSelectedEvent('');
        },
        [setValue],
    );

    const handleEventChange = useCallback(
        (value: string) => {
            setValue('event', value, { shouldValidate: true });
            setSelectedEvent(value);
        },
        [setValue],
    );

    // Map options for dropdowns
    const schoolOptions = useMemo(() => {
        return (schoolsData || []).map((s) => ({ value: s.schoolName, label: s.schoolName }));
    }, [schoolsData]);

    const eventOptions = useMemo(() => {
        return (eventsData || []).map((e) => ({ value: e.eventName, label: e.eventName }));
    }, [eventsData]);

    const electricityOptions = useMemo(
        () => [
            { value: 'grid', label: 'Grid Electricity' },
            { value: 'renewable', label: 'Renewable Energy' },
            { value: 'na', label: 'Not Applicable' },
        ],
        [],
    );

    const generatorOptions = useMemo(
        () => [
            { value: 'diesel', label: 'Diesel' },
            { value: 'petrol', label: 'Petrol' },
            { value: 'cng', label: 'CNG' },
            { value: 'na', label: 'Not Applicable' },
        ],
        [],
    );

    const wasteOptions = useMemo(
        () => [
            { value: 'Yes', label: 'Done' },
            { value: 'No', label: 'Not Done' },
        ],
        [],
    );

    const transportFields = useMemo(
        () => [
            { id: 'publicTransportUsers', label: 'Public Transport Users' },
            { id: 'carpoolUsers', label: 'Carpool Users' },
            { id: 'privateVehicleUsers', label: 'Private Vehicle Users' },
            { id: 'cycleWalkUsers', label: 'Bicycle/Walking Users' },
        ],
        [],
    );

    const isLoading = isSchoolsLoading;
    const isSubmitting = submitFormMutation.isPending;

    return (
        <>
            <Head title="Carbon Footprint Calculator | One Planet Academy | WWF-India | A digital learning destination for environment and sustainability" />

            <section className="relative w-full overflow-hidden bg-[#f8fafc]">
                <div className="absolute inset-0 bg-[radial-gradient(at_top_left,_#f36c4210_0%,_transparent_50%),_radial-gradient(at_top_right,_#f36c4220_0%,_transparent_50%),_radial-gradient(at_bottom_left,_#f36c4215_0%,_transparent_50%),_radial-gradient(at_bottom_right,_#f36c4205_0%,_transparent_50%)]"></div>
                <div className="pointer-events-none absolute top-0 left-0 h-full w-full overflow-hidden">
                    <div className="animate-float-slow absolute top-10 left-10 h-32 w-32 rounded-full bg-[#f36c42] opacity-[0.06] blur-xl"></div>
                    <div className="animate-float-medium absolute right-10 bottom-20 h-56 w-56 rounded-full bg-[#f36c42] opacity-[0.06] blur-xl"></div>
                    <div className="animate-float-fast absolute top-[20%] right-[15%] h-16 w-16 rotate-12 rounded-xl border-4 border-[#f36c42]/20"></div>
                    <div className="animate-float-medium absolute bottom-[30%] left-[10%] h-20 w-20 rounded-full border-8 border-orange-200/30"></div>
                    <div className="animate-float-slow absolute top-[15%] left-[25%] h-0 w-0 rotate-45 border-r-[15px] border-b-[26px] border-l-[15px] border-r-transparent border-b-[#f36c42]/20 border-l-transparent"></div>
                    <div className="animate-float-slow absolute right-[5%] bottom-[10%] grid grid-cols-4 gap-3 opacity-20">
                        {[...Array(16)].map((_, i) => (
                            <div key={i} className="h-1.5 w-1.5 rounded-full bg-[#f36c42]"></div>
                        ))}
                    </div>
                    <div className="grid-pattern absolute inset-0 opacity-[0.03]"></div>
                </div>
                <div className="relative z-10 flex flex-col items-center justify-center px-4 py-12 pt-14 text-center">
                    <div className="animate-fade-in-up relative z-10 mx-auto max-w-4xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/50 bg-white/80 px-5 py-2 text-xs font-bold tracking-wide text-[var(--wwf-primary)] uppercase shadow-sm backdrop-blur-sm">
                            <span>Carbon Footprint Calculator</span>
                        </div>
                        <h1 className="mb-2 font-wwf text-4xl leading-snug text-slate-900 md:text-7xl">
                            Post
                            <span className="text-[var(--wwf-primary)]"> Event </span>
                            Form
                        </h1>
                        <p className="mx-auto text-xl leading-relaxed text-slate-600">Track and Reduce Your Event's Environmental Impact</p>
                        <div className="mt-6 flex flex-wrap justify-center gap-3">
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-accent-foreground">
                                <TreePine className="h-4 w-4 text-primary" />
                                <span>Track Emissions</span>
                            </div>
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-accent-foreground">
                                <Wind className="h-4 w-4 text-primary" />
                                <span>Reduce Impact</span>
                            </div>
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-accent-foreground">
                                <Droplets className="h-4 w-4 text-primary" />
                                <span>Go Green</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="min-h-screen bg-background">
                <section className="bg-[#F7F8FA] px-4 pt-10 pb-12 md:px-8 md:pb-20">
                    <div className="mx-auto w-full max-w-5xl">
                        <FormCard
                            description="Fill in real data to calculate your event's carbon footprint and reduction potential"
                            headerActions={
                                <>
                                    {/* <Button variant="outline" size="lg" onClick={handlePrint} className="gap-2">
                                        <Printer className="h-4 w-4" />
                                        Print
                                    </Button> */}
                                    <a
                                        href="https://docs.google.com/document/d/1_Hd4zdJNNUTesNr1c3HZ7We_QWnM_3sV8R8l8RISPfY/edit?usp=sharing"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <Button variant="outline" size="lg" className="gap-2">
                                            <Download className="h-4 w-4" />
                                            Guide
                                        </Button>
                                    </a>
                                    <Button variant="ghost" size="lg" asChild>
                                        <Link href="/" className="flex items-center gap-2">
                                            <Home className="h-4 w-4" />
                                            Home
                                        </Link>
                                    </Button>
                                </>
                            }
                            headerContent={
                                <InfoBanner variant="warning" title="Climate Champion Schools" className="mt-4 pb-4">
                                    Schools that actively track and reduce event emissions may be recognized as Climate Champion Schools!
                                </InfoBanner>
                            }
                        >
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                                {/* Section 1: General Event Information */}
                                <FormSection
                                    title="General Event Information"
                                    description="Basic details about your school event"
                                    icon={Building2}
                                    accentColor="primary"
                                >
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                        <Controller
                                            name="school"
                                            control={control}
                                            render={({ field }) => (
                                                <FormSelect
                                                    id="school"
                                                    label="School Name *"
                                                    tooltip="Select your school from the list"
                                                    placeholder={isLoading ? 'Loading schools...' : 'Select School'}
                                                    error={errors.school?.message}
                                                    required
                                                    disabled={isLoading}
                                                    value={field.value}
                                                    onValueChange={handleSchoolChange}
                                                    options={schoolOptions}
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="event"
                                            control={control}
                                            render={({ field }) => (
                                                <FormSelect
                                                    id="event"
                                                    label="Event Name *"
                                                    tooltip="Select the event you want to report"
                                                    placeholder={
                                                        !watchSchool ? 'Select school first' : isEventsLoading ? 'Loading...' : 'Select Event'
                                                    }
                                                    error={errors.event?.message}
                                                    required
                                                    value={field.value}
                                                    onValueChange={handleEventChange}
                                                    options={
                                                        eventOptions.length > 0
                                                            ? eventOptions
                                                            : [{ value: 'no-events', label: 'No events found', disabled: true }]
                                                    }
                                                    disabled={!watchSchool || eventOptions.length === 0 || isEventsLoading}
                                                />
                                            )}
                                        />

                                        <FormField
                                            id="eventDate"
                                            label="Event Date"
                                            type="date"
                                            error={errors.eventDate?.message}
                                            required
                                            register={register('eventDate')}
                                        />
                                        <FormField
                                            id="eventDuration"
                                            label="Event Duration (hours)"
                                            type="number"
                                            min={0}
                                            step={0.5}
                                            error={errors.eventDuration?.message}
                                            required
                                            register={register('eventDuration')}
                                        />
                                        <FormField
                                            id="participantsCount"
                                            label="Participants Count"
                                            type="number"
                                            min={1}
                                            error={errors.participantsCount?.message}
                                            required
                                            register={register('participantsCount')}
                                        />
                                        <FormField
                                            id="contactName"
                                            label="Contact Person Name"
                                            error={errors.contactName?.message}
                                            required
                                            register={register('contactName')}
                                        />
                                        <FormField
                                            id="contactMobile"
                                            label="Contact Person Mobile"
                                            type="tel"
                                            placeholder="10-digit mobile number"
                                            error={errors.contactMobile?.message}
                                            required
                                            register={register('contactMobile')}
                                        />
                                        <FormField
                                            id="contactEmail"
                                            label="Contact Person Email"
                                            type="email"
                                            placeholder="example@school.edu"
                                            error={errors.contactEmail?.message}
                                            required
                                            register={register('contactEmail')}
                                        />
                                    </div>
                                </FormSection>

                                <Separator />

                                {/* Section 2: Energy Consumption */}
                                <FormSection
                                    title="Energy Consumption"
                                    description="Electricity and generator usage during the event"
                                    icon={Zap}
                                    accentColor="energy"
                                >
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <Controller
                                            name="electricityType"
                                            control={control}
                                            render={({ field }) => (
                                                <FormSelect
                                                    id="electricityType"
                                                    label="Electricity Type Used"
                                                    value={field.value}
                                                    onValueChange={field.onChange}
                                                    options={electricityOptions}
                                                />
                                            )}
                                        />
                                        <FormField
                                            id="electricityUnits"
                                            label="Electricity Units Used"
                                            type="number"
                                            min={0}
                                            step={0.1}
                                            error={errors.electricityUnits?.message}
                                            register={register('electricityUnits')}
                                        />
                                        <Controller
                                            name="generatorType"
                                            control={control}
                                            render={({ field }) => (
                                                <FormSelect
                                                    id="generatorType"
                                                    label="Generator Type Used"
                                                    value={field.value}
                                                    onValueChange={field.onChange}
                                                    options={generatorOptions}
                                                />
                                            )}
                                        />
                                        <FormField
                                            id="generatorLiters"
                                            label="Generator Fuel Used (Liters)"
                                            type="number"
                                            min={0}
                                            step={0.1}
                                            error={errors.generatorLiters?.message}
                                            register={register('generatorLiters')}
                                        />
                                    </div>
                                </FormSection>

                                <Separator />

                                {/* Section 3: Event Logistics & Travel */}
                                <FormSection
                                    title="Event Logistics & Travel"
                                    description="Transportation details for participants"
                                    icon={Car}
                                    accentColor="transport"
                                >
                                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                                        <div className="space-y-4">
                                            <h3 className="font-medium text-foreground">Fuel Usage for Transport</h3>
                                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                <FormField
                                                    id="dieselUsage"
                                                    label="Diesel (Liters)"
                                                    type="number"
                                                    min={0}
                                                    step={0.1}
                                                    register={register('dieselUsage')}
                                                />
                                                <FormField
                                                    id="petrolUsage"
                                                    label="Petrol (Liters)"
                                                    type="number"
                                                    min={0}
                                                    step={0.1}
                                                    register={register('petrolUsage')}
                                                />
                                                <FormField
                                                    id="cngUsage"
                                                    label="CNG (Kg)"
                                                    type="number"
                                                    min={0}
                                                    step={0.1}
                                                    register={register('cngUsage')}
                                                    className="sm:col-span-2"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <h3 className="font-medium text-foreground">Participants Transportation Modes</h3>
                                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                {transportFields.map(({ id, label }) => (
                                                    <FormField
                                                        key={id}
                                                        id={id}
                                                        label={label}
                                                        type="number"
                                                        min={0}
                                                        register={register(id as keyof FormData)}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </FormSection>

                                <Separator />

                                {/* Section 4: Waste Management */}
                                <FormSection
                                    title="Waste Management"
                                    description="How waste was handled during the event"
                                    icon={Trash2}
                                    accentColor="waste"
                                >
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                        <Controller
                                            name="wasteSegregation"
                                            control={control}
                                            render={({ field }) => (
                                                <FormSelect
                                                    id="wasteSegregation"
                                                    label="Waste Segregation"
                                                    value={field.value}
                                                    onValueChange={field.onChange}
                                                    options={wasteOptions}
                                                />
                                            )}
                                        />
                                        <Controller
                                            name="wasteComposting"
                                            control={control}
                                            render={({ field }) => (
                                                <FormSelect
                                                    id="wasteComposting"
                                                    label="Waste Composting"
                                                    value={field.value}
                                                    onValueChange={field.onChange}
                                                    options={wasteOptions}
                                                />
                                            )}
                                        />
                                        <FormField
                                            id="landfillWaste"
                                            label="Waste to Landfill (Kg)"
                                            type="number"
                                            min={0}
                                            step={0.1}
                                            error={errors.landfillWaste?.message}
                                            register={register('landfillWaste')}
                                        />
                                    </div>
                                </FormSection>

                                <Separator />

                                {/* Section 5: Other Efforts */}
                                <FormSection
                                    title="Other Efforts"
                                    description="Additional sustainability initiatives"
                                    icon={Sparkles}
                                    accentColor="other"
                                >
                                    <FormTextarea
                                        id="otherEfforts"
                                        label="Additional steps taken to make it a carbon conscious event"
                                        placeholder="Describe any other sustainable practices implemented during your event..."
                                        rows={4}
                                        register={register('otherEfforts')}
                                    />
                                </FormSection>

                                {/* Submit Section */}
                                <div className="border-t border-border pt-4 sm:pt-8">
                                    {errors.root?.captcha && (
                                            <div className="mb-6 flex items-center rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                                                <ShieldAlert className="me-2 size-4 flex-shrink-0" />
                                                <span>{errors.root.captcha.message}</span>
                                            </div>
                                        )}
                                    <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                                        <div className="text-center text-sm text-muted-foreground sm:text-left">
                                            <p>
                                                All fields marked with <span className="text-destructive">*</span> are required
                                            </p>
                                        </div>
                                        <div className="flex flex-col items-center gap-3 sm:flex-row">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => {
                                                    if (isDirty && !confirm('Are you sure you want to reset? Unsaved changes will be lost.')) return;
                                                    reset();
                                                    setSelectedSchool('');
                                                    setSelectedEvent('');
                                                }}
                                                disabled={isSubmitting || !executeRecaptcha}
                                                className="w-full gap-2 sm:w-auto"
                                            >
                                                <RotateCcw className="h-4 w-4" />
                                                Reset Form
                                            </Button>
                                            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full gap-2 px-8 sm:w-auto">
                                                {isSubmitting ? (
                                                    <>
                                                        <Loader2 className="h-4 w-4 animate-spin" />
                                                        Submitting...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send className="h-4 w-4" />
                                                        Submit Post Event Data
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="mt-8 text-center">
                                        <Link
                                            href="/carbon-footprint-tracker"
                                            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 hover:underline"
                                        >
                                            <ArrowLeft className="h-4 w-4" />
                                            Go Back
                                        </Link>
                                    </div>
                                </div>
                            </form>
                        </FormCard>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

PostForm.layout = (page: React.ReactNode) => <AppLayout children={page} />;
