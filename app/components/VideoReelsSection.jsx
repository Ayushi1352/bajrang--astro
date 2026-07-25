"use client";
import React, { useRef, useEffect } from 'react';

const videos = [
  {
    id: 1,
    src: "https://res.cloudinary.com/duqjiaiwk/video/upload/v1784789058/instagram_1784787925066_720p_auyqe6.mp4",
    poster: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784792441/jyotish_ru3tmo.jpg"
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/duqjiaiwk/video/upload/v1784789049/instagram_1784788015560_720p_ied3ya.mp4",
    poster: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784792906/mangal_1st_house_hsfuoo.jpg"
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/duqjiaiwk/video/upload/v1784789050/instagram_1784788027278_720p_mnf8cy.mp4",
    poster: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784792703/mangal_7th_or_8th_vzax5a.jpg"
  },
  {
    id: 4,
    src: "https://res.cloudinary.com/duqjiaiwk/video/upload/v1784789058/instagram_1784788048222_720p_gramaf.mp4",
    poster: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784792291/mangal_thumbnail_zz0gok.jpg"
  },
  {
    id: 5,
    src: "https://res.cloudinary.com/duqjiaiwk/video/upload/v1784789056/instagram_1784787956314_720p_zfn4v3.mp4",
    poster: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784793612/negativity_kucw0z.png"
  },
  {
    id: 6,
    src: "https://res.cloudinary.com/duqjiaiwk/video/upload/v1784789062/instagram_1784787976539_720p_nctcg6.mp4",
    poster: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784792122/nind_na_aana_q9xvat.jpg"
  },
];

export default function VideoReelsSection() {
  const scrollRef = useRef(null);
  const videoRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Pause the video and reset it if it goes out of the viewport
          if (!entry.isIntersecting) {
            const videoElement = entry.target;
            // Only pause and reload if the video is currently playing or has been played
            if (!videoElement.paused || videoElement.currentTime > 0) {
              videoElement.pause();
              videoElement.currentTime = 0;
              videoElement.load();
            }
          }
        });
      },
      { threshold: 0.1 } // Triggers when less than 10% of the video is visible
    );

    const currentVideos = videoRefs.current;
    currentVideos.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      currentVideos.forEach((video) => {
        if (video) observer.unobserve(video);
      });
    };
  }, []);

  const handlePlay = (index) => {
    videoRefs.current.forEach((video, i) => {
      if (i === index && video) {
        // Unmute the video automatically when user plays it
        video.muted = false;
      } else if (i !== index && video) {
        // Only pause and reload if the video is playing or has been played
        if (!video.paused || video.currentTime > 0) {
          video.pause();
          video.currentTime = 0;
          video.load();
        }
      }
    });
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      // Scroll by roughly one item width + gap
      const scrollAmount = window.innerWidth < 768 ? 300 : 344;
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="max-w-[1720px] mx-auto px-[20px] xl:px-[90px] py-14 overflow-hidden w-full bg-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <h2 className="text-4xl font-semibold text-[#E57661]">
            Watch Our Highlights
          </h2>

        </div>
        <div className="hidden md:flex gap-4">
          <button
            onClick={() => scroll('left')}
            className="w-12 h-12 rounded-full border-2 border-[#E57661] flex items-center justify-center text-[#E57661] hover:bg-[#E57661] hover:text-white transition-all shadow-sm"
            aria-label="Scroll left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-12 h-12 rounded-full border-2 border-[#E57661] flex items-center justify-center text-[#E57661] hover:bg-[#E57661] hover:text-white transition-all shadow-sm"
            aria-label="Scroll right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Video Container */}
      <div
        ref={scrollRef}
        className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar pb-6 snap-x snap-mandatory"
      >
        {videos.map((video, index) => (
          <div
            key={video.id}
            className="h-[65vh] min-h-[350px] max-h-[550px] w-auto aspect-[9/16] rounded-2xl overflow-hidden shadow-lg snap-center relative bg-black group shrink-0"
          >
            <video
              ref={(el) => (videoRefs.current[index] = el)}
              src={video.src}
              poster={video.poster}
              className="w-full h-full object-cover transition-opacity duration-300"
              controls
              playsInline
              muted
              defaultMuted
              preload="metadata"
              onPlay={() => handlePlay(index)}
            />
            {/* Optional overlay for aesthetic purposes when video is paused/unplayed (can be hidden if native controls are preferred) */}
          </div>
        ))}
      </div>
    </section>
  );
}
