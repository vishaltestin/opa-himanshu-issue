import Footer from '@/components/Footer';
import { HtmlContent } from '@/components/HtmlContent';
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layout/AppLayout';
import axios from '@/lib/api';
import { SCORE_POINTS } from '@/lib/score';
import { useAuthStore } from '@/store/authStore';
import { Link, usePage } from '@inertiajs/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { Loader2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

export default function CertificatePage() {
    const { alias } = usePage().props;
    const { user, role } = useAuthStore();
    const userId = user?.id;
    const [isDownloading, setIsDownloading] = useState(false);
    // const [customName, setCustomName] = useState('');
    const queryClient = useQueryClient();

    const [showNameDialog, setShowNameDialog] = useState(false);
    const [dialogName, setDialogName] = useState('');

    const nameRef = useRef('');
    const MAX_LENGTH = 32;

    const scoreMutation = useMutation({
        mutationFn: async () => {
            return axios.post('/score', {
                user_id: user?.id,
                score_type: `${alias}-certificate`,
                score: SCORE_POINTS.certificateEarned,
            });
        },
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: ['total-score', user?.id],
            });
        },
    });

    // -------------------------
    // 4. FETCH CERTIFICATE
    // -------------------------

    const query = useQuery({
        queryKey: ['certificate-by-course', alias, userId],
        queryFn: async () => {
            const res = await axios.post('/certificates-by-course', {
                user_id: userId,
                alias: alias,
            });
            return res.data;
        },
        enabled: !!userId && !!alias,
    });

    const { data, isLoading, isError } = query;

    // -------------------------
    // 5. PREPARE CERTIFICATE DATA (SAFE)
    // -------------------------
    const certificate = data?.Data?.[0];
    const enrollDate = data?.Enrolls?.[0].created_at;

    console.log('certificate', certificate);

    // -------------------------
    // 6. ALWAYS CALL useMemo (NO CONDITIONS)
    // -------------------------
    const finalHtml = useMemo(() => {
        if (!certificate?.html || !user) return '';

        const parser = new DOMParser();
        const doc = parser.parseFromString(certificate.html, 'text/html');

        // STUDENT NAME
        // const nameEl = doc.getElementById('certificate-student-name');
        // if (nameEl) {
        //     nameEl.textContent = customName.trim() ? customName : '[ Type your name below ]';
        // }

        // COURSE NAME
        // const courseEl = doc.getElementById("certificate-course-title");
        // if (courseEl) {
        //     courseEl.textContent = certificate.title;
        // }

        // DATE
        // const dateEl = doc.getElementById("certificate-date");
        // if (dateEl) {
        //     const date = new Date();
        //     dateEl.textContent = date.toLocaleDateString("en-IN", {
        //         day: "2-digit",
        //         month: "long",
        //         year: "numeric",
        //     }).toUpperCase();
        // }

        const dateEl = doc.getElementById('certificate-date');
        if (dateEl) {
            // const date = enrollParseDate;
            dateEl.textContent = format(new Date(enrollDate), 'dd MMM yyyy');
        }

        return doc.body.innerHTML;
    }, [certificate?.html, certificate?.title, user, enrollDate]);

    useEffect(() => {
        const nameEl = document.getElementById('certificate-student-name');
        if (!nameEl) return;

        const MAX_LENGTH = 32; // Set your max length here

        // Make it editable and add visual cues
        nameEl.setAttribute('contenteditable', 'true');
        nameEl.setAttribute('spellcheck', 'false');
        nameEl.style.cursor = 'text';
        nameEl.style.outline = 'none';
        nameEl.style.borderBottom = '2px dashed transparent';
        nameEl.style.transition = 'all 0.2s ease-in-out';
        nameEl.style.minWidth = '200px';
        nameEl.style.display = 'inline-block';
        nameEl.style.padding = '0 10px';

        const placeholderText = 'Click here to type your name';

        // Set initial state
        if (!nameRef.current || nameRef.current === placeholderText) {
            nameEl.textContent = placeholderText;
            nameEl.style.color = '#9ca3af';
            nameEl.style.borderBottom = '2px dashed #88b540';
        } else {
            nameEl.textContent = nameRef.current;
        }

        // --- EVENT HANDLERS ---

        const handleInput = (e: Event) => {
            const target = e.target as HTMLElement;
            nameRef.current = target.textContent || '';
        };

        // NEW: Prevent typing if over MAX_LENGTH
        const handleKeyDown = (e: KeyboardEvent) => {
            // Always allow control keys like Backspace, Delete, Arrows, and Copy/Paste shortcuts
            const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
            if (allowedKeys.includes(e.key) || e.ctrlKey || e.metaKey) return;

            const target = e.target as HTMLElement;
            // If the text is at or over the limit, stop the keypress
            if (target.textContent && target.textContent.length >= MAX_LENGTH) {
                e.preventDefault();
            }
        };

        // NEW: Intercept pasting to prevent pasting a 100-character string
        const handlePaste = (e: ClipboardEvent) => {
            e.preventDefault();
            const pasteText = e.clipboardData?.getData('text') || '';
            const target = e.target as HTMLElement;
            const currentLength = target.textContent?.length || 0;

            // Calculate how much space is left and only insert what fits
            const spaceLeft = MAX_LENGTH - currentLength;
            if (spaceLeft > 0) {
                const textToInsert = pasteText.substring(0, spaceLeft);
                document.execCommand('insertText', false, textToInsert);
            }
        };

        const handleFocus = (e: Event) => {
            const target = e.target as HTMLElement;
            if (target.textContent?.trim() === placeholderText) {
                target.textContent = '';
                target.style.color = 'inherit';
            }
            target.style.borderBottom = '2px dashed #88b540';
        };

        const handleBlur = (e: Event) => {
            const target = e.target as HTMLElement;
            if (!target.textContent?.trim()) {
                target.textContent = placeholderText;
                target.style.color = '#9ca3af';
                target.style.borderBottom = '2px dashed #88b540';
                nameRef.current = '';
            } else {
                target.style.borderBottom = '2px dashed transparent';
            }
        };

        // --- ATTACH LISTENERS ---
        nameEl.addEventListener('input', handleInput);
        nameEl.addEventListener('keydown', handleKeyDown);
        nameEl.addEventListener('paste', handlePaste);
        nameEl.addEventListener('focus', handleFocus);
        nameEl.addEventListener('blur', handleBlur);

        // --- CLEANUP ---
        return () => {
            nameEl.removeEventListener('input', handleInput);
            nameEl.removeEventListener('keydown', handleKeyDown);
            nameEl.removeEventListener('paste', handlePaste);
            nameEl.removeEventListener('focus', handleFocus);
            nameEl.removeEventListener('blur', handleBlur);
        };
    }, [finalHtml]);

    const downloadCertificatePdf = async (courseId: number, overrideName?: string) => {
        const finalName = nameRef.current.trim();

        if (!finalName || finalName === 'Click here to type your name') {
            // TRIGGER THE DIALOG INSTEAD OF THE ALERT
            setDialogName('');
            setShowNameDialog(true);
            return;
        }
        if (isDownloading) return;

        try {
            setIsDownloading(true);

            const response = await axios.get(`/certificate/${courseId}/pdf?name=${encodeURIComponent(finalName)}`, {
                responseType: 'blob',
            });

            const blob = new Blob([response.data], {
                type: 'application/pdf',
            });

            const url = window.URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = `${finalName}-${alias}-certificate.pdf`;
            document.body.appendChild(a);
            a.click();
            a.remove();

            window.URL.revokeObjectURL(url);

            scoreMutation.mutate();
        } catch (error) {
            console.error('Certificate download failed', error);
        } finally {
            setIsDownloading(false);
        }
    };

    const handleDialogDownload = () => {
        const trimmedName = dialogName.trim();
        if (!trimmedName) return;

        nameRef.current = trimmedName;

        const nameEl = document.getElementById('certificate-student-name');
        if (nameEl) {
            nameEl.textContent = trimmedName;
            nameEl.style.color = 'inherit';
            nameEl.style.borderBottom = '2px dashed transparent';
        }

        setShowNameDialog(false);
        downloadCertificatePdf(certificate.course_id, trimmedName);
    };

    // -------------------------
    // 7. CONDITIONAL RENDERING (AFTER HOOKS)
    // -------------------------
    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <p className="text-lg font-semibold">Loading certificate…</p>
            </div>
        );
    }

    if (isError || !certificate?.html) {
        return (
            <div className="flex h-screen items-center justify-center">
                <p className="text-center text-lg font-semibold text-red-600">Certificate not available for this course.</p>
            </div>
        );
    }

    // -------------------------
    // 8. RENDER CERTIFICATE
    // -------------------------
    return (
        <>
            <div className="min-h-screen bg-gray-100 py-10">
                <AlertDialog open={showNameDialog} onOpenChange={setShowNameDialog}>
                    <AlertDialogContent className="sm:max-w-md">
                        <AlertDialogHeader>
                            <AlertDialogTitle className="text-xl font-semibold text-gray-900">
                                Name to Appear on the Certificate
                            </AlertDialogTitle>
                            <AlertDialogDescription className="text-gray-600">
                                You forgot to type your name! Enter it below so we can put it on your certificate.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <div className="my-4">
                            <input
                                type="text"
                                value={dialogName}
                                maxLength={MAX_LENGTH}
                                onChange={(e) => setDialogName(e.target.value)}
                                placeholder="Type your name here..."
                                autoFocus
                                className="w-full rounded-lg border-2 border-gray-300 px-4 py-3 text-lg shadow-sm focus:border-primary focus:ring-none focus:outline-none"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleDialogDownload();
                                }}
                            />
                            <span className="text-xs mt-3 block text-green-600">
                                Don't worry! We don't save this name. It's only used right now to create your printable certificate.
                            </span>
                        </div>

                        <AlertDialogFooter>
                            <Button variant="outline" className="flex-1 rounded-full border-gray-300" onClick={() => setShowNameDialog(false)}>
                                Cancel
                            </Button>
                            <Button
                                variant="grn"
                                className="flex-1 rounded-full bg-orange-600 hover:bg-orange-700 pb-2.5"
                                onClick={handleDialogDownload}
                                disabled={!dialogName.trim()}
                            >
                                Download Now
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
                <div className="mx-auto max-w-4xl bg-white p-6 shadow-lg">
                    {/* <div dangerouslySetInnerHTML={{ __html:  }} /> */}
                    <div id="certificate-print-area" className="certificate-responsive-container">
                        <HtmlContent html={finalHtml} />
                    </div>

                    {/* <div className="flex w-full max-w-sm flex-col items-center">
                        <label htmlFor="certName" className="mb-2 text-lg font-bold text-gray-700">
                            Who is this certificate for?
                        </label>
                        <input
                            id="certName"
                            type="text"
                            value={customName}
                            maxLength={32}
                            onChange={(e) => setCustomName(e.target.value)}
                            placeholder="Type your name here..."
                            className="w-full rounded-lg border-2 border-gray-300 px-4 py-3 text-center text-xl shadow-sm focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none"
                            autoComplete="off"
                        />
                    </div> */}
                    <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                        <Button
                            variant="grnOutline"
                            size="lg2"
                            disabled={isDownloading}
                            onClick={() => downloadCertificatePdf(certificate.course_id)}
                        >
                            {isDownloading ? 'Downloading Certificate...' : 'Download Certificate'}
                            {isDownloading && <Loader2 className="mt-1 mr-2 h-4 w-4 animate-spin" />}
                        </Button>

                        <Button variant="outline" className="h-12 rounded-md px-6 py-0 pb-[3px] font-wwf text-xl" asChild>
                            <Link href={`/${role}-dashboard`}>Back to Dashboard</Link>
                        </Button>
                    </div>
                    <p className="text-sm text-black ring-1 ring-primary/50 p-2 bg-primary/10 mt-8 rounded-sm">
                       <span className="font-semibold">Note:</span> For your privacy, we do not save this name on our servers. It is only used to generate the PDF certificate that you download.
                    </p>
                </div>
            </div>
            <Footer />
        </>
    );
}

CertificatePage.layout = (page: React.ReactNode) => <AppLayout children={page} />;
