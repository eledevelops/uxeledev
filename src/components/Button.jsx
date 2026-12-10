// The coral gradient call-to-action button (same look as uxele-ui's Button, variant "gradient").
// Hover and pressed gradients fade in over the default one (CSS can't animate between two gradients).
// Every other prop (onClick, disabled…) is passed straight to the <button>.
// The 404 page (plain HTML) has a copy of these classes on its "Back home" link.

const sizes = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

export default function Button({ children, className = "", type = "button", size = "md", ...buttonProps }) {
  return (
    <button
      type={type}
      className={`group relative isolate inline-flex items-center justify-center overflow-hidden rounded-lg border border-transparent bg-linear-to-r from-coral-500 to-coral-700 text-meta-bold whitespace-nowrap text-background transition-shadow duration-base ease-out enabled:hover:shadow-button disabled:cursor-not-allowed disabled:border-ring disabled:bg-none disabled:bg-muted disabled:text-disabled ${sizes[size] ?? sizes.md} ${className}`}
      {...buttonProps}>
      {/* Hover gradient: fades in over the default one */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-coral-600 to-coral-800 opacity-0 transition-opacity duration-base group-enabled:group-hover:opacity-100"
      />
      {/* Pressed gradient: fades in on top while the button is held down */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-coral-700 to-coral-900 opacity-0 transition-opacity duration-fast group-enabled:group-active:opacity-100"
      />
      {children}
    </button>
  );
}
