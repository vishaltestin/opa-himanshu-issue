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
import jsPDF from 'jspdf';

// Zod validation schema for Pre-Event Form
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
    newSchoolName: z.string().optional(),
    newEventName: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

// Query keys for React Query
const queryKeys = {
    schools: ['schools', 'pre-event'],
    events: (schoolName: string) => ['events', schoolName, 'pre-event'],
};

// API Fetchers
const fetchSchools = async (): Promise<{ schoolName: string }[]> => {
    const response = await axios.get('/carbon-schools');
    return response.data;
};
const fetchSchoolEvents = async (schoolName: string): Promise<{ eventName: string }[]> => {
    if (!schoolName || schoolName === 'RegisterSchoolNow') return [];

    const response = await axios.get('/carbon-school-events', {
        params: { schoolName },
    });

    return response.data;
};

export default function PreForm() {
    const [selectedSchool, setSelectedSchool] = useState<string>('');
    const [selectedEvent, setSelectedEvent] = useState<string>('');
    const [showNewSchool, setShowNewSchool] = useState<boolean>(false);
    const [showNewEvent, setShowNewEvent] = useState<boolean>(false);
    const [showReport, setShowReport] = useState<boolean>(false);
    const [emissionsData, setEmissionsData] = useState<any>(null);
    const { executeRecaptcha } = useGoogleReCaptcha();

    const {
        register,
        handleSubmit,
        control,
        watch,
        setValue,
        setError,
        clearErrors,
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
            newSchoolName: '',
            newEventName: '',
        },
        mode: 'onChange',
    });

    const watchSchool = watch('school');
    const watchEvent = watch('event');
    const watchElectricityUnits = watch('electricityUnits');
    const watchLandfillWaste = watch('landfillWaste');

    // Fetch schools from Laravel API
    const { data: schoolsData, isLoading: isSchoolsLoading } = useQuery({
        queryKey: queryKeys.schools,
        queryFn: fetchSchools,
        staleTime: 5 * 60 * 1000,
    });

    // Fetch events for the selected school from Laravel API
    const { data: eventsData, isLoading: isEventsLoading } = useQuery({
        queryKey: queryKeys.events(watchSchool),
        queryFn: () => fetchSchoolEvents(watchSchool),
        enabled: !!watchSchool && watchSchool !== 'RegisterSchoolNow',
        staleTime: 5 * 60 * 1000,
    });

    // Map schools for dropdown
    const schoolOptions = useMemo(() => {
        const list = (schoolsData || []).map((s) => s.schoolName);
        return [...list, 'RegisterSchoolNow'].map((school) => ({
            value: school,
            label: school === 'RegisterSchoolNow' ? 'REGISTER A NEW SCHOOL!' : school,
        }));
    }, [schoolsData]);

    // Map events for dropdown
    const eventOptions = useMemo(() => {
        if (!watchSchool || watchSchool === 'RegisterSchoolNow') return [];

        const list = (eventsData || []).map((e) => e.eventName);
        return [...list, 'RegisterEventNow'].map((event) => ({
            value: event,
            label: event === 'RegisterEventNow' ? 'REGISTER A NEW EVENT!' : event,
        }));
    }, [eventsData, watchSchool]);

    // --- MODIFIED: Handle school selection ---
    const handleSchoolChange = useCallback(
        (value: string) => {
            setValue('school', value, { shouldValidate: true });
            setSelectedSchool(value);

            if (value === 'RegisterSchoolNow') {
                // If New School is selected, automatically set Event to 'RegisterEventNow'
                setValue('event', 'RegisterEventNow', { shouldValidate: true });
                setSelectedEvent('RegisterEventNow');
                setShowNewSchool(true);
                setShowNewEvent(true);
            } else {
                // If existing school is selected, clear event and hide the 'new' fields
                setValue('event', '', { shouldValidate: true });
                setSelectedEvent('');
                setShowNewSchool(false);
                setShowNewEvent(false);
            }
        },
        [setValue],
    );

    // --- MODIFIED: Handle event selection ---
    const handleEventChange = useCallback(
        (value: string) => {
            setValue('event', value, { shouldValidate: true });
            setSelectedEvent(value);
            setShowNewEvent(value === 'RegisterEventNow');
        },
        [setValue],
    );

    // Calculate emissions
    const calculateEmissions = useCallback((data: FormData) => {
        const emissionFactors = {
            petrol: 2.27193, // kg CO₂ per liter
            diesel: 2.6444, // kg CO₂ per liter
            cng: 2.692, // kg CO₂ per kg
            electricity: 0.653, // kg CO₂ per kWh
            landfillWaste: 7.455, // kg CO₂e per kg waste
        };

        const petrolTotal = parseFloat(data.petrolUsage || '0') + (data.generatorType === 'petrol' ? parseFloat(data.generatorLiters || '0') : 0);
        const dieselTotal = parseFloat(data.dieselUsage || '0') + (data.generatorType === 'diesel' ? parseFloat(data.generatorLiters || '0') : 0);
        const cngTotal = parseFloat(data.cngUsage || '0') + (data.generatorType === 'cng' ? parseFloat(data.generatorLiters || '0') : 0);

        const emissions = {
            petrol: petrolTotal * emissionFactors.petrol,
            diesel: dieselTotal * emissionFactors.diesel,
            cng: cngTotal * emissionFactors.cng,
            electricity: parseFloat(data.electricityUnits || '0') * emissionFactors.electricity,
            landfillWaste: parseFloat(data.landfillWaste || '0') * emissionFactors.landfillWaste,
        };

        const totalEmissions = Object.values(emissions).reduce((sum, val) => sum + val, 0);

        return {
            petrolTotal,
            dieselTotal,
            cngTotal,
            emissions,
            totalEmissions,
            emissionFactors,
        };
    }, []);

    // Submit form mutation mapped to Laravel API
    const submitFormMutation = useMutation({
        mutationFn: async ({ data, token }: { data: FormData; token: string }) => {
            const schoolName = data.school === 'RegisterSchoolNow' ? data.newSchoolName : data.school;
            const eventName = data.event === 'RegisterEventNow' ? data.newEventName : data.event;

            const payload = {
                schoolName: schoolName,
                eventName: eventName,
                eventStage: 'Pre-event',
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

            const response = await axios.post('/save-preform', payload);
            if (response.data?.error || response.data?.status === 0 || response.data?.success === false) {
                const errorMsg = Array.isArray(response.data.error)
                    ? response.data.error[0]
                    : response.data.message || response.data.error || 'Submission failed';
                throw new Error(errorMsg);
            }
            return response.data;
        },
        onSuccess: (_, variables) => {
            const emissionsResult = calculateEmissions(variables.data);
            setEmissionsData(emissionsResult);
            setShowReport(true);

            toast.success('Data submitted successfully. Generating the report now.', { duration: 5000 });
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

    const handlePrint = useCallback(() => window.print(), []);

    const handleReset = useCallback(() => {
        if (isDirty && !confirm('Are you sure you want to reset? Unsaved changes will be lost.')) return;
        reset();
        setSelectedSchool('');
        setSelectedEvent('');
        setShowNewSchool(false);
        setShowNewEvent(false);
        setShowReport(false);
        setEmissionsData(null);
    }, [isDirty, reset]);

const handleDownloadPDF = useCallback(() => {
    if (!emissionsData) return;

    const formData = {
        schoolName: selectedSchool === 'RegisterSchoolNow' ? watch('newSchoolName') : selectedSchool,
        eventName: selectedEvent === 'RegisterEventNow' ? watch('newEventName') : selectedEvent,
        contactPersonName: watch('contactName'),
        contactPersonMobile: watch('contactMobile'),
        contactPersonEmail: watch('contactEmail'),
        eventDate: watch('eventDate'),
        eventDuration: watch('eventDuration'),
        participantsCount: watch('participantsCount'),
        electricityTypeUsage: watch('electricityType'),
        electricityUnitsUsage: watch('electricityUnits'),
        generatorTypeUsage: watch('generatorType'),
        generatorLitersUsage: watch('generatorLiters'),
        transportDieselUsage: watch('dieselUsage'),
        transportPetrolUsage: watch('petrolUsage'),
        transportCngUsage: watch('cngUsage'),
        participantsUsingPublicTransport: watch('publicTransportUsers'),
        participantsUsingCarpool: watch('carpoolUsers'),
        participantsUsingPrivateVehicle: watch('privateVehicleUsers'),
        participantsUsingCyleWalk: watch('cycleWalkUsers'),
        wasteSegregationPossibility: watch('wasteSegregation'),
        wasteCompostingPossibility: watch('wasteComposting'),
        wasteLandfillKilogram: watch('landfillWaste'),
    };

    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 15;
    const contentW = pageW - margin * 2;
    let y = 20;

    const addLine = (text: string, bold = false, size = 11) => {
        doc.setFontSize(size);
        doc.setFont('helvetica', bold ? 'bold' : 'normal');
        const lines = doc.splitTextToSize(text, contentW);
        lines.forEach((line: string) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, margin, y);
            y += size * 0.45;
        });
        y += 2;
    };

    const addSection = (title: string) => {
        y += 3;
        doc.setFillColor(243, 108, 66); // WWF orange
        doc.rect(margin, y, contentW, 7, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(title, margin + 2, y + 5);
        doc.setTextColor(0, 0, 0);
        y += 11;
    };

    const addBullet = (text: string) => {
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const lines = doc.splitTextToSize(`• ${text}`, contentW - 4);
        lines.forEach((line: string, i: number) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, margin + (i > 0 ? 4 : 0), y);
            y += 5;
        });
    };

    // Header
    doc.setFillColor(52, 73, 94);
    doc.rect(0, 0, pageW, 30, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('WWF India – Carbon Footprint Analysis', margin, 13);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Pre-Event Report', margin, 21);
    doc.text(`Generated: ${new Date().toLocaleDateString('en-IN')}`, pageW - margin, 21, { align: 'right' });
    doc.setTextColor(0, 0, 0);
    y = 38;

    // 1. Introduction
    addSection('1. Introduction');
    addLine(
        'This report presents an analysis of the carbon footprint associated with the event conducted in partnership with schools in Delhi. The data is gathered through pre-event surveys to assess the environmental impact and suggest actionable recommendations.',
        false, 10
    );

    // 2. Event Overview
    addSection('2. Event Overview');
    addBullet(`School Name: ${formData.schoolName}`);
    addBullet(`Event Name: ${formData.eventName}`);
    addBullet(`Date: ${formData.eventDate}`);
    addBullet(`Duration: ${formData.eventDuration} hours`);
    addBullet(`Number of Participants: ${formData.participantsCount}`);
    addBullet(`Contact: ${formData.contactPersonName} (${formData.contactPersonMobile}, ${formData.contactPersonEmail})`);

    // 3. Energy Consumption
    addSection('3. Energy Consumption');
    addBullet(`Electricity Source: ${formData.electricityTypeUsage}`);
    addBullet(`Estimated Electricity: ${formData.electricityUnitsUsage || '0'} kWh`);
    addBullet(`Generator Fuel Type: ${formData.generatorTypeUsage}`);
    addBullet(`Estimated Generator Fuel: ${formData.generatorLitersUsage || '0'} L`);

    // 4. Transportation
    addSection('4. Transportation & Travel Impact');
    addBullet(`Diesel: ${formData.transportDieselUsage || '0'} L`);
    addBullet(`Petrol: ${formData.transportPetrolUsage || '0'} L`);
    addBullet(`CNG: ${formData.transportCngUsage || '0'} kg`);
    addBullet(`Public Transport Users: ${formData.participantsUsingPublicTransport || '0'}`);
    addBullet(`Carpool Users: ${formData.participantsUsingCarpool || '0'}`);
    addBullet(`Private Vehicle Users: ${formData.participantsUsingPrivateVehicle || '0'}`);
    addBullet(`Walking/Cycling Users: ${formData.participantsUsingCyleWalk || '0'}`);

    // 5. Waste Management
    addSection('5. Waste Management');
    addBullet(`Waste Segregation Plan: ${formData.wasteSegregationPossibility}`);
    addBullet(`Composting/Recycling: ${formData.wasteCompostingPossibility}`);
    addBullet(`Estimated Landfill Waste: ${formData.wasteLandfillKilogram || '0'} kg`);

    // 6. Emissions Table
    addSection('6. Carbon Footprint Estimation');
    const tableData = [
        ['Petrol', `${emissionsData.petrolTotal.toFixed(2)} L`, '2.27 kg CO₂/L', `${emissionsData.emissions.petrol.toFixed(2)} kg`],
        ['Diesel', `${emissionsData.dieselTotal.toFixed(2)} L`, '2.64 kg CO₂/L', `${emissionsData.emissions.diesel.toFixed(2)} kg`],
        ['CNG', `${emissionsData.cngTotal.toFixed(2)} kg`, '2.69 kg CO₂/kg', `${emissionsData.emissions.cng.toFixed(2)} kg`],
        ['Electricity', `${watch('electricityUnits') || '0'} kWh`, '0.653 kg CO₂/kWh', `${emissionsData.emissions.electricity.toFixed(2)} kg`],
        ['Landfill Waste', `${watch('landfillWaste') || '0'} kg`, '7.45 kg CO₂e/kg', `${emissionsData.emissions.landfillWaste.toFixed(2)} kg`],
    ];
    const colW = [35, 40, 55, 50];
    const headers = ['Source', 'Usage', 'Emission Factor', 'Total (kg CO₂e)'];

    // Table header row
    doc.setFillColor(220, 220, 220);
    doc.rect(margin, y, contentW, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    let x = margin;
    headers.forEach((h, i) => { doc.text(h, x + 1, y + 5); x += colW[i]; });
    y += 7;

    tableData.forEach((row, ri) => {
        if (y > 270) { doc.addPage(); y = 20; }
        doc.setFillColor(ri % 2 === 0 ? 250 : 240, ri % 2 === 0 ? 250 : 240, ri % 2 === 0 ? 250 : 240);
        doc.rect(margin, y, contentW, 6, 'F');
        doc.setFont('helvetica', 'normal');
        x = margin;
        row.forEach((cell, i) => { doc.text(cell, x + 1, y + 4); x += colW[i]; });
        y += 6;
    });

    // Total row
    doc.setFillColor(243, 108, 66);
    doc.rect(margin, y, contentW, 7, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.text('Total Emissions', margin + 1, y + 5);
    doc.text(`${emissionsData.totalEmissions.toFixed(2)} kg CO₂e`, margin + 130, y + 5);
    doc.setTextColor(0, 0, 0);
    y += 12;

    // 7. Recommendations
    addSection('7. Sustainability Recommendations');
    addLine('Energy Efficiency:', true, 10);
    addBullet('Increase the use of renewable energy sources.');
    addBullet('Optimize event duration to minimize electricity use.');
    addBullet('Avoid unnecessary generator usage.');
    addLine('Sustainable Travel:', true, 10);
    addBullet('Encourage public transport or carpooling.');
    addBullet('Provide incentives for cycling and walking.');
    addLine('Waste Management:', true, 10);
    addBullet('Implement strict waste segregation policy.');
    addBullet('Promote composting and recycling initiatives.');
    addBullet('Reduce single-use plastics.');
    addLine('Offsetting:', true, 10);
    addBullet('Organize tree-planting activities to offset emissions.');

    // 8. Conclusion
    addSection('8. Conclusion');
    addLine(
        'This analysis highlights key areas where sustainable practices can significantly reduce the event\'s environmental impact. By incorporating the recommendations above, schools and organizers can take proactive steps toward a greener future.',
        false, 10
    );

    // Footer on each page
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text('Prepared by WWF India | Carbon Footprint Calculator', margin, 290);
        doc.text(`Page ${i} of ${totalPages}`, pageW - margin, 290, { align: 'right' });
    }

    doc.save('WWF_Carbon_Footprint_Report.pdf');
}, [emissionsData, selectedSchool, selectedEvent, watch]);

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
            { value: 'Yes', label: 'Available' },
            { value: 'No', label: 'Not Available' },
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
                            Pre
                            <span className="text-[var(--wwf-primary)]"> Event </span>
                            Form
                        </h1>
                        <p className="mx-auto text-xl leading-relaxed text-slate-600">Plan Your Event by Estimating Carbon Footprint</p>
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
                        {!showReport ? (
                            <FormCard
                                description="Fill up this form to plan your event by getting an estimate of your event's carbon footprint and recommendations for reducing it."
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
                                            {/* --- MODIFIED AREA: Form field conditional rendering --- */}
                                            <Controller
                                                name="school"
                                                control={control}
                                                render={({ field }) => (
                                                    <FormSelect
                                                        id="school"
                                                        label="School Name *"
                                                        tooltip="Select the school & event name if its already registered, or register them now!"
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

                                            {showNewSchool && (
                                                <FormField
                                                    id="newSchoolName"
                                                    label="New School Name *"
                                                    placeholder="Provide New School Name Here"
                                                    className="lg:col-span-2"
                                                    register={register('newSchoolName')}
                                                />
                                            )}

                                            {/* Hides event dropdown entirely when registering a new school since it's redundant */}
                                            {!showNewSchool && (
                                                <Controller
                                                    name="event"
                                                    control={control}
                                                    render={({ field }) => (
                                                        <FormSelect
                                                            id="event"
                                                            label="Event Name *"
                                                            tooltip="Select the school & event name if its already registered, or register them now!"
                                                            placeholder={
                                                                !selectedSchool
                                                                    ? 'Select school first'
                                                                    : isEventsLoading
                                                                      ? 'Loading...'
                                                                      : 'Select Event'
                                                            }
                                                            error={errors.event?.message}
                                                            required
                                                            value={field.value}
                                                            onValueChange={handleEventChange}
                                                            options={eventOptions}
                                                            disabled={!selectedSchool || eventOptions.length === 0 || isEventsLoading}
                                                        />
                                                    )}
                                                />
                                            )}

                                            {showNewEvent && (
                                                <FormField
                                                    id="newEventName"
                                                    label="New Event Name *"
                                                    placeholder="Provide New Event Name Here"
                                                    // Spans 3 cols if the school dropdown + school name field took the first row
                                                    className={showNewSchool ? 'lg:col-span-3' : 'lg:col-span-2'}
                                                    register={register('newEventName')}
                                                />
                                            )}
                                            {/* --- END OF MODIFIED AREA --- */}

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
                                                        label="Electricity Type Available"
                                                        value={field.value}
                                                        onValueChange={field.onChange}
                                                        options={electricityOptions}
                                                    />
                                                )}
                                            />
                                            <FormField
                                                id="electricityUnits"
                                                label="Electricity Usage Estimation (Units)"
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
                                                        label="Generator Type Available"
                                                        value={field.value}
                                                        onValueChange={field.onChange}
                                                        options={generatorOptions}
                                                    />
                                                )}
                                            />
                                            <FormField
                                                id="generatorLiters"
                                                label="Generator Fuel Usage Estimation (Litres)"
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
                                                <h3 className="font-medium text-foreground">Fuel Usage for Transport Estimation</h3>
                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                    <FormField
                                                        id="dieselUsage"
                                                        label="Diesel (Litres)"
                                                        type="number"
                                                        min={0}
                                                        step={0.1}
                                                        register={register('dieselUsage')}
                                                    />
                                                    <FormField
                                                        id="petrolUsage"
                                                        label="Petrol (Litres)"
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
                                                <h3 className="font-medium text-foreground">Expected Participants Transportation Modes</h3>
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
                                        description="How waste will be handled during the event"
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
                                                        label="Waste Segregation Implementation"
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
                                                        label="Waste Composting Implementation"
                                                        value={field.value}
                                                        onValueChange={field.onChange}
                                                        options={wasteOptions}
                                                    />
                                                )}
                                            />
                                            <FormField
                                                id="landfillWaste"
                                                label="Waste Estimated To Be Sent to Landfill (Kg)"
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
                                        description="Additional sustainability initiatives planned"
                                        icon={Sparkles}
                                        accentColor="other"
                                    >
                                        <FormTextarea
                                            id="otherEfforts"
                                            label="Any other steps you are planning to take to make it a carbon conscious event"
                                            placeholder="Describe any other sustainable practices you plan to implement during your event..."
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
                                                    onClick={handleReset}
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
                                                            Submit and Create Report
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
                        ) : (
                            /* Carbon Footprint Report Section */
                            <FormCard
                                title="Carbon Footprint Report"
                                description="Thank you for submitting your event's estimated data! Here is the summary of carbon footprint of your event based on the inputs provided."
                            >
                                <div className="space-y-8">
                                    <div>
                                        <h2 className="mb-4 text-xl font-semibold">📊 Emissions Summary</h2>
                                        <div className="overflow-x-auto">
                                            <table className="w-full border-collapse border border-border">
                                                <thead>
                                                    <tr className="bg-muted">
                                                        <th className="border border-border p-3 text-left">Fuel/Source</th>
                                                        <th className="border border-border p-3 text-left">Usage</th>
                                                        <th className="border border-border p-3 text-left">Emission Factor</th>
                                                        <th className="border border-border p-3 text-left">Total Emission (kg CO₂e)</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td className="border border-border p-3">Petrol</td>
                                                        <td className="border border-border p-3">{emissionsData?.petrolTotal.toFixed(2)} L</td>
                                                        <td className="border border-border p-3">2.27 kg CO₂/liter</td>
                                                        <td className="border border-border p-3">
                                                            {emissionsData?.emissions.petrol.toFixed(2)} kg CO₂
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="border border-border p-3">Diesel</td>
                                                        <td className="border border-border p-3">{emissionsData?.dieselTotal.toFixed(2)} L</td>
                                                        <td className="border border-border p-3">2.64 kg CO₂/liter</td>
                                                        <td className="border border-border p-3">
                                                            {emissionsData?.emissions.diesel.toFixed(2)} kg CO₂
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="border border-border p-3">CNG</td>
                                                        <td className="border border-border p-3">{emissionsData?.cngTotal.toFixed(2)} kg</td>
                                                        <td className="border border-border p-3">2.69 kg CO₂/kg</td>
                                                        <td className="border border-border p-3">{emissionsData?.emissions.cng.toFixed(2)} kg CO₂</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="border border-border p-3">Electricity</td>
                                                        <td className="border border-border p-3">{watchElectricityUnits || '0'} kWh</td>
                                                        <td className="border border-border p-3">0.653 kg CO₂/kWh</td>
                                                        <td className="border border-border p-3">
                                                            {emissionsData?.emissions.electricity.toFixed(2)} kg CO₂
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="border border-border p-3">Landfill Waste</td>
                                                        <td className="border border-border p-3">{watchLandfillWaste || '0'} kg</td>
                                                        <td className="border border-border p-3">7.45 kg CO₂e/kg</td>
                                                        <td className="border border-border p-3">
                                                            {emissionsData?.emissions.landfillWaste.toFixed(2)} kg CO₂
                                                        </td>
                                                    </tr>
                                                    <tr className="bg-muted/50 font-semibold">
                                                        <td className="border border-border p-3" colSpan={3}>
                                                            Total Emissions
                                                        </td>
                                                        <td className="border border-border p-3 text-destructive">
                                                            {emissionsData?.totalEmissions.toFixed(2)} kg CO₂e
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <h2 className="text-xl font-semibold">🌱 Strategies to Reduce Carbon Footprint</h2>

                                        <section>
                                            <h3 className="mb-3 text-lg font-medium">1. Energy Efficiency Measures</h3>
                                            <ul className="list-disc space-y-2 pl-5">
                                                <li>Increase the use of renewable energy sources.</li>
                                                <li>Optimize event duration to minimize electricity use.</li>
                                                <li>Avoid unnecessary generator usage.</li>
                                            </ul>
                                        </section>

                                        <section>
                                            <h3 className="mb-3 text-lg font-medium">2. Sustainable Travel Practices</h3>
                                            <ul className="list-disc space-y-2 pl-5">
                                                <li>Encourage participants to use public transport or carpool.</li>
                                                <li>Provide incentives for cycling and walking.</li>
                                                <li>Promote electric vehicle use for school transport.</li>
                                            </ul>
                                        </section>

                                        <section>
                                            <h3 className="mb-3 text-lg font-medium">3. Enhanced Waste Management</h3>
                                            <ul className="list-disc space-y-2 pl-5">
                                                <li>Implement a strict waste segregation policy.</li>
                                                <li>Promote composting and recycling initiatives.</li>
                                                <li>Reduce single-use plastics and encourage reusable materials.</li>
                                            </ul>
                                        </section>

                                        <section>
                                            <h3 className="mb-3 text-lg font-medium">4. Offsetting Carbon Footprint</h3>
                                            <ul className="list-disc space-y-2 pl-5">
                                                <li>Organize tree-planting activities to offset emissions.</li>
                                                <li>Encourage schools to adopt carbon-neutral practices.</li>
                                            </ul>
                                        </section>
                                    </div>

                                    <div className="border-t border-border pt-4 sm:pt-6">
                                        <div className="flex items-center justify-between flex-col gap-4 sm:flex-row">
                                            <div>
                                                <p className="text-sm text-muted-foreground">
                                                    <strong>Prepared by:</strong> WWF-India
                                                </p>
                                                <p className="text-sm text-muted-foreground">📅 Generated on: {new Date().toLocaleDateString()}</p>
                                            </div>
                                            <div className="flex gap-3 sm:flex-row flex-col">
                                                <Button onClick={handleDownloadPDF} className="gap-2">
                                                    <Download className="h-4 w-4" />
                                                    Download Full Report
                                                </Button>
                                                <Button variant="outline" onClick={() => setShowReport(false)}>
                                                    Back to Form
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </FormCard>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

PreForm.layout = (page: React.ReactNode) => <AppLayout children={page} />;
