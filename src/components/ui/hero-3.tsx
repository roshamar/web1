import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, PhoneCallIcon } from "lucide-react";

export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-5xl overflow-hidden pt-16 relative">
      {/* Background radial shade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 size-full overflow-hidden pointer-events-none -z-10"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(20% 80% at 20% 0%, hsl(var(--primary) / 0.12), transparent)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex max-w-2xl flex-col gap-5 px-4">
        {/* Announcement badge */}
        <a
          className={cn(
            'group flex w-fit items-center gap-3 rounded-full border p-1 shadow-sm backdrop-blur-md transition-all duration-500',
            'animate-in fade-in'
          )}
          style={{
            borderColor: 'hsl(var(--primary) / 0.2)',
            backgroundColor: 'hsl(var(--card) / 0.5)',
            animationDelay: '0ms',
            animationDuration: '600ms',
          }}
          href="#link"
        >
          <div
            className="rounded-full px-2 py-0.5"
            style={{ backgroundColor: 'hsl(var(--primary))' }}
          >
            <p className="font-mono text-xs font-semibold text-primary-foreground">NOW</p>
          </div>
          <span className="text-xs font-medium text-foreground">accepting new client projects</span>
          <span className="block h-4 w-[1px] bg-border" />
          <div className="pr-2 text-primary">
            <ArrowRightIcon className="size-3 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </a>

        {/* Heading */}
        <h1
          className={cn(
            'text-balance font-medium text-4xl text-foreground leading-tight md:text-5xl lg:text-6xl',
            'animate-in fade-in'
          )}
          style={{ animationDelay: '150ms', animationDuration: '700ms' }}
        >
          Building Digital Experiences That Drive Growth
        </h1>

        {/* Subheading */}
        <p
          className={cn(
            'text-muted-foreground text-base tracking-wide sm:text-lg md:text-xl',
            'animate-in fade-in'
          )}
          style={{ animationDelay: '300ms', animationDuration: '700ms' }}
        >
          We help brands scale faster through design, development{' '}
          <br className="hidden sm:block" />
          and strategic execution.
        </p>

        {/* CTAs */}
        <div
          className="flex w-fit items-center justify-center gap-3 pt-4 animate-in fade-in"
          style={{ animationDelay: '500ms', animationDuration: '700ms' }}
        >
          <Button
            variant="outline"
            style={{
              borderColor: 'hsl(var(--primary) / 0.2)',
            }}
            className="hover:text-primary"
          >
            <PhoneCallIcon className="size-4 mr-2" /> Book a Call
          </Button>
          <Button
            style={{
              boxShadow: '0 4px 32px 0 hsl(var(--primary) / 0.25)',
            }}
          >
            Get started <ArrowRightIcon className="size-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Hero image */}
      <div className="relative mt-12 sm:mt-16 md:mt-24 px-4 sm:px-0">
        {/* Glow behind image */}
        <div
          className="absolute inset-0 -translate-y-1/4 scale-110 rounded-full -z-10"
          style={{
            background:
              'radial-gradient(ellipse at center, hsl(var(--primary) / 0.15), transparent, transparent)',
            filter: 'blur(60px)',
          }}
        />

        <div
          className={cn(
            'relative mx-auto max-w-5xl overflow-hidden rounded-xl border border-border p-2 shadow-2xl backdrop-blur-sm animate-in fade-in'
          )}
          style={{
            backgroundColor: 'hsl(var(--card) / 0.5)',
            boxShadow: '0 0 0 1px hsl(0 0% 100% / 0.08), 0 25px 60px -12px hsl(var(--primary) / 0.2)',
            animationDelay: '700ms',
            animationDuration: '1000ms',
          }}
        >
          {/* Dashboard screenshot */}
          <img
            alt="Dashboard UI"
            className="z-10 aspect-video w-full rounded-lg object-cover"
            height="1080"
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1920&auto=format&fit=crop"
            width="1920"
            style={{ filter: 'brightness(0.75) contrast(1.1) hue-rotate(220deg) saturate(1.4)' }}
          />
        </div>
      </div>
    </section>
  );
}
