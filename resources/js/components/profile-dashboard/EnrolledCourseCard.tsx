import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from '@inertiajs/react';
import { format } from 'date-fns';
import { ArrowDownToLine, BookMarked, Calendar, CheckCircle, Ellipsis } from 'lucide-react';

const EnrolledCourseCard = ({ course, certificate, VITE_APP_URL, router }) => {
    // YOUR EXACT LOGIC
    const completedLessons = course.lessons?.filter((l) => l.progress_percentage === 100).length;
    const progress =
        course.lessons?.length > 0 ? Math.round(course.lessons.reduce((acc, l) => acc + (l.progress_percentage || 0), 0) / course.lessons.length) : 0;

    const isFinished = course.lessons?.length > 0 && course.lessons.every((l) => l.progress_percentage === 100);

    const totalCourseQuestions = course.lessons?.reduce((acc, l) => acc + (l.quiz?.total_question || 0), 0);
    // Assuming total_points roughly equates to correct answers if 1 point = 1 question.
    // If not, you may need the API to send 'correct_answers' in the lesson.quiz object.
    const totalCoursePoints = course.lessons?.reduce((acc, l) => acc + (l.quiz?.total_points || 0), 0);

    const overallPercentage = totalCourseQuestions > 0 ? Math.round((totalCoursePoints / totalCourseQuestions) * 100) : 0;

    const hasLowQuizScore = course.lessons?.some(
        (lesson) =>
            lesson.quiz &&
            lesson.quiz.total_question > 0 &&
            typeof lesson.quiz.percentage === 'number' && // Prevents null < 50 bug
            lesson.quiz.percentage < 50,
    );

    // console.log("low", hasLowQuizScore, course)
    // const hasLowQuizScore = course.lessons?.some(
    //     (lesson) => lesson.quiz && lesson.quiz.total_question > 0 && lesson.quiz.percentage < 50,
    // );
    const hasCertificate = certificate?.Data?.some((cert) => Number(cert.course_id) === Number(course.menu_id));
    // const isFinished = progress === 100;

    return (
        <div className="mb-6 w-full">
            <div className="flex flex-col gap-3 overflow-hidden rounded-2xl border border-border bg-white p-3 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl md:flex-row">
                {/* Image */}
                <div className="relative h-48 w-full flex-shrink-0 md:h-40 md:w-56 ring ring-border rounded-lg overflow-hidden">
                    <img className="h-full w-full rounded-lg object-fill" src={course.imgdata ? course.imgdata : '/images/placeholder-2.png'} alt="" />
                </div>

                <div className="flex flex-1 flex-col md:flex-row md:gap-4">
                    <div className="flex flex-1 flex-col p-2 md:p-4">
                        <h3 className="mb-1 text-xl leading-tight font-semibold text-gray-800 md:text-[1.4rem]">{course.title}</h3>
                        <div className="mb-1 flex items-center gap-2 text-sm text-gray-500">
                            <Calendar className="size-4" />
                            <span>{format(new Date(course.enroll_date), 'dd MMM yyyy')}</span>
                        </div>
                        <div className="mb-2 flex flex-col">
                            <div className="flex items-center gap-2 text-sm text-accent-foreground">
                                <BookMarked className="size-4" />
                                <span>
                                    <span className="font-semibold">{completedLessons}</span> / {course.total_lessons} Modules Completed
                                </span>
                            </div>
                        </div>
                        <div className="mt-2 mb-4 flex items-center gap-3">
                            <Progress value={progress} className="h-2.5 flex-1" />
                            <div className="flex-shrink-0 text-[12px] font-medium text-gray-600">
                                <span className="font-semibold text-gray-800">{progress}%</span> In Progress
                            </div>
                        </div>
                    </div>

                    <div className="flex w-full items-center justify-between gap-3 md:w-auto">
                        {/* Certificate / Resume Buttons Logic */}
                        {(() => {
                            // STATE 1: Course passed, certificate available (Will skip if disabled)
                            if (hasCertificate) {
                                return (
                                    <Button
                                        variant="grnOutline"
                                        size="lg2"
                                        className="w-auto cursor-pointer"
                                        onClick={() => router.visit(`/certificate/${course.alias}`)}
                                    >
                                        <ArrowDownToLine className="mt-1" /> Download Certificate
                                    </Button>
                                );
                            }

                            // STATE 2: Course 100% finished AND scores are good
                            if (isFinished && !hasLowQuizScore) {
                                return (
                                    <Button variant="grnOutline" size="lg2" className="w-auto cursor-default opacity-80" disabled>
                                        <CheckCircle className="mt-1 mr-1 size-4" /> Completed
                                    </Button>
                                );
                            }

                            // STATE 3: Course has a strictly calculated low score (needs to be retaken)
                            if (hasLowQuizScore) {
                                return (
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div>
                                                <Button variant="grnOutline" size="lg2" className="w-auto cursor-pointer pb-[5px]" asChild>
                                                    <Link href={`${course.parented_menu.alias}/${course.alias}`}>Resume</Link>
                                                </Button>
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent className="bg-gray-800 text-center text-sm text-white shadow-xl [&_svg]:bg-gray-800 [&_svg]:fill-gray-800">
                                            <p>
                                                Complete all quizzes with at least <br />
                                                <strong>50%</strong> score to download certificate
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                );
                            }

                            // STATE 4: Course is currently in progress
                            return (
                                <Button variant="grnOutline" size="lg2" className="w-auto cursor-pointer" asChild>
                                    <Link href={`${course.parented_menu.alias}/${course.alias}`}>Resume</Link>
                                </Button>
                            );
                        })()}

                        <div className="flex justify-center md:w-full">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="link" size="sm" className="border-0">
                                        <Ellipsis className="size-5" />
                                    </Button>
                                </DialogTrigger>

                                <DialogContent className="flex h-5/6 w-full flex-col gap-4 p-4 sm:max-w-[1000px] md:p-6">
                                    <DialogHeader>
                                        <DialogTitle>{course.title}</DialogTitle>
                                    </DialogHeader>

                                    <div className="no-scrollbar h-full overflow-y-scroll">
                                        {/* QUIZ TABLE */}
                                        <div className="mt-4">
                                            <h3 className="mb-4 font-wwf text-2xl md:text-3xl">My Quiz Attempts</h3>
                                            <Table className="w-full">
                                                <TableHeader>
                                                    <TableRow className="rounded-lg bg-[#f7f8fa]">
                                                        <TableHead className="w-[400px]">Quiz Info</TableHead>
                                                        <TableHead className="text-center">Questions</TableHead>
                                                        <TableHead className="text-center">Points</TableHead>
                                                        <TableHead className="text-center">Result</TableHead>
                                                        <TableHead className="text-center">Details</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {course.lessons?.map((lesson) =>
                                                        lesson.quiz?.total_question > 0 ? (
                                                            <TableRow key={lesson.lesson_id}>
                                                                <TableCell className="py-6">
                                                                    <p className="text-lg text-slate-800">{lesson.title}</p>
                                                                </TableCell>
                                                                <TableCell className="text-center">{lesson.quiz.total_question}</TableCell>
                                                                <TableCell className="text-center">{lesson.quiz.total_points}</TableCell>
                                                                <TableCell className="text-center">
                                                                    <span className="rounded-full bg-[var(--wwf-secondry)]/10 px-3 py-1 text-sm font-semibold text-[var(--wwf-secondry)]">
                                                                        {lesson.quiz.percentage}%
                                                                    </span>
                                                                </TableCell>
                                                                <TableCell className="text-center">
                                                                    <Button variant="outline" asChild>
                                                                        <Link href={`/quiz/${lesson.alias}`}>Details</Link>
                                                                    </Button>
                                                                </TableCell>
                                                            </TableRow>
                                                        ) : null,
                                                    )}
                                                </TableBody>
                                            </Table>
                                        </div>

                                        {/* ASSIGNMENT TABLE (Fixed and restored) */}
                                        <div className="mt-8">
                                            <h3 className="mb-4 font-wwf text-2xl md:text-3xl">My Assignment</h3>
                                            <Table className="w-full">
                                                <TableHeader>
                                                    <TableRow className="rounded-lg bg-[#f7f8fa]">
                                                        <TableHead>Assignments</TableHead>
                                                        <TableHead className="text-center">Status</TableHead>
                                                        <TableHead className="text-center">Upload Date</TableHead>
                                                        <TableHead className="text-center">Re-Upload</TableHead>
                                                        <TableHead className="text-right">Assignment</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {course.lessons?.flatMap((lesson) =>
                                                        lesson.topics
                                                            ?.filter((t) => t.assignment_submitted)
                                                            .map((topic) => (
                                                                <TableRow key={topic.id}>
                                                                    <TableCell className="py-6">
                                                                        <span className="text-sm text-foreground md:text-[15px]">{course.title}</span>
                                                                        <p className="mb-1 text-base font-semibold text-accent-foreground sm:text-lg md:text-xl">
                                                                            {topic.title}
                                                                        </p>
                                                                    </TableCell>
                                                                    <TableCell className="text-center">
                                                                        {topic.assignment?.status === 1 ? (
                                                                            <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-medium text-green-500">
                                                                                Approved
                                                                            </span>
                                                                        ) : (
                                                                            <span className="rounded-full bg-yellow-100 px-4 py-1 text-sm font-medium text-yellow-500">
                                                                                Pending
                                                                            </span>
                                                                        )}
                                                                    </TableCell>
                                                                    <TableCell className="text-center">
                                                                        {topic.assignment?.created_at
                                                                            ? format(new Date(topic.assignment.created_at), 'dd MMM yyyy')
                                                                            : 'N/A'}
                                                                    </TableCell>
                                                                    <TableCell className="text-center">
                                                                        <Button variant="outline" asChild>
                                                                            <Link href={`/topic/${topic.alias}`}>Upload</Link>
                                                                        </Button>
                                                                    </TableCell>
                                                                    <TableCell className="text-right">
                                                                        <Button variant="outline" asChild>
                                                                            <a href={topic.assignment?.assignment_file} target="_blank">
                                                                                View
                                                                            </a>
                                                                        </Button>
                                                                    </TableCell>
                                                                </TableRow>
                                                            )),
                                                    )}
                                                </TableBody>
                                            </Table>
                                        </div>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EnrolledCourseCard;
