interface PhoneShotProps {
  /** File name under public/pagelume, without the size suffix. */
  name: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

/** A real PageLume screenshot (1080x2400, saved at 360 and 720 px wide) in a plain phone frame. */
export function PhoneShot({ name, alt, priority = false, className = "" }: PhoneShotProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[300px] overflow-hidden rounded-[34px] border-[7px] border-neutral-900 bg-neutral-900 shadow-xl dark:border-neutral-700 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, sizes are pre-built */}
      <img
        src={`/pagelume/${name}-1x.webp`}
        srcSet={`/pagelume/${name}-1x.webp 360w, /pagelume/${name}-2x.webp 720w`}
        sizes="300px"
        width={360}
        height={800}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="block h-auto w-full rounded-[27px]"
      />
    </div>
  );
}
