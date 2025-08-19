import { useRef, useState, useEffect } from "react";

import { Link } from "react-router-dom";
import formatDuration from "../../../../utils/formatDuration";
import formatTimeAgo from "../../../../utils/formatTimeAgo";

const VIEW_FORMATTER = new Intl.NumberFormat(undefined, {
  notation: "compact",
});

const VideoGridItem = ({
  id,
  title,
  channel,
  views,
  postedAt,
  duration,
  thumbnailUrl,
  videoUrl,
}: VideoGridItemProps) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current == null) return;
    if (isVideoPlaying) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  }, [isVideoPlaying]);

  return (
    <div
      className="flex flex-col gap-2"
      onMouseEnter={() => setIsVideoPlaying(true)}
      onMouseLeave={() => setIsVideoPlaying(false)}
    >
      <Link to={`/watch?v=${id}`} className="relative aspect-video">
        <img
          src={thumbnailUrl}
          alt="video thumbnail"
          className={`block w-full h-full object-cover transition-[border-radius] duration-200 delay-200 shadow-md shadow-black/40 ${
            isVideoPlaying ? "rounded-none" : "rounded-xl"
          }`}
        />
        <div className="absolute bottom-1 right-1 bg-dark-hover text-hover text-sm px-0.5 rounded">
          {formatDuration(duration)}
        </div>
        <video
          className={`${
            isVideoPlaying ? "opacity-100 delay-200" : "opacity-0"
          } block h-full object-cover absolute inset-0 transition-opacity duration-200`}
          ref={videoRef}
          muted
          playsInline
          src={videoUrl}
        ></video>
      </Link>
      <div className="flex gap-2">
        <Link to={`/@${channel.id}`} className="flex-shrink-0">
          <img
            className="w-12 h-12 rounded-full outline-1 hover:scale-110  duration-300 ease-in-out shadow-md shadow-black outline-offset-1 outline-green-400 "
            src={channel.profileUrl}
            alt="Profile Image"
          />
        </Link>

        <div className="flex flex-col">
          <Link to={`/watch?v=${id}`} className="font-semibold">
            {title}
          </Link>

          <Link to={`/@${channel.id}`} className="text-dark-hover text-sm ">
            {channel.name}
          </Link>
        </div>
        <div className="text-dark-hover text-sm">
          {VIEW_FORMATTER.format(views)} Views • {formatTimeAgo(postedAt)}
        </div>
      </div>
    </div>
  );
};

export default VideoGridItem;
