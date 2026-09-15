"use client";

import { useRef, useState } from "react";
import Container from "@/components/Container";

interface VideoPlayerProps {
  src?: string;
  poster?: string;
}

export default function VideoPlayer({
  src = "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/showcase.mp4",
  poster,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };

  return (
    <Container>
      <div className="relative overflow-hidden md:h-[100vh] rounded-[20px]">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          onClick={togglePlay}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          className="h-full w-full object-cover"
        />

        {!playing && (
          <button
            onClick={togglePlay}
            aria-label="Play video"
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <img src="/playbtn.svg" alt="" className="h-45 w-45 max-md:h-24 max-md:w-24" />
          </button>
        )}
      </div>
    </Container>
  );
}
