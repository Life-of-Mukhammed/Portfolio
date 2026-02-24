export function NextjsLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      className={className}
    >
      <circle cx="64" cy="64" r="64" fill="black" />
      <path
        d="M84.38 32H68.83v46.46L51.35 60.1V44.55h-8.4v38.9h8.4L70.4 61.8v20.65h8.23v-38.9h5.75v38.9h8.4V32h-8.4Z"
        fill="white"
      />
    </svg>
  );
}
