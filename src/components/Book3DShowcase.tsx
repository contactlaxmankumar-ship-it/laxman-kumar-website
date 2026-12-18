import { motion } from "framer-motion";

interface Book3DShowcaseProps {
  title: string;
  author: string;
  coverUrl?: string | null | undefined;
}

export function Book3DShowcase({ title, author, coverUrl }: Book3DShowcaseProps) {
  return (
    <div className="relative flex items-center justify-center py-6 [perspective:1400px]">
      <motion.div
        whileHover={{ rotateY: -8, rotateX: 3, scale: 1.03 }}
        initial={{ rotateY: -18, rotateX: 4 }}
        transition={{ type: "spring", stiffness: 160, damping: 20 }}
        className="relative w-64 sm:w-72 aspect-[2/3] [transform-style:preserve-3d] shadow-2xl shadow-background"
      >
        {/* Book spine */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-surface via-card to-surface border-y border-l border-primary/30 origin-left [transform:rotateY(-90deg)_translateX(-28px)] flex items-center justify-center"
        >
          <span className="text-[10px] uppercase tracking-[0.28em] text-primary [writing-mode:vertical-rl] rotate-180">
            {title}
          </span>
        </div>

        {/* Book front cover */}
        <div className="relative w-full h-full rounded-r-md overflow-hidden border border-primary/35 bg-gradient-to-br from-card via-surface to-background flex flex-col justify-between p-7">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={`${title} by ${author}`}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <>
              <div className="border-t border-primary/40 pt-4">
                <p className="text-[10px] uppercase tracking-[0.28em] text-primary">
                  The Insight Room Writes
                </p>
              </div>
              <div className="space-y-3 my-auto">
                <h3 className="font-serif text-3xl sm:text-4xl leading-tight gold-text-gradient font-semibold">
                  {title}
                </h3>
                <div className="w-12 h-px bg-primary/60" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Questions, challenges &amp; possibilities that shape life after 21.
                </p>
              </div>
              <div className="border-t border-border pt-4 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.22em] text-foreground">{author}</span>
              </div>
            </>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-foreground/[0.03] to-foreground/[0.08] pointer-events-none"
          />
        </div>
      </motion.div>
    </div>
  );
}