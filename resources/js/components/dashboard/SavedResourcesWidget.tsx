import { Link } from "@inertiajs/react";
import { Skeleton } from "../ui/skeleton";
import { useAuthStore } from "@/store/authStore";
import { useQuery } from "@tanstack/react-query";
import axios from "@/lib/api";
import { Button } from "../ui/button";
import { SaveAll } from "lucide-react";

const getYoutubeVideoId = (url: string) => {
    if (!url) return null;

    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;

    const match = url.match(regExp);

    return match && match[2].length === 11 ? match[2] : null;
};

const getYoutubeThumbnailSmall = (url: string) => {
    const videoId = getYoutubeVideoId(url);

    if (videoId) {
        return `https://img.youtube.com/vi/${videoId}/default.jpg`;
    }

    return '/dummy-thumbnail.jpg';
};

export default function SavedResourcesWidget() {
    const { user } = useAuthStore();
    const authUserId = user?.id;
    const { data: savedResources, isLoading } = useQuery({
        queryKey: ["saved-resources", authUserId],
        enabled: !!authUserId,
        queryFn: async () => {
            const res = await axios.post("/get-my-saved-resource", {
                user_id: authUserId,
            });
            return res.data;
        },
    });

    const bookmarkedList = savedResources?.Data ?? [];
    const FilteredData = bookmarkedList.slice(0, 3);

    if (isLoading) return <Skeleton />;


    return (
        <div className="bg-emerald-50 rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="mb-2">
                <div className="flex items-center gap-2 mb-2">
                    <SaveAll className="text-[var(--wwf-primary)]" size={18} />
                    <h3 className="font-bold text-lg text-stone-900">Saved Resources</h3>
                </div>
                <p className="mb-4">
                    {FilteredData.length > 0 ? "Check out your saved resources" : "No resources have been saved or bookmarked."}
                </p>
            </div>

            <ul className="space-y-3">
                {FilteredData.map((item: any, index: number) => (
                    <li key={item.id} className="flex items-center p-2 rounded-lg relative bg-white transition-all overflow-hidden duration-200 hover:shadow-md cursor-pointer group">
                        <div className="size-18 md:size-22 rounded-lg bg-rose-50 text-rose-500 flex items-center overflow-hidden justify-center mr-3 group-hover:bg-rose-100 transition-colors">
                            <Link href={`${item.first_alias}/${item.second_alias}/${item.third_alias}`} className="w-full h-full">
                                {item.video && item.second_alias === 'videos' ? (
                                    <img className="h-full w-full object-cover" loading="lazy" src={getYoutubeThumbnailSmall(item.video)} alt="" />
                                ) : (
                                    <img className="h-full w-full object-cover" loading="lazy" src={item.img} alt="" />
                                )}
                            </Link>
                        </div>
                        <div className="absolute top-0 right-0 z-1 rounded-bl-lg bg-[var(--wwf-primary)] px-2 py-0.5 text-xs font-medium text-white">
                            {item.second_alias}
                        </div>
                        <div className="flex-1">
                            <Link href={`${item.first_alias}/${item.second_alias}/${item.third_alias}`} className="text-sm md:text-base font-bold text-stone-700 group-hover:text-[var(--wwf-secondry)] transition-colors duration-300 line-clamp-2">{item.resource_title}</Link>
                        </div>
                    </li>
                ))}
            </ul>
            <div className="flex flex-col items-start mt-6">
                <Button asChild variant="grnOutline" size="lg2">
                    <Link href="/my-saved-resources">Explore</Link>
                </Button>
            </div>
        </div>
    );
}