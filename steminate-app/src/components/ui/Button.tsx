import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useMagnetic } from "../../hooks/useMagnetic";

type Variant = "primary" | "secondary" | "accent";
type Size = "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
  magneticStrength?: number;
}

interface LinkProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: undefined;
  type?: undefined;
}

interface ButtonProps extends BaseProps {
  href?: undefined;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit";
}

type Props = LinkProps | ButtonProps;

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 rounded-full font-medium leading-none transition-[background-color,box-shadow,border-color,color] duration-500 ease-premium will-change-transform focus-visible:outline-none";

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-[15px]",
};

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-primary shadow-glow hover:bg-primary-glow hover:shadow-glow-strong [background-image:linear-gradient(120deg,#1F5FD1,#4D8DFF)]",
  secondary: "text-ink gradient-border hover:text-white hover:bg-white/[0.06]",
  accent:
    "text-white shadow-glow-red hover:brightness-110 [background-image:linear-gradient(120deg,#E03131,#FF4D4D)]",
};

export default function Button(props: Props) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
    withArrow = false,
    magneticStrength = 0.3,
  } = props;
  const { ref, handlers } = useMagnetic<HTMLElement>(magneticStrength);
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  const inner = (
    <span className="relative z-10 flex items-center gap-2">
      {children}
      {withArrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-500 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      )}
    </span>
  );

  if (props.href !== undefined) {
    const external = props.external;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={props.href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...handlers}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={cls}
      {...handlers}
    >
      {inner}
    </button>
  );
}
