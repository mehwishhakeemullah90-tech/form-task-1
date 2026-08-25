import { CalendarIcon, IdIcon, ShieldCheckIcon, UserIcon } from "./Icons";
import { getInitials } from "../lib/validators";

/**
 * A stylised digital identity card.
 *
 * variant="preview" -> compact, used live inside the form as the user types
 * variant="full"    -> larger, used on the result page
 */
function UserCard({ name = "", age = "", nic = "", variant = "full", className = "" }) {
  const isPreview = variant === "preview";
  const displayName = name.trim() || "Your name";
  const displayAge = age || "--";
  const displayNic = nic || "XXXXX-XXXXXXX-X";

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-primary via-primary to-primary-dark text-white shadow-card ${
        isPreview ? "p-5 sm:p-6" : "p-6 sm:p-8"
      } ${className}`}
    >
      {/* fine security-pattern overlay */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="card-lines" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
            <line x1="0" y1="0" x2="0" y2="14" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#card-lines)" />
      </svg>

      {/* accent glow */}
      <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-accent">
          <ShieldCheckIcon className={isPreview ? "h-4 w-4" : "h-5 w-5"} />
          <span className={`font-display font-semibold uppercase tracking-[0.18em] text-white/80 ${isPreview ? "text-[10px]" : "text-xs"}`}>
            Digital ID {isPreview ? "preview" : "profile"}
          </span>
        </div>
        <span className={`font-mono text-white/40 ${isPreview ? "text-[10px]" : "text-xs"}`}>
          {nic ? `NO. ${nic}` : "NO. — — — —"}
        </span>
      </div>

      <div className={`relative flex items-center gap-4 ${isPreview ? "mt-6" : "mt-8"}`}>
        <div
          className={`flex shrink-0 items-center justify-center rounded-full border-2 border-accent/70 bg-white/10 font-display font-semibold text-accent ${
            isPreview ? "h-12 w-12 text-base" : "h-16 w-16 text-xl"
          }`}
        >
          {getInitials(name)}
        </div>
        <div className="min-w-0">
          <p className={`truncate font-display font-semibold text-white ${isPreview ? "text-lg" : "text-2xl"}`}>
            {displayName}
          </p>
          <p className={`text-white/60 ${isPreview ? "text-xs" : "text-sm"}`}>Registered profile</p>
        </div>
      </div>

      <div className={`relative grid grid-cols-2 gap-4 border-t border-white/10 ${isPreview ? "mt-6 pt-4" : "mt-8 pt-6"}`}>
        <div>
          <div className="flex items-center gap-1.5 text-white/50">
            <UserIcon className={isPreview ? "h-3 w-3" : "h-3.5 w-3.5"} />
            <span className={`uppercase tracking-wider ${isPreview ? "text-[10px]" : "text-xs"}`}>Age</span>
          </div>
          <p className={`mt-1 font-mono font-medium text-white ${isPreview ? "text-sm" : "text-base"}`}>
            {displayAge}
          </p>
        </div>
        <div>
          <div className="flex items-center gap-1.5 text-white/50">
            <IdIcon className={isPreview ? "h-3 w-3" : "h-3.5 w-3.5"} />
            <span className={`uppercase tracking-wider ${isPreview ? "text-[10px]" : "text-xs"}`}>NIC number</span>
          </div>
          <p className={`mt-1 truncate font-mono font-medium text-white ${isPreview ? "text-sm" : "text-base"}`}>
            {displayNic}
          </p>
        </div>
      </div>

      {!isPreview && (
        <div className="relative mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-white/40">
          <CalendarIcon className="h-3.5 w-3.5 shrink-0" />
          <p className="flex items-center gap-1.5 text-[11px] leading-snug">
            Demo card generated from the details you entered.
          </p>
        </div>
      )}
    </div>
  );
}

export default UserCard;
