import { useQuery } from '@tanstack/react-query'
import axios from '@/lib/api'
import AppLayout from '@/layout/AppLayout'
import { CourseVideoPage } from '@/components/CourseVideo'
import { CourseHandoutPage } from '@/components/CoursePdf'
import { usePage } from '@inertiajs/react'
import { useAuthStore } from '@/store/authStore'
import { BookLoader } from '@/components/loaders/BookLoader'
import { Button } from '@/components/ui/button'
import { ArrowLeft, FileWarning } from 'lucide-react'
import Footer from '@/components/Footer'
import { JumpingBarsLoader } from '@/components/loaders/JumpingBarsLoader'

// type Props = {
//     topicAlias: string
// }

export default function CourseTopicPage() {
    const { topicAlias } = usePage().props

    const {
        data,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['topic-details', topicAlias],
        queryFn: async () => {
            const res = await axios.post('/get-topic-details', {
                alias: topicAlias,
            })
            return res.data
        },
        enabled: !!topicAlias,
    })

    if (isLoading) {
        return (
            <JumpingBarsLoader />
        )
    }

    if (isError || !data?.Data) {
        return <div className="p-10 text-center">Topic not found</div>
    }

    const topic = data.Data

    // console.log("topic", topic)

    // 🔀 Decide which page to render
    if (topic.video) {
        return (
            <CourseVideoPage
                topic={topic}
            />
        )
    }

    if (topic.file) {
        return (
            <CourseHandoutPage
                topic={topic}
            />
        )
    }

    return (
        <>
            <TopicErrorState
                title={topic?.title}
                courseTitle={topic?.course_title}
                description="This topic contains a file format that is not yet supported in the web player."
            />
            <Footer />
        </>
    )
}

function TopicErrorState({ title, description, courseTitle }: { title: string, description: string, courseTitle: string }) {
    return (
        <div className="min-h-screen bg-white">
            {/* Replicated Banner Design */}
            <div className="bg-gradient-to-r from-[#eaf1f1] to-[#EFF2F9]">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex h-[140px] flex-col justify-center">
                        <div className="space-y-1">
                            <p className="font-medium text-lg text-[var(--wwf-primary)] tracking-tight">
                                courseTitle
                            </p>
                            <h2 className="text-4xl font-wwf">
                                {title}
                            </h2>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <main className="mx-auto max-w-5xl p-6 pt-20 pb-28 text-center">
                <div className="flex flex-col items-center justify-center space-y-6">
                    <div className="bg-slate-50 p-10 rounded-full">
                        <FileWarning className="size-20 text-slate-300" />
                    </div>

                    <div className="max-w-md space-y-2">
                        <h3 className="text-2xl font-bold text-slate-800 tracking-tight">Something's missing</h3>
                        <p className="text-muted-foreground text-lg">
                            {description}
                        </p>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <Button variant="grn" size="lg2" onClick={() => window.history.back()}>
                            <ArrowLeft className="size-4" />
                            Go Back
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    )
}


CourseTopicPage.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
)
