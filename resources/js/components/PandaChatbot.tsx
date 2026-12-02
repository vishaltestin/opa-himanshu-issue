import { Link } from '@inertiajs/react';
import { X } from 'lucide-react';
import React, { useState, useEffect, useRef, FC } from 'react';

// --- Interfaces ---
interface ConversationOption {
  text: string;
  next: string;
  link?: string;
}

interface ConversationStep {
  message: string;
  options: ConversationOption[];
  input?: boolean;
}

type ConversationTree = Record<string, ConversationStep>;

interface Message {
  text: string;
  sender: 'user' | 'bot';
  link?: string;
  options?: ConversationOption[];
  hasInput?: boolean;
}

interface WwfLinks {
  [key: string]: string;
}

// --- Data ---

const WWF_LINKS: WwfLinks = {
  birdwatching: '/learn-for-nature/abc-of-bird-watching/',
  infusion: '/learn-for-nature/infusing-environment-into-curriculum/',
  repairReuse: '/learn-for-nature/repair-and-reuse/',
  missionPrakriti: '/learn-for-nature/mission-prakriti/',
  writingForNature: '/learn-for-nature/writing-for-nature/',
  allAboutPlastics: '/learn-for-nature/all-about-plastics/',
  ecoGamer: '/learn-for-nature/become-an-eco-gamer/',
  climateResilience: '/learn-for-nature/building-climate-resilience-in-cities/',
  butterflyBuff: '/learn-for-nature/butterfly-buff/',
  climateActioneers: '/learn-for-nature/climate-actioneers/',
  ecoExplorers: '/learn-for-nature/eco-explorers/',
  marineMatters: '/learn-for-nature/marine-matters/',
  oneEarthHome: '/learn-for-nature/one-earth-one-home/',
  bigCatsIndia: '/learn-for-nature/the-big-cats-of-india/',
  waterEssence: '/learn-for-nature/water-essence-of-life/',
  carbonCalculator: '/learn-for-nature/carbon-footprint-tracker/',
  stories: '/resource/stories/',
  comics: '/resource/comics/',
  podcasts: '/resource/podcasts/',
  biodiversityKit: '/resource/biodiversity-explorer/',
  nuggets: '/resource/nature-nuggets/',
  virtual360: '/resource/360-degree-experience/',
  biodiversityMaps: '/resource/biodiversity-maps/',
  games: '/resource/games/',
  videos: '/resource/videos/',
  interactives: '/resource/interactives/',
  resources: '/resources',
  whatsNew: '/resource/whats-new',
  // survey: '#'
};

const conversation: ConversationTree = {
  start: {
    message: "Hi there! Welcome to One Planet Academy! Is this your first time visiting?",
    options: [
      { text: "Yes, show me around!", next: "newUser" },
      { text: "No, I am familiar", next: "returningUser" }
    ]
  },
  newUser: {
    message: "Great to have you here! Let's get to know you better. Which of the following do you best identify with?",
    options: [
      { text: "I am a student", next: "chooseExplore" },
      { text: "I am an Educator", next: "chooseExplore" },
      { text: "I am Youth/Citizen", next: "chooseExplore" },
      { text: "Go back", next: "start" }
    ]
  },
  chooseExplore: {
    message: "Which of the following would you like to explore first?",
    options: [
      { text: "Courses", next: "courses" },
      { text: "Resources", next: "resources" },
      { text: "Go back", next: "newUser" }
    ]
  },
  courses: {
    message: "Browse our wide range of environmental courses:",
    options: [
      { text: "All Courses", next: "coursesPage", link: WWF_LINKS.allCourses },
      { text: "ABC of Birdwatching", next: "subscribe", link: WWF_LINKS.birdwatching },
      { text: "Infusing Environment into Curriculum", next: "subscribe", link: WWF_LINKS.infusion },
      { text: "Mission Prakriti", next: "subscribe", link: WWF_LINKS.missionPrakriti },
      { text: "Writing for Nature", next: "subscribe", link: WWF_LINKS.writingForNature },
      { text: "All About Plastics", next: "subscribe", link: WWF_LINKS.allAboutPlastics },
      { text: "Become an Eco-Gamer", next: "subscribe", link: WWF_LINKS.ecoGamer },
      { text: "Building Climate Resilience", next: "subscribe", link: WWF_LINKS.climateResilience },
      { text: "Butterfly Buff", next: "subscribe", link: WWF_LINKS.butterflyBuff },
      { text: "Climate Actioneers", next: "subscribe", link: WWF_LINKS.climateActioneers },
      { text: "Eco Explorers", next: "subscribe", link: WWF_LINKS.ecoExplorers },
      { text: "Marine Matters", next: "subscribe", link: WWF_LINKS.marineMatters },
      { text: "One Earth One Home", next: "subscribe", link: WWF_LINKS.oneEarthHome },
      { text: "Big Cats of India", next: "subscribe", link: WWF_LINKS.bigCatsIndia },
      { text: "Repair and Reuse", next: "subscribe", link: WWF_LINKS.repairReuse },
      { text: "Water - Essence of Life", next: "subscribe", link: WWF_LINKS.waterEssence },
      { text: "Carbon Footprint Calculator", next: "subscribe", link: WWF_LINKS.carbonCalculator },
      { text: "Go back", next: "chooseExplore" }
    ]
  },
  resources: {
    message: "Explore our extensive Resource resources:",
    options: [
      { text: "Stories", next: "subscribe", link: WWF_LINKS.stories },
      { text: "Comics", next: "subscribe", link: WWF_LINKS.comics },
      { text: "Podcasts", next: "subscribe", link: WWF_LINKS.podcasts },
      { text: "Biodiversity Explorer Kit", next: "subscribe", link: WWF_LINKS.biodiversityKit },
      { text: "Nature Nuggets", next: "subscribe", link: WWF_LINKS.nuggets },
      { text: "360 Degree Experience", next: "subscribe", link: WWF_LINKS.virtual360 },
      { text: "Biodiversity Maps", next: "subscribe", link: WWF_LINKS.biodiversityMaps },
      { text: "Games", next: "subscribe", link: WWF_LINKS.games },
      { text: "Videos", next: "subscribe", link: WWF_LINKS.videos },
      { text: "Interactives", next: "subscribe", link: WWF_LINKS.interactives },
      { text: "Resources", next: "subscribe", link: WWF_LINKS.resources },
      { text: "What's New", next: "subscribe", link: WWF_LINKS.whatsNew },
      { text: "Go back", next: "chooseExplore" }
    ]
  },
  subscribe: {
    message: "Would you like to subscribe to get notified about new content?",
    options: [
      { text: "Yes, subscribe me", next: "phoneInput" },
      { text: "Maybe later", next: "thankYou" },
      { text: "Go back", next: "chooseExplore" }
    ]
  },
  phoneInput: {
    message: "Please enter your WhatsApp number to subscribe:",
    input: true,
    options: [
      { text: "Submit", next: "thankYou" },
      { text: "Skip", next: "thankYou" },
      { text: "Go back", next: "subscribe" }
    ]
  },
  returningUser: {
    message: "Welcome back, Planet Ninja! Have you checked our latest Nature Nugget?",
    options: [
      { text: "Read Now!", next: "subscribe", link: WWF_LINKS.nuggets },
      // { text: "Take our survey", next: "thankYou", link: WWF_LINKS.survey },
      { text: "Explore Courses", next: "courses" },
      { text: "Browse Resource", next: "resources" },
      { text: "Go back", next: "start" }
    ]
  },
  coursesPage: {
    message: "Here's the link to all our courses. Happy learning!",
    options: [
      { text: "Browse Resource", next: "resources" },
      { text: "Start Over", next: "start" }
    ]
  },
  thankYou: {
    message: "Thank you for visiting One Planet Academy! Need anything else?",
    options: [
      { text: "Start Over", next: "start" },
      { text: "Close Chat", next: "end" }
    ]
  },
  end: {
    message: "Thank you for using One Planet Academy. Have a great day!",
    options: [
      { text: "Start Over", next: "start" }
    ]
  }
};

const PandaChatbot: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const popupSound = useRef<HTMLAudioElement | null>(null);
  const msgSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    popupSound.current = new Audio("/images/panda/audio.mp3");
    msgSound.current = new Audio("/images/panda/pop.mp3");

    const timer = setTimeout(() => setShowPopup(true), 1000);
    const hideTimer = setTimeout(() => setShowPopup(false), 11000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const playSound = (type: 'message' | 'open'): void => {
    const audio = type === 'message' ? msgSound.current : popupSound.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => { });
    }
  };

  const toggleChat = (): void => {
    if (!isOpen) {
      setShowPopup(false);
      playSound('open');
      if (messages.length === 0) showNextStep('start');
    }
    setIsOpen(!isOpen);
  };

  const handleOption = (option: ConversationOption): void => {
    playSound('message');
    const userMsg: Message = { text: option.text, sender: 'user', link: option.link };
    setMessages(prev => [...prev, userMsg]);

    if (option.text === "Start Over") {
      setMessages([]);
      showNextStep('start');
    } else if (option.next === 'end') {
      setIsOpen(false);
    } else {
      showNextStep(option.next, option.link);
    }
  };

  const showNextStep = (stepKey: string, previousLink?: string): void => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      // @ts-ignore - using the conversation object from the previous context
      const step = conversation[stepKey];
      if (!step) return;

      const botMsg: Message = {
        text: previousLink ? `${step.message} Here's the link you requested:` : step.message,
        sender: 'bot',
        link: previousLink,
        options: step.options,
        hasInput: step.input
      };
      setMessages(prev => [...prev, botMsg]);
    }, 800);
  };

  return (
    // Outer wrapper to establish stacking context
    <div className="fixed hidden md:block bottom-30 right-[50px] z-[1000]">

      {/* Welcome Popup - Z-index below button */}
      {showPopup && !isOpen && (
        <div className="absolute bottom-[80px] right-0 w-80 bg-white rounded-xl shadow-2xl custom-border-left-5 animate-slideUp overflow-hidden z-[998]">
          <button onClick={() => setShowPopup(false)} className="absolute top-2 right-3 text-white text-xl cursor-pointer"><X size={16} /></button>
          <div className="bg-black text-white p-4 flex items-center gap-3">
            <img src="/images/panda/New-Project-2.jpg" alt="Panda" className="w-10 h-10 rounded-full" />
            <div className="text-left">
              <p className="font-bold text-sm">Hi! I'm Panda Bot</p>
              <p className="text-[10px] opacity-80">Your guide to One Planet Academy</p>
            </div>
          </div>
          <div className="p-4 text-sm leading-relaxed text-gray-700 text-left">
            Welcome to One Planet Academy! 🌍 Click on me to start learning about nature!
          </div>
        </div>
      )}

      {/* Floating Action Button - Highest Z-index */}
      <button
        onClick={toggleChat}
        className="relative w-[60px] h-[60px] rounded-full cursor-pointer bg-[#88b540] shadow-lg flex items-center justify-center overflow-hidden hover:scale-105 active:scale-95 transition-all z-[10001]"
      >
        <img
          src="/images/panda/New-Project-2.jpg"
          alt="Chat"
          className={`w-10 h-10 rounded-full ${!isOpen && 'animate-spin-slow'}`}
        />
      </button>

      {/* Chat Window - Positioned relative to the button */}
      {isOpen && (
        <div className="absolute bottom-[80px] right-0 w-[350px] md:w-[400px] h-[425px] max-h-[80vh] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden animate-slideIn custom-border-slate-200 z-[10000]">

          {/* Background Branding */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-center bg-no-repeat bg-[length:50%]"
            style={{ backgroundImage: `url('/images/panda/New-Project-2.jpg')` }} />

          {/* Header */}
          <div className="bg-black text-white p-4 flex justify-between items-center z-10 shrink-0">
            <div className="flex items-center gap-2">
              <img src="/images/WWF_Logo.webp" className="w-8 rounded" alt="WWF" />
              <h3 className="text-sm font-semibold whitespace-nowrap">One Planet Academy</h3>
            </div>
            <div className="flex gap-3 items-center relative">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-1 cursor-pointer hover:bg-white/10 rounded transition-colors">☰</button>
              {isMenuOpen && (
                <div className="absolute top-1/2 -translate-y-1/2 right-15 bg-white text-black shadow-xl custom-border-slate-200 rounded text-xs w-28 z-20">
                  <button
                    className="w-full px-4 py-2 text-left cursor-pointer hover:bg-gray-100"
                    onClick={() => { setMessages([]); showNextStep('start'); setIsMenuOpen(false); }}
                  >Restart Chat</button>
                </div>
              )}
              <button onClick={toggleChat} className="p-1 cursor-pointer hover:bg-white/10 rounded transition-colors text-lg">✖</button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 z-10 scrollbar-thin scrollbar-thumb-gray-400">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 w-full ${m.sender === 'user' ? 'flex-row-reverse justify-start' : 'justify-start'} animate-fadeIn`}>
                <img
                  src={m.sender === 'bot' ? "/images/panda/New-Project-2.jpg" : "https://cdn-icons-png.flaticon.com/512/1077/1077114.png"}
                  className="w-8 h-8 rounded-full bg-white custom-border-slate-200 shrink-0 object-cover"
                  alt="avatar"
                />
                <div className={`max-w-[75%] p-3 rounded-2xl text-sm leading-relaxed ${m.sender === 'user'
                    ? 'bg-white custom-border-primary text-black rounded-tr-none'
                    : 'bg-gray-100 text-gray-800 rounded-tl-none text-left'
                  }`}>
                  {m.text}

                  {/* ADDED THE SENDER CHECK HERE */}
                  {m.link && m.sender === 'bot' && (
                    <Link href={m.link} className="block mt-1 underline text-[#88b540] font-bold">
                      (Click here to visit)
                    </Link>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center p-3 custom-border-slate-200 w-16 rounded-2xl ml-10">
                <span className="w-1.5 h-1.5 bg-[#88b540] rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-[#88b540] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-[#88b540] rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Options / Input Area */}
          <div className="p-3 bg-gray-50 custom-border-top-slate-200 z-10 max-h-[180px] overflow-y-auto shrink-0">
            {messages[messages.length - 1]?.hasInput && !isTyping && (
              <input
                type="tel"
                placeholder="Enter your WhatsApp number"
                className="w-full p-2 mb-2 custom-border-primary rounded-full text-sm outline-none px-4 shadow-inner"
              />
            )}
            <div className="flex flex-wrap justify-center gap-2">
              {!isTyping && messages[messages.length - 1]?.options?.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOption(opt)}
                  className="px-4 py-1.5 custom-border-primary text-[#88b540] rounded-full text-xs bg-white hover:bg-[#88b540] hover:text-white transition-all transform hover:scale-105 active:scale-95"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Embedded Animations */}
      <style>{`
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes slideIn { from { transform: translateY(15px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .animate-slideUp { animation: slideUp 0.4s ease-out forwards; }
        .animate-slideIn { animation: slideIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        .animate-fadeIn { animation: fadeIn 0.2s ease-out forwards; }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default PandaChatbot;