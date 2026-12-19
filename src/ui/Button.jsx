const BASE_COLOR_STYLE = "yellow-red rounded-full font-bold cursor-pointer";

const BASE_ARROW_STYLE =
  "cursor-pointer material-symbols-outlined rounded-full bg-inherit p-1 text-[40px] text-slate-100 shadow hover:bg-gray-900";

const DISABLED_STYLE = "cursor-not-allowed opacity-50 pointer-events-none";

const VARIANTS = {
  "primary-full": {
    outer: "mr-4 mb-4 w-full px-6 py-3 text-black sm:mb-0 sm:py-0",
  },
  "primary-slate-800": {
    outer: "inline-block rounded-lg px-5 py-3 text-slate-800 sm:mb-0",
  },
  "horrow-full": {
    outer: "mr-4 w-full px-1 py-1 text-white",
    inner: "block rounded-full bg-black px-5 py-2",
  },
  "horrow-slate-800": {
    outer: "w-fit rounded-lg px-1 py-1 text-white",
    inner: "block rounded-lg bg-slate-800 px-4 py-2",
  },
};

const cx = (...classes) => classes.filter(Boolean).join(" ");

/**
 * Renders a styled <button>, or an <a> when `href` is given
 * (so links never end up nested inside buttons).
 */
export default function Button({
  type,
  children,
  onClick,
  addClass,
  href,
  download,
  newTab = false,
  disabled = false,
  htmlType = "button",
}) {
  if (type === "left" || type === "right") {
    return (
      <span className={BASE_ARROW_STYLE} aria-hidden="true">
        {type === "left" ? "chevron_left" : "chevron_right"}
      </span>
    );
  }

  const variant = VARIANTS[type];
  if (!variant) return null;

  const className = cx(
    BASE_COLOR_STYLE,
    variant.outer,
    disabled && DISABLED_STYLE,
    addClass,
  );
  const content = variant.inner ? (
    <span className={variant.inner}>{children}</span>
  ) : (
    children
  );

  if (href !== undefined) {
    if (disabled || !href) {
      return (
        <span className={cx(className, DISABLED_STYLE)} aria-disabled="true">
          {content}
        </span>
      );
    }
    return (
      <a
        className={cx(className, "text-center")}
        href={href}
        download={download}
        onClick={onClick}
        {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={htmlType}
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
}
