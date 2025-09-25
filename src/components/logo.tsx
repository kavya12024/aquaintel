import { Droplet } from 'lucide-react';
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
        <Droplet size={18} />
      </div>
      AquaIntel
    </div>
  );
}
