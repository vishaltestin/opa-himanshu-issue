import bootstrap5Plugin from '@fullcalendar/bootstrap5';
import { EventClickArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import { format } from 'date-fns';
import React, { useState } from 'react';

// Import Shadcn components
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useEvent } from '@/hooks/useContent';
import { Link } from '@inertiajs/react';

// what EventModal expects – NOTHING calendar-specific
export interface EventModalData {
    id: string;
    title: string;
    image?: string;
    description?: string;
    startDate: string; // ISO
    endDate?: string; // ISO
    location?: string;
    timing?: string;
    alias?: string;
    url?: string;
}

interface EventModalProps {
    open: boolean;
    onClose: () => void;
    data: EventModalData | null;
}

const EVENT_CLASSES = ['conference-event', 'nature-event', 'trail-event'];

const EventModal: React.FC<EventModalProps> = ({ open, onClose, data }) => {
    if (!data) return null;

    return (
        // <Dialog open={open} onOpenChange={onClose}>
        //   <DialogContent className="sm:max-w-[800px]">
        //     <h2 className="text-xl font-semibold">{data.title}</h2>

        //     {data.image && (
        //       <img src={data.image} alt={data.title} className="rounded-xl" />
        //     )}

        //     <p>{data.description}</p>

        //     <div>
        //       <strong>Date:</strong> {data.startDate}
        //       {data.endDate && ` – ${data.endDate}`}
        //     </div>

        //     {data.timing && <div><strong>Time:</strong> {data.timing}</div>}
        //     {data.location && <div><strong>Location:</strong> {data.location}</div>}
        //   </DialogContent>
        // </Dialog>
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="min-h-[cal(100% - 1.75rem * 2)] h-[cal(100% - 1.75rem * 2)] flex items-center rounded-lg p-4 sm:max-w-[800px]">
                <div className="-mx-4 flex flex-wrap">
                    <div className="px-3 lg:w-1/2">{data.image && <img src={data.image} alt={data.title} className="rounded-xl" />}</div>

                    <div className="flex flex-col justify-center px-3 pt-2 lg:w-1/2 lg:p-6 lg:pt-6">
                        <DialogHeader className="text-left">
                            <DialogTitle className="mb-2 text-2xl font-semibold">{data.title}</DialogTitle>
                        </DialogHeader>

                        <div className="flex flex-col gap-4">
                            <p className="line-clamp-3 text-muted-foreground">{data.description}</p>

                            <div className="flex gap-4 lg:flex-col lg:gap-2">
                                <div>
                                    <strong>Date:</strong> {format(data.startDate, 'dd MMM yyyy')}
                                    {data.endDate && ` – ${format(data.endDate, 'dd MMM yyyy')}`}
                                </div>

                                {data.timing && (
                                    <div>
                                        <strong>Time:</strong> {data.timing}
                                    </div>
                                )}
                                {data.location && (
                                    <div>
                                        <strong>Location:</strong> {data.location}
                                    </div>
                                )}
                            </div>

                            <div className="mt-4 flex justify-between gap-3 lg:justify-start">
                                <Button
                                    variant="outline"
                                    className="custom-border-2-black border-2 border-black bg-black py-4 pb-5 font-wwf text-xl text-white transition-all duration-300 hover:bg-white hover:text-black"
                                    asChild
                                >
                                    {data.url ? (
                                        <a href={`${data.url}`} target="_blank" rel="noopener noreferrer">
                                            Explore
                                        </a>
                                    ) : (
                                        <Link href={`/events/${data.alias}/${data.id}`}>Explore</Link>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

const EventsCalendar: React.FC = () => {
    const [showModal, setShowModal] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<EventModalData | null>(null);

    const { data: allEvents } = useEvent();

    const getEventClass = (id: string | number) => {
        const index = Number(id) % EVENT_CLASSES.length;
        return EVENT_CLASSES[index];
    };

    const calendarEvents = allEvents?.Data?.map((item: any) => ({
        id: String(item.id),
        title: item.title,
        start: item.from_date,
        allDay: true,
        classNames: [getEventClass(item.id)],
        extendedProps: {
            description: item.introtext,
            location: item.location,
            timing: item.timing,
            to_date: item.to_date,
            alias: item.alias,
            img: item.img,
            img1: item.img1,
            url: item.url,
        },
    }));

    // const events: Event[] = [
    //   {
    //     title: 'Modal Conference of Parties 6',
    //     start: '2025-12-20',
    //     end: '2025-12-24',
    //     className: 'conference-event',
    //     description:
    //       'About MCOP6 WWF-India invites you to the sixth Model Conference of Parties (MCOP6), a dynamic platform where students....',
    //   },
    //   {
    //     title: 'Kanheri Nature Trail',
    //     start: '2025-12-20',
    //     end: '2025-12-22',
    //     className: 'nature-event',
    //     description:
    //       'About MCOP6 WWF-India invites you to the sixth Model Conference of Parties (MCOP6), a dynamic platform where students....',
    //   },
    //   {
    //     title: 'Nature Trail Ahead',
    //     start: '2025-12-14',
    //     className: 'trail-event',
    //     description:
    //       'About MCOP6 WWF-India invites you to the sixth Model Conference of Parties (MCOP6), a dynamic platform where students....',
    //   },
    //   {
    //     title: 'Modal Conference of Parties 5',
    //     start: '2025-12-04',
    //     end: '2025-12-06',
    //     className: 'conference-event',
    //     description:
    //       'About MCOP6 WWF-India invites you to the sixth Model Conference of Parties (MCOP6), a dynamic platform where students....',
    //   },
    //   {
    //     title: 'Kanheri Nature Trail',
    //     start: '2025-12-12',
    //     end: '2025-12-13',
    //     className: 'nature-event',
    //     description:
    //       'About MCOP6 WWF-India invites you to the sixth Model Conference of Parties (MCOP6), a dynamic platform where students....',
    //   },
    //   {
    //     title: 'Nature Trail Ahead',
    //     start: '2025-12-30',
    //     className: 'trail-event',
    //     description:
    //       'About MCOP6 WWF-India invites you to the sixth Model Conference of Parties (MCOP6), a dynamic platform where students....',
    //   },
    //   {
    //     title: 'Nature Nuggets',
    //     start: '2025-12-24',
    //     className: 'trail-event',
    //     description:
    //       'About MCOP6 WWF-India invites you to the sixth Model Conference of Parties (MCOP6), a dynamic platform where students....',
    //   },
    // ];

    const handleEventClick = (info: EventClickArg) => {
        const e = info.event;

        const modalData: EventModalData = {
            id: e.id,
            title: e.title,

            image: e.extendedProps?.img ?? e.extendedProps?.img1,

            description: e.extendedProps?.description,

            startDate: e.startStr,
            endDate: e.extendedProps?.to_date, // NOT endStr (you chose from_date-only)

            location: e.extendedProps?.location,
            timing: e.extendedProps?.timing,
            alias: e.extendedProps?.alias,
            url: e.extendedProps?.url,
        };

        setSelectedEvent(modalData);
        setShowModal(true);
    };

    return (
        <div className="event-calender rounded-xl">
            {/* Calendar View */}
            <FullCalendar
                plugins={[dayGridPlugin, bootstrap5Plugin]}
                initialView="dayGridMonth"
                height="auto"
                dayMaxEvents={3}
                moreLinkClick="popover"
                events={calendarEvents}
                eventClick={handleEventClick}
                eventMouseEnter={(info) => {
                    info.el.style.cursor = 'pointer';
                }}
                eventDidMount={(info) => {
                    info.el.style.borderRadius = '6px';
                    info.el.style.overflow = 'hidden';
                }}
            />
            <EventModal open={showModal} onClose={() => setShowModal(false)} data={selectedEvent} />
        </div>
    );
};

export default EventsCalendar;
