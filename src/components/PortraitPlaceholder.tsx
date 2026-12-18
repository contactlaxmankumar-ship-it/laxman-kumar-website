import { Camera } from "lucide-react";

interface PortraitPlaceholderProps {
  imageUrl?: string | null | undefined;
  alt: string;
  label?: string;
  className?: string;
}

export function PortraitPlaceholder({
  imageUrl,
  alt,
  label = "One Thought Can Change a Thousand Lives.",
  className = "",
}: PortraitPlaceholderProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-sm border border-primary/25 bg-gradient-to-b from-card via-surface to-background ${className}`}
    >
      {imageUrl ? (
        <img src={imageUrl} alt={alt} className="w-full h-full object-cover" loading="eager" />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-between p-8 text-center">
          <div className="w-full flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-primary/80">
            <span>LK · ARCHIVE</span>
            <span>EDITION 2026</span>
          </div>
          <div className="space-y-4 my-auto">
            <div className="w-16 h-16 mx-auto rounded-full border border-primary/35 bg-background/60 flex items-center justify-center text-primary">
              <Camera className="w-6 h-6" />
            </div>
            <p className="font-serif text-3xl sm:text-4xl tracking-[0.14em] gold-text-gradient">
              LAXMAN KUMAR
            </p>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
              {label}
            </p>
          </div>
          <div className="w-full border-t border-border pt-4 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Author · Creator · The Insight Room Writes
          </div>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-primary/15"
      />
    </div>
  );
}