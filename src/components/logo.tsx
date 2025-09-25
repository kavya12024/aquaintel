import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-lg font-bold font-headline text-primary',
        'group-data-[state=collapsed]:hidden',
        className
      )}
    >
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
          <circle cx="12" cy="12" r="1" />
          <path d="m12 13 1.5 2.5" />
          <path d="m12 11-1.5-2" />
          <path d="m10.5 14.5-2.5 1" />
          <path d="m15 11.5 2 .5" />
        </svg>
      </div>
      AquaIntel
    </div>
  );
}
