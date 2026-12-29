/** The app's launcher icon: an open book with a spark above it. */
export function PageLumeMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="18 18 72 72" aria-hidden="true" className={className}>
      <rect x="18" y="18" width="72" height="72" rx="17" fill="#1F3A3D" />
      <path fill="#F4C95D" d="M54,27 L57,37 L67,40 L57,43 L54,53 L51,43 L41,40 L51,37 Z" />
      <path fill="#F7F1E3" d="M29,52 C38,49 47,51 52.5,57 L52.5,79 C46,74 38,73 29,75 Z" />
      <path fill="#F7F1E3" d="M79,52 C70,49 61,51 55.5,57 L55.5,79 C62,74 70,73 79,75 Z" />
    </svg>
  );
}
