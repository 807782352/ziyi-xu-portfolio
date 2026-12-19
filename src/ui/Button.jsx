import { Link } from "react-router-dom";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS = {
  primary: "bg-orange-400 text-ink-950 hover:bg-orange-300",
  secondary: "border border-white/15 text-zinc-100 hover:border-white/40 hover:bg-white/5",
  ghost: "px-0 py-0 text-zinc-300 hover:text-orange-300",
};

const cx = (...c) => c.filter(Boolean).join(" ");

/**
 * - `to`   → internal route (react-router Link)
 * - `href` → external link, opens in a new tab
 * - neither → <button>
 */
export default function Button({
  variant = "primary",
  to,
  href,
  className,
  children,
  htmlType = "button",
  ...rest
}) {
  const classes = cx(BASE, VARIANTS[variant], className);

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type={htmlType} className={classes} {...rest}>
      {children}
    </button>
  );
}
