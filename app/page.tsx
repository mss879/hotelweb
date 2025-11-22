'use client';

import Link from 'next/link';
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { RoomCard } from "@/components/ui/room-card"

const AMENITY_ICONS = {
  taxi: (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
      <rect x="8" y="26" width="48" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M16 26l4-8h24l4 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18" cy="44" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="46" cy="44" r="4" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  casino: (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
      <rect x="8" y="8" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
      <rect x="32" y="32" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="18" cy="18" r="2" fill="currentColor" />
      <circle cx="22" cy="28" r="2" fill="currentColor" />
      <circle cx="42" cy="38" r="2" fill="currentColor" />
      <circle cx="46" cy="50" r="2" fill="currentColor" />
      <circle cx="38" cy="50" r="2" fill="currentColor" />
    </svg>
  ),
  restaurant: (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
      <path d="M18 8v48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 8v24c0 4 8 4 8 0V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M38 8c6 0 10 4 10 10v38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M38 18h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  cable: (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
      <rect x="8" y="16" width="48" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M24 48v8M40 48v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 32h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  service: (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
      <path d="M12 44h40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 44a16 16 0 0 1 32 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 16v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
} as const;

const AMENITY_TICK = (
  <svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
    <path
      d="M27.3 2.52c.15.1.19.18.29.35.04.31-.07.5-.23.76-.03.04-.05.08-.07.12-.21.34-.42.67-.64 1-.2.29-.39.58-.58.87-.08.12-.16.25-.24.37-.21.32-.42.64-.63.96-.46.7-.92 1.41-1.38 2.12-.5.77-1 1.54-1.5 2.31-.42.64-.84 1.28-1.27 1.92-.46.7-.93 1.39-1.39 2.08-.27.42-.55.83-.82 1.25-.38.57-.76 1.14-1.14 1.71-.35.53-.7 1.06-1.05 1.6-.29.44-.58.89-.87 1.33-.31.47-.62.93-.93 1.38-.27.39-.54.78-.82 1.16-.29.39-.58.77-.88 1.15-.22.27-.44.55-.66.82-.21.27-.43.53-.65.79-.23.26-.44.53-.66.8-.28.33-.55.61-.78.96-.05.08-.13.12-.24.16-.27.01-.43-.05-.63-.22-.21-.2-.41-.41-.6-.63-.18-.19-.35-.39-.53-.58-.36-.39-.73-.78-1.09-1.16-.03-.03-.06-.06-.09-.09-.2-.22-.41-.45-.61-.66-.28-.3-.56-.6-.84-.91-.35-.39-.7-.78-1.05-1.18-.17-.18-.33-.37-.5-.55-.39-.43-.77-.86-1.16-1.29-.25-.28-.49-.56-.73-.85-.24-.27-.48-.54-.72-.81-.19-.21-.38-.42-.57-.64-.2-.22-.42-.43-.55-.7-.06-.16-.08-.33-.08-.5 0-.08 0-.16-.01-.24 0-.26 0-.52-.01-.78 0-.44-.01-.88-.02-1.32 0-.31 0-.63-.01-.94 0-.37.01-.75.9-1.54.75-.66 1.67-.85 2.62-1.05 1.77-.4 3.21-1.2 4.55-2.42 1.99-1.82 4.26-3.01 6.97-3.1-.01-.13-.01-.26-.02-.4-.01-.18-.01-.35-.02-.53V13.8c.03-.56.09-.87.46-1.28.49-.43.78-.49 1.42-.51Z"
      fill="currentColor"
    />
  </svg>
);

const amenitiesList = [
  { title: "Taxi Service", icon: AMENITY_ICONS.taxi },
  { title: "Casino", icon: AMENITY_ICONS.casino },
  { title: "Restaurant", icon: AMENITY_ICONS.restaurant },
  { title: "Cable TV", icon: AMENITY_ICONS.cable },
  { title: "Room Service", icon: AMENITY_ICONS.service },
];

const amenityHighlights = [
  {
    title: "Dinning",
    href: "/dining",
    image: "https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/685b720c5b95ac17ebf1cb6c_d5c379415b66fea1fe1b6dc222b04ed1_Include%20Meal%20Image.webp",
  },
  {
    title: "Bar",
    href: "/bar",
    image: "https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/685b79d4bb4ee7099597121a_dae89461849a8fdfebf63cffc61c4973_Include%20Drink.webp",
  },
];

const footerNavigation = {
  primary: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Rooms", href: "/rooms" },
    { label: "Blog", href: "/blogs" },
  ],
  secondary: [
    { label: "Amenities", href: "/amenities" },
    { label: "Dining", href: "/dining" },
    { label: "Bar", href: "/bar" },
    { label: "Contact", href: "/contact" },
    { label: "Events", href: "/events" },
  ],
  utility: [
    { label: "Style Guide", href: "/utility-pages/style-guide" },
    { label: "Licenses", href: "/utility-pages/licenses" },
    { label: "Changelog", href: "/utility-pages/changelog" },
  ],
};

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17" cy="7" r="1.3" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
        <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
        <path d="M14 8h3V4h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8c0-.6.4-1 1-1Z" fill="currentColor" />
      </svg>
    ),
  },
];

const ctaStats = [
  { value: "24/7", label: "Concierge Service" },
  { value: "40+", label: "Designer Suites" },
  { value: "5★", label: "Guest Reviews" },
];

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <main className="min-h-screen font-sans text-white">
      <section className="relative h-screen w-full overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5%2F68a45cde9c5ca9364e69a9e9_New%20Hotel-poster-00001.jpg"
          >
            <source
              src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5%2F68a45cde9c5ca9364e69a9e9_New%20Hotel-transcode.mp4"
              type="video/mp4"
            />
            <source
              src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5%2F68a45cde9c5ca9364e69a9e9_New%20Hotel-transcode.webm"
              type="video/webm"
            />
          </video>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Navbar */}
        <div className="absolute top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md">
          <div className="max-w-[1440px] mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              {/* Left: Logo */}
              <Link href="/" className="flex-shrink-0">
                <img
                  src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/685902c56e9aa8c1a248329e_White%20Logo.png"
                  alt="Lunista Logo"
                  className="h-8 w-auto"
                />
              </Link>

              {/* Center: Nav Links */}
              <nav className="hidden md:flex items-center gap-10">
                <Link href="/rooms" className="text-sm font-medium tracking-wider hover:opacity-70 transition-opacity">
                  ROOM
                </Link>
                <Link href="/about" className="text-sm font-medium tracking-wider hover:opacity-70 transition-opacity">
                  ABOUT
                </Link>
                <Link href="/dining" className="text-sm font-medium tracking-wider hover:opacity-70 transition-opacity">
                  DINING
                </Link>
                <Link href="/events" className="text-sm font-medium tracking-wider hover:opacity-70 transition-opacity">
                  EVENTS
                </Link>
              </nav>

              {/* Right: Book Now */}
              <div className="flex items-center gap-6">
                <Link
                  href="/rooms"
                  className="bg-[#1a1a1a] text-white px-6 py-3 text-sm font-medium hover:bg-black transition-colors"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="absolute inset-0 z-10 flex items-end pb-12 px-6 pointer-events-none">
          <div className="max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row items-end justify-between gap-12 pointer-events-auto">
            
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col gap-6 mb-4"
            >
              {/* Location */}
              <div className="flex items-center gap-3">
                <div className="w-6 h-6">
                  <svg viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <g clipPath="url(#clip0_459_438)">
                      <path d="M17.4573 -0.025236C17.5177 -0.0252215 17.5781 -0.025207 17.6403 -0.0251921C18.5973 -0.0229083 19.508 0.0397327 20.4394 0.273836C20.4944 0.286999 20.5495 0.300162 20.6061 0.313724C22.7063 0.822406 24.6534 1.88155 26.235 3.34947C26.3411 3.44547 26.4509 3.53744 26.5632 3.62612C26.7083 3.74379 26.8256 3.85784 26.9464 3.99942C27.0071 4.07053 27.0071 4.07053 27.069 4.14308C27.1145 4.19719 27.1601 4.25129 27.207 4.30704C27.2617 4.37101 27.3165 4.43499 27.3728 4.5009C29.5139 7.02862 30.6964 10.3411 30.4613 13.6673C30.2722 15.7714 29.5914 17.7767 28.5742 19.6195C28.5444 19.6737 28.5147 19.7279 28.484 19.7837C27.91 20.8118 27.2311 21.7798 26.5755 22.7569C26.0837 23.4898 25.5985 24.227 25.1135 24.9644C24.5182 25.8692 23.9209 26.7726 23.3191 27.6731C22.8856 28.3219 22.4548 28.9721 22.0299 29.6265C21.5501 30.3647 21.065 31.0994 20.5804 31.8345C20.537 31.9004 20.4936 31.9662 20.4489 32.0341C20.2067 32.4015 19.9644 32.7689 19.7217 33.1361C19.6301 33.2749 19.5386 33.4138 19.4471 33.5527C19.3995 33.6249 19.3518 33.697 19.3027 33.7713C19.2638 33.8303 19.2249 33.8893 19.1848 33.9501C18.8737 34.3968 18.5299 34.8648 17.9785 35.0004C17.5106 35.0524 17.0149 35.0839 16.6009 34.829C16.1524 34.4667 15.8402 34.0285 15.544 33.5414C15.2196 33.0154 14.881 32.5004 14.5365 31.9875C14.358 31.7216 14.1801 31.4554 14.0022 31.1891C13.9646 31.1328 13.927 31.0766 13.8882 31.0186C13.4342 30.3384 12.9849 29.6551 12.5354 28.972C11.94 28.0672 11.3427 27.1637 10.741 26.2632C10.3072 25.6141 9.87558 24.9638 9.45115 24.3085C9.19539 23.9143 8.93703 23.522 8.67686 23.1308C8.50167 22.8673 8.32681 22.6035 8.15193 22.3398C8.06525 22.2093 7.97842 22.079 7.89142 21.9487C5.61164 18.5347 3.94944 14.7711 4.71625 10.5841C5.19593 8.19012 6.26579 5.97752 7.92914 4.18527C8.02514 4.07919 8.11711 3.96938 8.20578 3.8571C8.32345 3.71199 8.43751 3.59469 8.57909 3.47391C8.62649 3.43346 8.6739 3.39302 8.72275 3.35134C8.77685 3.30579 8.83096 3.26023 8.8867 3.21329C8.95068 3.15857 9.01465 3.10384 9.08057 3.04746C10.8638 1.53697 12.9481 0.560836 15.2441 0.137118C15.3373 0.11886 15.3373 0.11886 15.4324 0.100234C16.1069 -0.0194888 16.7744 -0.0267435 17.4573 -0.025236ZM10.5957 3.89688C10.5322 3.94508 10.4688 3.99329 10.4034 4.04295C8.07942 5.8704 6.71887 8.46436 6.22069 11.3481C6.20867 11.4128 6.19665 11.4776 6.18427 11.5444C5.85981 13.7163 6.45404 15.9209 7.34435 17.8849C7.3729 17.948 7.40146 18.011 7.43088 18.0759C7.85876 18.9844 8.41915 19.822 8.97215 20.6577C9.03341 20.7507 9.09466 20.8436 9.15588 20.9365C9.28952 21.1393 9.42327 21.342 9.55711 21.5447C9.79075 21.8985 10.0238 22.2528 10.2568 22.6071C11.0556 23.821 11.8565 25.0336 12.6638 26.2419C13.0662 26.8443 13.4654 27.4485 13.86 28.056C14.4146 28.9092 14.975 29.7587 15.5361 30.6077C15.6216 30.737 15.7071 30.8664 15.7926 30.9958C15.8341 31.0586 15.8757 31.1215 15.9185 31.1862C16.1301 31.5067 16.3407 31.8279 16.5489 32.1507C16.6271 32.272 16.7058 32.393 16.7845 32.514C16.8741 32.6519 16.963 32.7903 17.0511 32.9293C17.1085 33.0171 17.1085 33.0171 17.167 33.1066C17.1988 33.1562 17.2305 33.2058 17.2633 33.2569C17.2963 33.2908 17.3293 33.3248 17.3633 33.3598C17.6256 33.3918 17.6256 33.3918 17.728 33.2697C17.7549 33.2273 17.7818 33.1849 17.8095 33.1412C17.8407 33.0932 17.8719 33.0451 17.9041 32.9956C17.9373 32.9424 17.9705 32.8893 18.0047 32.8345C18.0781 32.7206 18.1516 32.6067 18.225 32.4928C18.2822 32.403 18.2822 32.403 18.3405 32.3114C18.5298 32.0156 18.7242 31.7233 18.9179 31.4305C18.9979 31.3091 19.0778 31.1876 19.1577 31.0662C19.8525 30.01 20.5488 28.9549 21.2512 27.9038C21.6854 27.254 22.1168 26.6027 22.5425 25.9473C22.9591 25.3066 23.3792 24.6683 23.7997 24.0301C23.8865 23.8982 23.9734 23.7663 24.0603 23.6344C24.4975 22.9703 24.9355 22.3067 25.38 21.6474C26.7253 19.6511 27.9746 17.671 28.5742 15.3129C28.5895 15.2527 28.6049 15.1925 28.6207 15.1305C29.009 13.5335 28.9692 11.8451 28.5742 10.2543C28.5614 10.202 28.5486 10.1496 28.5354 10.0957C28.3511 9.36357 28.0817 8.67756 27.7539 7.99845C27.7336 7.95601 27.7132 7.91356 27.6923 7.86984C27.1523 6.75974 26.4262 5.80266 25.5664 4.92227C25.4958 4.84416 25.4958 4.84416 25.4238 4.76446C24.6321 3.91173 23.5906 3.25817 22.5586 2.73477C22.4829 2.69635 22.4072 2.65793 22.3292 2.61835C18.5353 0.788414 13.9081 1.33393 10.5957 3.89688Z" fill="white"></path>
                    </g>
                    <defs>
                      <clipPath id="clip0_459_438">
                        <rect width="35" height="35" fill="white"></rect>
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <p className="text-lg font-medium">Based in Colombo</p>
              </div>

              {/* Heading */}
              <div className="flex flex-col gap-6">
                <div>
                  <h1 className="text-6xl md:text-8xl font-light leading-tight">
                    Modern Comfort,
                  </h1>
                  <div className="flex items-center gap-6">
                    <h1 className="text-6xl md:text-8xl font-light leading-tight">
                      Timeless Style
                    </h1>
                    <div className="mt-4">
                      <svg viewBox="0 0 50 51" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
                        <g>
                          <path d="M25.5859 4.21095C25.8784 4.43027 25.9586 4.54773 26.0742 4.89454C26.0833 5.10619 26.0863 5.31812 26.0862 5.52997C26.0863 5.5951 26.0865 5.66024 26.0866 5.72735C26.0868 5.94716 26.0864 6.16697 26.086 6.38678C26.086 6.54534 26.0861 6.7039 26.0862 6.86246C26.0864 7.29938 26.086 7.73629 26.0856 8.17321C26.0851 8.64392 26.0853 9.11462 26.0853 9.58533C26.0854 10.4013 26.0851 11.2172 26.0845 12.0331C26.0837 13.2128 26.0835 14.3926 26.0834 15.5723C26.0832 17.4861 26.0825 19.4 26.0816 21.3139C26.0807 23.1734 26.08 25.0328 26.0796 26.8923C26.0796 27.0069 26.0795 27.1214 26.0795 27.2395C26.0794 27.8142 26.0793 28.3889 26.0791 28.9636C26.0781 33.7335 26.0764 38.5035 26.0742 43.2734C26.1974 43.1668 26.3205 43.0599 26.4435 42.953C26.512 42.8935 26.5806 42.834 26.6512 42.7728C26.8401 42.6036 27.0198 42.4292 27.1973 42.2481C27.494 41.9459 27.8074 41.6698 28.128 41.3936C28.3135 41.2287 28.4883 41.0578 28.6621 40.8809C28.9588 40.5788 29.2722 40.3026 29.5929 40.0264C29.7783 39.8615 29.9531 39.6907 30.127 39.5137C30.4237 39.2116 30.7371 38.9355 31.0577 38.6592C31.2432 38.4943 31.418 38.3235 31.5918 38.1465C31.8252 37.9088 32.0655 37.6862 32.3181 37.469C32.5924 37.2328 32.8515 36.9884 33.1055 36.7305C33.4201 36.4109 33.7486 36.1159 34.0885 35.8237C34.3325 35.6074 34.5586 35.3761 34.787 35.1436C35.0306 34.9042 35.2896 34.6842 35.5484 34.4615C35.7428 34.2885 35.926 34.1084 36.1084 33.9229C36.5582 33.471 36.8307 33.2379 37.5 33.2149C37.848 33.3353 38.0335 33.4449 38.269 33.7275C38.4111 34.0749 38.4247 34.3068 38.3789 34.6797C38.1893 35.0588 37.9494 35.3085 37.6316 35.5796C37.217 35.9382 36.8174 36.3106 36.4197 36.6878C36.2736 36.8257 36.1275 36.9637 35.9814 37.1016C35.9087 37.1703 35.8359 37.239 35.761 37.3098C34.9455 38.0789 34.1238 38.8414 33.2992 39.6007C32.8067 40.0548 32.3185 40.5134 31.8302 40.972C31.3765 41.3979 30.9202 41.8209 30.4623 42.2423C30.0389 42.6324 29.6188 43.0258 29.1992 43.4199C28.6769 43.9105 28.1533 44.3995 27.6251 44.8838C27.3342 45.1509 27.0465 45.4208 26.7612 45.6939C26.6957 45.7562 26.6301 45.8186 26.5625 45.8829C26.4354 46.0039 26.3087 46.1255 26.1827 46.2478C25.77 46.6394 25.4619 46.8817 24.8718 46.8928C24.3675 46.7475 24.1024 46.4653 23.7305 46.1055C23.5517 45.9425 23.3726 45.7797 23.1934 45.6172C22.652 45.1209 22.1167 44.6181 21.5815 44.1152C21.1766 43.7349 20.7701 43.3566 20.3613 42.9805C19.8191 42.4815 19.2814 41.9778 18.7443 41.4733C18.3411 41.0948 17.9362 40.7182 17.5293 40.3438C16.987 39.8448 16.4494 39.3411 15.9122 38.8366C15.4589 38.4111 15.0032 37.9884 14.5456 37.5676C14.249 37.2945 13.9541 37.0197 13.6604 36.7434C13.5914 36.6785 13.5223 36.6135 13.4512 36.5466C13.3177 36.4209 13.1843 36.295 13.051 36.169C12.6972 35.8357 12.3385 35.5159 11.9588 35.2122C11.6938 34.9483 11.6255 34.719 11.5845 34.3501C11.6283 33.926 11.735 33.7318 12.0117 33.4102C12.4159 33.1589 12.7295 33.2106 13.1836 33.3125C13.4518 33.5055 13.4518 33.5055 13.7146 33.7642C13.8166 33.8625 13.9185 33.9608 14.0205 34.059C14.0744 34.112 14.1284 34.1649 14.1839 34.2195C14.4261 34.4556 14.6735 34.6859 14.9209 34.9166C15.1209 35.1032 15.3204 35.2904 15.5197 35.4777C15.898 35.833 16.277 36.1873 16.6565 36.5413C16.7166 36.5973 16.7767 36.6534 16.8386 36.7112C17.02 36.8804 17.2014 37.0496 17.3828 37.2188C18.1982 37.9792 19.0127 38.7404 19.8259 39.5031C20.3261 39.9723 20.8271 40.4407 21.3287 40.9083C21.6435 41.2018 21.958 41.4957 22.2717 41.7903C22.3698 41.8822 22.3698 41.8822 22.4699 41.976C22.5941 42.0925 22.7181 42.209 22.842 42.3257C22.927 42.4053 22.927 42.4053 23.0137 42.4865C23.0627 42.5325 23.1116 42.5785 23.1621 42.6259C23.3201 42.7675 23.4808 42.9037 23.6439 43.0393C23.7369 43.1165 23.8299 43.1938 23.9258 43.2734C23.9257 43.1924 23.9256 43.1114 23.9254 43.0279C23.9189 38.2288 23.9139 33.4297 23.9108 28.6306C23.9105 28.0548 23.9101 27.4789 23.9097 26.903C23.9096 26.7884 23.9095 26.6737 23.9095 26.5556C23.9082 24.6978 23.9059 22.8399 23.9032 20.9821C23.9004 19.0766 23.8988 17.1711 23.8982 15.2657C23.8978 14.0893 23.8965 12.913 23.8942 11.7366C23.8926 10.9306 23.8921 10.1246 23.8925 9.31864C23.8927 8.8532 23.8924 8.38777 23.8909 7.92233C23.8894 7.49649 23.8894 7.07068 23.8904 6.64485C23.8905 6.49053 23.8901 6.33622 23.8892 6.18191C23.888 5.97258 23.8886 5.76333 23.8897 5.554C23.8896 5.4376 23.8895 5.3212 23.8894 5.20127C23.9412 4.76491 24.0999 4.51108 24.4263 4.22315C24.83 4.06518 25.1711 4.09543 25.5859 4.21095Z" fill="white"></path>
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:max-w-md"
            >
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                <img
                  src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/6859153471eaed94621bee81_Home%20Banner%20Card%20Image.webp"
                  alt="Views Worth Remembering"
                  className="w-full h-auto"
                />
                <p className="absolute bottom-6 left-6 text-white text-sm font-light">
                  "Views Worth Remembering"
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Hotel Section */}
      <section className="py-24 bg-[#F9F9F7] text-[#1a1a1a]">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center mb-24"
          >
            <img
              src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/68591d64c570ae9df60531f7_Icon.png"
              alt="Icon"
              className="w-12 h-12 mb-8 opacity-80"
            />
            <div className="border border-[#1a1a1a]/20 rounded-full px-6 py-2 mb-10">
              <span className="text-xs font-medium tracking-[0.2em] uppercase">Our Hotel</span>
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light max-w-6xl leading-[1.1]">
              Step inside our story — a downtown haven crafted with heart, where every stay is defined by comfort, care, and timeless <span className="opacity-30">hospitality</span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#1a1a1a]/10 rounded-2xl overflow-hidden bg-transparent divide-y divide-[#1a1a1a]/10 md:divide-y-0 md:divide-x"
          >
            {/* Card 1: Guest House */}
            <div className="group p-10 flex flex-col items-center text-center gap-6 hover:bg-white transition-colors duration-500">
              <div className="w-14 h-14 text-[#1a1a1a]">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M6 22L24 6l18 16v20H6V22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M18 46V30h12v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-light">Guest House</h3>
                <p className="text-sm text-[#1a1a1a]/70">Boutique guest house experience curated for intimate stays.</p>
              </div>
            </div>
            {/* Card 2: 8 Double Rooms */}
            <div className="group p-10 flex flex-col items-center text-center gap-6 hover:bg-white transition-colors duration-500">
              <div className="w-14 h-14 text-[#1a1a1a]">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <rect x="6" y="20" width="36" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M6 30h36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M16 20v-4a8 8 0 0 1 16 0v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-light">8 Double Rooms</h3>
                <p className="text-sm text-[#1a1a1a]/70">Eight spacious DBL rooms with private balconies and ensuite baths.</p>
              </div>
            </div>

            {/* Card 3: 2 Hostels */}
            <div className="group p-10 flex flex-col items-center text-center gap-6 hover:bg-white transition-colors duration-500">
              <div className="w-14 h-14 text-[#1a1a1a]">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <rect x="6" y="10" width="36" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 18h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M12 26h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M18 38v-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M30 38v-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-light">2 Hostels</h3>
                <p className="text-sm text-[#1a1a1a]/70">Two hostels fitted with three bunk beds each for group travelers.</p>
              </div>
            </div>

            {/* Card 4: 2 Bedroom Apartment */}
            <div className="group p-10 flex flex-col items-center text-center gap-6 hover:bg-white transition-colors duration-500">
              <div className="w-14 h-14 text-[#1a1a1a]">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <rect x="10" y="8" width="28" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M10 20h28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M20 20v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M28 20v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M20 14h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-light">2 Bedroom Apartment</h3>
                <p className="text-sm text-[#1a1a1a]/70">Serviced two-bedroom apartment ideal for families and long stays.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-24 bg-white text-[#1a1a1a]">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Left Column */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-8"
            >
              <div className="flex items-center gap-4">
                <div className="border border-[#1a1a1a]/20 rounded-full px-6 py-2 w-fit">
                  <span className="text-xs font-medium tracking-[0.2em] uppercase">ABOUT US</span>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/685a33f2b40f4e2468361b0a_97cd2d02eb98a6cb32d2b23c71d0e9d6_About%20Hotel%20Two.webp" 
                  alt="About Hotel" 
                  className="object-cover w-full h-full"
                />
              </div>
              <p className="text-lg md:text-xl font-light leading-relaxed text-[#1a1a1a]/80">
                Situated in the heart of the city, our hotel blends modern style with warm hospitality. From elegant rooms to personalized service, we’re here to make every stay comfortable, memorable, and uniquely yours.
              </p>
            </motion.div>

            {/* Right Column */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col justify-between gap-12"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1]">
                Step inside our story — a downtown haven crafted with heart, where every stay is defined by comfort, care, and timeless hospitality
              </h2>
              <div>
                <Link href="/about" className="inline-block border border-[#1a1a1a] text-[#1a1a1a] px-8 py-4 text-sm font-medium tracking-wider hover:bg-[#1a1a1a] hover:text-white transition-colors uppercase">
                  Learn More
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section className="py-24 bg-[#3A3C30] text-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="border border-white/20 rounded-full px-6 py-2 w-fit">
                  <span className="text-xs font-medium tracking-[0.2em] uppercase text-white">ROOMS</span>
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] text-white">
                Elegant Guest Rooms
              </h2>
            </div>
            <Link href="/rooms" className="inline-block bg-white text-[#1a1a1a] px-8 py-4 text-sm font-medium tracking-wider hover:bg-white/90 transition-colors uppercase">
              View More
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <RoomCard
                  title="Luxury Penthouse"
                  price="$ 500.00 USD"
                  image="https://cdn.prod.website-files.com/6858e240b12b3a08696a93ee/6889bdc3a3e6fc4fda3b445c_Room%20Two.webp"
                  guests={3}
                  href="/product/luxury-penthouse"
                />
              </CarouselItem>
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <RoomCard
                  title="Skyline Suite"
                  price="$ 230.00 USD"
                  image="https://cdn.prod.website-files.com/6858e240b12b3a08696a93ee/6863a684a3f2fb5e2638a2c3_Home%20Banner%20Card%20Image.webp"
                  guests={4}
                  href="/product/skyline-suite"
                />
              </CarouselItem>
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <RoomCard
                  title="Luxury Retreat"
                  price="$ 300.00 USD"
                  image="https://cdn.prod.website-files.com/6858e240b12b3a08696a93ee/6863a253402f5be0df3902ef_Room%20Image%20Two.webp"
                  guests={2}
                  href="/product/luxury-retreat"
                />
              </CarouselItem>
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <RoomCard
                  title="Premier Suite"
                  price="$ 450.00 USD"
                  image="https://cdn.prod.website-files.com/6858e240b12b3a08696a93ee/6863a5bea0c49359d75f989b_Room%20Image%20Four.webp"
                  guests={3}
                  href="/product/premier-suite"
                />
              </CarouselItem>
            </CarouselContent>
            <div className="flex justify-end gap-4 mt-12">
               <CarouselPrevious className="static translate-y-0 translate-x-0 border-white/20 text-white hover:bg-white hover:text-[#383C32]">
                 <svg viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                   <path d="M17.6058 9.09236C17.9766 9.31406 18.212 9.61753 18.3546 10.0237C18.4668 10.5043 18.4381 10.8874 18.2184 11.3296C17.6777 12.0365 16.9805 12.6476 16.3516 13.2744C16.233 13.3928 16.1145 13.5112 15.996 13.6296C15.6862 13.9392 15.3762 14.2485 15.0661 14.5578C14.7488 14.8743 14.4318 15.191 14.1148 15.5077C13.4942 16.1275 12.8734 16.7471 12.2525 17.3665C12.3877 17.3667 12.3877 17.3667 12.5256 17.3668C14.6664 17.3694 16.8071 17.3734 18.9479 17.3791C19.2115 17.3799 19.4752 17.3806 19.7388 17.3813C19.7913 17.3814 19.8438 17.3815 19.8979 17.3817C20.7471 17.3839 21.5962 17.3851 22.4454 17.3859C23.3172 17.3868 24.1889 17.3888 25.0607 17.3917C25.5983 17.3935 26.1359 17.3944 26.6736 17.3943C27.0863 17.3943 27.499 17.3958 27.9117 17.3978C28.0807 17.3984 28.2496 17.3986 28.4186 17.3982C28.6498 17.3977 28.8809 17.399 29.112 17.4007C29.1785 17.4001 29.245 17.3996 29.3135 17.399C29.8184 17.4055 30.3278 17.4987 30.7149 17.8459C31.0976 18.2628 31.1777 18.6555 31.1667 19.2125C31.1227 19.6369 30.9594 19.8932 30.6651 20.1941C30.1597 20.5343 29.7229 20.5939 29.1291 20.5909C29.0205 20.5916 29.0205 20.5916 28.9097 20.5923C28.668 20.5936 28.4264 20.5934 28.1848 20.5932C28.0111 20.5939 27.8375 20.5946 27.6639 20.5954C27.2906 20.597 26.9174 20.5979 26.5441 20.5982C26.0044 20.5987 25.4647 20.6003 24.925 20.6022C24.0493 20.6053 23.1736 20.6074 22.2979 20.609C21.4475 20.6104 20.5971 20.6124 19.7467 20.6149C19.668 20.6152 19.668 20.6152 19.5877 20.6154C19.3245 20.6162 19.0613 20.617 18.7981 20.6178C16.6162 20.6244 14.4344 20.6295 12.2525 20.6336C12.6962 21.0789 13.1402 21.5241 13.5843 21.9691C13.7906 22.1757 13.9968 22.3824 14.2029 22.5893C14.4021 22.7893 14.6016 22.9892 14.8011 23.1889C14.8768 23.2647 14.9525 23.3406 15.028 23.4166C15.4024 23.7928 15.7775 24.1647 16.1822 24.5086C16.3855 24.6838 16.5753 24.8725 16.7658 25.0614C16.8069 25.1021 16.8479 25.1427 16.8903 25.1847C16.9761 25.2698 17.0618 25.355 17.1474 25.4403C17.2776 25.5699 17.4085 25.6986 17.5395 25.8274C17.6235 25.9108 17.7073 25.9943 17.7912 26.0779C17.8299 26.1157 17.8686 26.1535 17.9084 26.1925C18.3192 26.6057 18.5521 27.0136 18.5846 27.6049C18.5596 28.0606 18.3958 28.4463 18.0631 28.7612C17.6183 29.0943 17.1786 29.1879 16.6312 29.143C15.9572 28.9365 15.4818 28.369 14.9986 27.885C14.9114 27.7985 14.8242 27.712 14.737 27.6256C14.5013 27.3917 14.2662 27.1572 14.0314 26.9225C13.8844 26.7757 13.7374 26.6291 13.5902 26.4825C13.0764 25.9707 12.5632 25.4583 12.0505 24.9454C11.5732 24.4681 11.0948 23.9919 10.6158 23.5162C10.2038 23.107 9.79269 22.6971 9.3822 22.2864C9.13733 22.0415 8.89215 21.7969 8.64613 21.5532C8.41485 21.324 8.18462 21.0937 7.95515 20.8627C7.87097 20.7783 7.78643 20.6943 7.7015 20.6107C7.21233 20.1284 6.81663 19.7355 6.771 19.0103C6.77814 18.9556 6.78528 18.901 6.79264 18.8447C6.79868 18.7895 6.80472 18.7343 6.81095 18.6774C6.91477 18.2641 7.13043 17.9874 7.42716 17.6899C7.46325 17.6534 7.49933 17.617 7.53651 17.5794C7.65687 17.458 7.77798 17.3374 7.89911 17.2168C7.98584 17.1296 8.07253 17.0425 8.15918 16.9552C8.3942 16.7189 8.62991 16.4833 8.86577 16.2479C9.06277 16.0511 9.25944 15.854 9.45611 15.6569C9.92013 15.1919 10.3847 14.7274 10.8496 14.2633C11.329 13.7847 11.8074 13.3053 12.2854 12.8254C12.6961 12.4131 13.1074 12.0014 13.5191 11.59C13.7649 11.3445 14.0105 11.0988 14.2555 10.8525C14.4859 10.621 14.7171 10.3901 14.9487 10.1598C15.0335 10.0753 15.1181 9.99052 15.2024 9.90549C15.3177 9.78922 15.4339 9.67386 15.5503 9.55869C15.615 9.49397 15.6798 9.42925 15.7465 9.36257C16.2694 8.93298 16.9753 8.82006 17.6058 9.09236Z" fill="currentColor"></path>
                 </svg>
               </CarouselPrevious>
               <CarouselNext className="static translate-y-0 translate-x-0 border-white/20 text-white hover:bg-white hover:text-[#383C32]">
                 <svg viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                   <path d="M20.3942 9.09236C20.0234 9.31406 19.788 9.61753 19.6454 10.0237C19.5332 10.5043 19.5619 10.8874 19.7816 11.3296C20.3223 12.0365 21.0195 12.6476 21.6484 13.2744C21.767 13.3928 21.8855 13.5112 22.004 13.6296C22.3138 13.9392 22.6238 14.2485 22.9339 14.5578C23.2512 14.8743 23.5682 15.191 23.8852 15.5077C24.5058 16.1275 25.1266 16.7471 25.7475 17.3665C25.6123 17.3667 25.6123 17.3667 25.4744 17.3668C23.3336 17.3694 21.1929 17.3734 19.0521 17.3791C18.7885 17.3799 18.5248 17.3806 18.2612 17.3813C18.2087 17.3814 18.1562 17.3815 18.1021 17.3817C17.2529 17.3839 16.4038 17.3851 15.5546 17.3859C14.6828 17.3868 13.8111 17.3888 12.9393 17.3917C12.4017 17.3935 11.8641 17.3944 11.3264 17.3943C10.9137 17.3943 10.501 17.3958 10.0883 17.3978C9.91933 17.3984 9.75036 17.3986 9.58139 17.3982C9.35022 17.3977 9.11911 17.399 8.88795 17.4007C8.82149 17.4001 8.75502 17.3996 8.68654 17.399C8.18155 17.4055 7.67216 17.4987 7.28509 17.8459C6.90239 18.2628 6.82231 18.6555 6.83326 19.2125C6.87735 19.6369 7.04065 19.8932 7.33486 20.1941C7.8403 20.5343 8.27712 20.5939 8.87087 20.5909C8.97949 20.5916 8.97949 20.5916 9.0903 20.5923C9.33195 20.5936 9.57358 20.5934 9.81524 20.5932C9.98886 20.5939 10.1625 20.5946 10.3361 20.5954C10.7094 20.597 11.0826 20.5979 11.4559 20.5982C11.9956 20.5987 12.5353 20.6003 13.075 20.6022C13.9507 20.6053 14.8264 20.6074 15.7021 20.609C16.5525 20.6104 17.4029 20.6124 18.2533 20.6149C18.332 20.6152 18.332 20.6152 18.4123 20.6154C18.6755 20.6162 18.9387 20.617 19.2019 20.6178C21.3838 20.6244 23.5656 20.6295 25.7475 20.6336C25.3038 21.0789 24.8598 21.5241 24.4157 21.9691C24.2094 22.1757 24.0032 22.3824 23.7971 22.5893C23.5979 22.7893 23.3984 22.9892 23.1989 23.1889C23.1232 23.2647 23.0475 23.3406 22.972 23.4166C22.5976 23.7928 22.2225 24.1647 21.8178 24.5086C21.6145 24.6838 21.4247 24.8725 21.2342 25.0614C21.1931 25.1021 21.1521 25.1427 21.1097 25.1847C21.0239 25.2698 20.9382 25.355 20.8526 25.4403C20.7224 25.5699 20.5915 25.6986 20.4605 25.8274C20.3765 25.9108 20.2927 25.9943 20.2088 26.0779C20.1701 26.1157 20.1314 26.1535 20.0916 26.1925C19.6808 26.6057 19.4479 27.0136 19.4154 27.6049C19.4404 28.0606 19.6042 28.4463 19.9369 28.7612C20.3817 29.0943 20.8214 29.1879 21.3688 29.143C22.0428 28.9365 22.5182 28.369 23.0014 27.885C23.0886 27.7985 23.1758 27.712 23.263 27.6256C23.4987 27.3917 23.7338 27.1572 23.9686 26.9225C24.1156 26.7757 24.2626 26.6291 24.4098 26.4825C24.9236 25.9707 25.4368 25.4583 25.9495 24.9454C26.4268 24.4681 26.9052 23.9919 27.3842 23.5162C27.7962 23.107 28.2073 22.6971 28.6178 22.2864C28.8627 22.0415 29.1079 21.7969 29.3539 21.5532C29.5852 21.324 29.8154 21.0937 30.0449 20.8627C30.129 20.7783 30.2136 20.6943 30.2985 20.6107C30.7877 20.1284 31.1834 19.7355 31.229 19.0103C31.2219 18.9556 31.2147 18.901 31.2074 18.8447C31.2013 18.7895 31.1953 18.7343 31.1891 18.6774C31.0852 18.2641 30.8696 17.9874 30.5728 17.6899C30.5368 17.6534 30.5007 17.617 30.4635 17.5794C30.3431 17.458 30.222 17.3374 30.1009 17.2168C30.0142 17.1296 29.9275 17.0425 29.8408 16.9552C29.6058 16.7189 29.3701 16.4833 29.1342 16.2479C28.9372 16.0511 28.7406 15.854 28.5439 15.6569C28.0799 15.1919 27.6153 14.7274 27.1504 14.2633C26.671 13.7847 26.1926 13.3053 25.7146 12.8254C25.3039 12.4131 24.8926 12.0014 24.4809 11.59C24.2351 11.3445 23.9895 11.0988 23.7445 10.8525C23.5141 10.621 23.2829 10.3901 23.0513 10.1598C22.9665 10.0753 22.8819 9.99052 22.7976 9.90549C22.6823 9.78922 22.5661 9.67386 22.4497 9.55869C22.385 9.49397 22.3202 9.42925 22.2535 9.36257C21.7306 8.93298 21.0247 8.82006 20.3942 9.09236Z" fill="currentColor"></path>
                 </svg>
               </CarouselNext>
            </div>
          </Carousel>
          </motion.div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="bg-[#F7F4EC] text-[#1a1a1a] py-24">
        <div className="max-w-[1440px] mx-auto px-6 space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center gap-4"
          >
            <div className="border border-[#1a1a1a]/20 rounded-full px-6 py-2 text-xs font-medium tracking-[0.2em] uppercase">
              Amenities
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light">Your Stay Includes</h2>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr_0.9fr] items-stretch">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-[#DFE8C6] rounded-[32px] p-8 flex flex-col gap-6"
            >
              <h4 className="text-2xl font-light leading-snug">
                Everything you need for a comfortable and memorable stay.
              </h4>
              <div className="space-y-4">
                {amenitiesList.map((amenity) => (
                  <div
                    key={amenity.title}
                    className="flex items-center justify-between rounded-2xl bg-white/70 px-4 py-4 gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-[#1a1a1a]" aria-hidden="true">
                        {amenity.icon}
                      </span>
                      <p className="text-lg font-medium text-[#1a1a1a]">{amenity.title}</p>
                    </div>
                    <span className="text-[#1a1a1a] hidden sm:inline-flex" aria-hidden="true">
                      {AMENITY_TICK}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="rounded-[32px] overflow-hidden shadow-2xl min-h-[420px]"
            >
              <img
                src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/685a6c4619078c3330f1d760_4d05a704624e728903deedb48357b981_Include%20Image.webp"
                alt="Arriving guest with luggage"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-[#4D533A] text-white rounded-[32px] p-8 flex flex-col justify-between gap-8"
            >
              <div className="space-y-6">
                <p className="text-xs font-medium tracking-[0.3em] uppercase text-white/70">Amenities</p>
                <h3 className="text-3xl md:text-4xl font-light leading-snug">
                  Curated Comforts for Your Stay
                </h3>
                <p className="text-white/80 text-lg">
                  From plush in-room amenities to personalized touches, every element of your stay is thoughtfully curated to offer unmatched comfort.
                </p>
              </div>
              <Link
                href="/rooms"
                className="inline-flex items-center justify-center rounded-full bg-white text-[#1a1a1a] px-8 py-3 text-sm font-semibold tracking-[0.2em] uppercase hover:bg-white/90 transition-colors"
              >
                Book Now
              </Link>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {amenityHighlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 * index }}
              >
              <Link
                href={highlight.href}
                className="relative group rounded-[32px] overflow-hidden min-h-[300px] block h-full"
              >
                <img
                  src={highlight.image}
                  alt={highlight.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                  <h5 className="text-3xl md:text-4xl font-light text-white">{highlight.title}</h5>
                  <div className="flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 border border-white/40 text-white text-sm uppercase tracking-[0.4em]">
                    <span>View</span>
                    <span aria-hidden className="tracking-normal">→</span>
                  </div>
                </div>
              </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-[#3A3C30] text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="border border-white/20 rounded-full px-6 py-2 w-fit">
                  <span className="text-xs font-medium tracking-[0.2em] uppercase text-white">GALLERY</span>
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1]">
                A Visual Journey
              </h2>
            </div>
            <Link href="/gallery" className="group flex items-center gap-4 text-sm font-medium tracking-wider uppercase hover:text-white/70 transition-colors">
              View All Photos
              <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[800px] md:h-[600px]">
            {/* Main Large Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop" 
                alt="Hotel Lobby" 
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                <p className="text-lg font-light tracking-wide">The Grand Lobby</p>
              </div>
            </motion.div>

            {/* Top Right Small 1 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" 
                alt="Cocktail Detail" 
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
            </motion.div>

            {/* Top Right Small 2 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop" 
                alt="Room Interior" 
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
            </motion.div>

            {/* Bottom Wide */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="md:col-span-2 md:row-span-1 relative group overflow-hidden rounded-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1571896349842-6e5c48dc52e3?q=80&w=2080&auto=format&fit=crop" 
                alt="Poolside" 
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                <p className="text-lg font-light tracking-wide">Infinity Pool</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#F7F4EC] text-[#1a1a1a] py-24">
        <div className="max-w-[1440px] mx-auto px-6 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 border border-[#1a1a1a]/20 rounded-full px-6 py-2 text-xs font-medium tracking-[0.35em] uppercase">
              Reserve
              <span aria-hidden>•</span>
              Luxury Stay
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
              Reserve Your Luxury Stay Today
            </h2>
            <p className="text-lg text-[#1a1a1a]/80 max-w-2xl">
              Experience exceptional comfort, curated service, and timeless design in the heart of our oasis. Every suite is thoughtfully staged with bespoke details and seamless hospitality.
            </p>
            <div className="flex flex-wrap gap-10">
              {ctaStats.map((stat) => (
                <div key={stat.label} className="space-y-1 min-w-[120px]">
                  <p className="text-4xl font-light">{stat.value}</p>
                  <p className="text-xs tracking-[0.3em] uppercase text-[#3A3C30]">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#1a1a1a] px-8 py-3 text-sm font-semibold tracking-[0.3em] uppercase hover:bg-[#1a1a1a] hover:text-white transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/rooms"
                className="inline-flex items-center justify-center rounded-full bg-[#3A3C30] text-white px-8 py-3 text-sm font-semibold tracking-[0.3em] uppercase hover:bg-[#2B2D24] transition-colors"
              >
                Book A Suite
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative grid grid-cols-2 gap-6"
          >
            <div className="col-span-2 relative rounded-[32px] overflow-hidden h-80">
              <img
                src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/685b9885e6c4bf10de8fc245_Cta%20One.webp"
                alt="Modern lobby with warm lighting"
                className="w-full h-full object-cover scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 border border-white/50" aria-hidden></div>
            </div>
            <div className="rounded-[28px] overflow-hidden h-64 translate-y-6">
              <img
                src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/685b9886c0aa884d2c4ef48a_Cta%20Two.webp"
                alt="Guest suite seating"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="rounded-[28px] overflow-hidden h-72 -translate-y-4">
              <img
                src="https://cdn.prod.website-files.com/6857798989c7f56da20ea0a5/685b98866e92e53247a2aa42_Cta%20Three.webp"
                alt="Chef plating fine dining"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -right-6 bottom-6 bg-white rounded-3xl px-8 py-6 shadow-2xl text-[#1a1a1a]">
              <p className="text-sm uppercase tracking-[0.4em] text-[#3A3C30]">Signature</p>
              <p className="text-2xl font-light">Tailored Itineraries</p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>

    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-[#0B0B0A] text-white"
    >
      <div className="border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 py-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="text-2xl font-semibold tracking-[0.4em] uppercase">Ocealis</span>
            <span className="text-sm uppercase tracking-[0.4em] text-white/60">Resort</span>
          </Link>
          <p className="text-lg text-white/80 max-w-2xl">
            Experience comfort, elegance, and unforgettable moments at Ocealis Resort. Your perfect getaway awaits.
          </p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 py-16 space-y-16">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12">
          <div className="grid sm:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h5 className="text-sm uppercase tracking-[0.4em] text-white/60">Pages</h5>
              <div className="space-y-3">
                {footerNavigation.primary.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center justify-between rounded-full border border-white/15 px-5 py-3 text-sm uppercase tracking-[0.3em] text-white/80 hover:bg-white hover:text-[#0B0B0A] transition-colors"
                  >
                    {item.label}
                    <span aria-hidden className="text-xs transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h5 className="text-sm uppercase tracking-[0.4em] text-white/60">Other Pages</h5>
              <div className="space-y-3">
                {footerNavigation.secondary.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center justify-between rounded-full border border-white/15 px-5 py-3 text-sm uppercase tracking-[0.3em] text-white/80 hover:bg-white hover:text-[#0B0B0A] transition-colors"
                  >
                    {item.label}
                    <span aria-hidden className="text-xs transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 space-y-8">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Visit Us</p>
              <p className="text-lg text-white/80">
                456 Sunset Lagoon Rd, Phuket 83100, Canada
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Call</p>
              <a href="tel:+66987654321" className="text-2xl font-light hover:text-white">
                +66 98 765 4321
              </a>
            </div>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Email</p>
              <a href="mailto:reservations@ocealis.com" className="text-lg text-white/80 hover:text-white">
                reservations@ocealis.com
              </a>
            </div>
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Social</p>
              <div className="flex gap-4 flex-wrap">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 hover:bg-white hover:text-[#0B0B0A] transition-colors"
                  >
                    {social.icon}
                    <span>{social.label}</span>
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/rooms"
              className="inline-flex items-center justify-center rounded-full bg-white text-[#0B0B0A] px-8 py-3 text-sm font-semibold tracking-[0.3em] uppercase hover:bg-white/90 transition-colors"
            >
              Book Now
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3">
            <p className="text-sm text-white/60">
              &copy; {currentYear} Lunista | Designed by Arc AI - Powered by Next.js
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-white/70">
            {footerNavigation.utility.map((item) => (
              <Link key={item.label} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
    </>
  );
}
