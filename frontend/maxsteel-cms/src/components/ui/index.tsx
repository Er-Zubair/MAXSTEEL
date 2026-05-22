import { cn, statusColor } from "../../lib/utils";

// ── StatCard ──────────────────────────────────────────────────────────────────
export function StatCard({
  label, value, sub, icon: Icon, accent = false,
}: {
  label: string; value: string | number; sub?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  accent?: boolean;
}) {
  return (
    <div className={cn("rounded-lg p-6 flex items-start gap-4 border", accent ? "bg-[#000101] text-white border-transparent" : "bg-white border-gray-200")}>
      {Icon && (
        <div className={cn("w-10 h-10 flex items-center justify-center rounded", accent ? "bg-[#00e3fd]" : "bg-[#f0fdff]")}>
          <Icon size={20} className={accent ? "text-black" : "text-[#006875]"} />
        </div>
      )}
      <div>
        <p className={cn("text-[11px] font-mono uppercase tracking-widest mb-1", accent ? "text-white/50" : "text-gray-400")}>{label}</p>
        <p className={cn("text-3xl font-black italic tracking-tighter", accent ? "text-white" : "text-gray-900")}>{value}</p>
        {sub && <p className={cn("text-xs mt-0.5", accent ? "text-white/40" : "text-gray-400")}>{sub}</p>}
      </div>
    </div>
  );
}

// ── StatusBadge ───────────────────────────────────────────────────────────────
export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn("px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold tracking-wider", statusColor(status))}>
      {status.replace("-", " ")}
    </span>
  );
}

// ── PageHeader ────────────────────────────────────────────────────────────────
export function PageHeader({
  title, subtitle, children,
}: {
  title: string; subtitle?: string; children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-black tracking-tighter uppercase italic text-gray-900">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-3">{children}</div>}
    </div>
  );
}

// ── Button ────────────────────────────────────────────────────────────────────
export function Button({
  children, variant = "primary", size = "md", className, onClick, disabled, type = "button",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2",
        size === "sm" && "text-[10px] px-3 py-2",
        size === "md" && "text-xs px-5 py-2.5",
        size === "lg" && "text-sm px-8 py-3.5",
        variant === "primary" && "bg-[#000101] text-white hover:bg-[#00e3fd] hover:text-black",
        variant === "secondary" && "bg-white text-gray-800 border border-gray-200 hover:border-[#00e3fd]",
        variant === "danger" && "bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white",
        variant === "ghost" && "text-gray-500 hover:text-gray-900",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      {children}
    </button>
  );
}

// ── Table ─────────────────────────────────────────────────────────────────────
export function Table({
  headers, children, empty,
}: {
  headers: string[]; children: React.ReactNode; empty?: boolean;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {headers.map(h => (
                <th key={h} className="px-5 py-3.5 text-[10px] font-mono uppercase tracking-widest text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {empty ? (
              <tr>
                <td colSpan={headers.length} className="px-5 py-16 text-center text-gray-400 italic">No records found.</td>
              </tr>
            ) : children}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Input / Textarea / Select ─────────────────────────────────────────────────
export function Input({ label, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-[11px] font-mono uppercase tracking-widest text-gray-500">{label}</label>}
      <input
        {...props}
        className={cn(
          "px-3 py-2.5 border text-sm outline-none transition-all bg-white",
          error ? "border-red-400 focus:ring-1 focus:ring-red-400" : "border-gray-200 focus:border-[#00e3fd] focus:ring-1 focus:ring-[#00e3fd]",
          props.className
        )}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Textarea({ label, error, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-[11px] font-mono uppercase tracking-widest text-gray-500">{label}</label>}
      <textarea
        {...props}
        className={cn(
          "px-3 py-2.5 border text-sm outline-none transition-all bg-white resize-none",
          error ? "border-red-400 focus:ring-1 focus:ring-red-400" : "border-gray-200 focus:border-[#00e3fd] focus:ring-1 focus:ring-[#00e3fd]",
          props.className
        )}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Select({ label, error, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-[11px] font-mono uppercase tracking-widest text-gray-500">{label}</label>}
      <select
        {...props}
        className={cn(
          "px-3 py-2.5 border text-sm outline-none transition-all bg-white",
          error ? "border-red-400" : "border-gray-200 focus:border-[#00e3fd]",
          props.className
        )}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export function Modal({
  open, onClose, title, children,
}: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="font-black uppercase italic tracking-tight text-lg">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-xl font-bold">✕</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// ── LoadingSpinner ────────────────────────────────────────────────────────────
export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-[#00e3fd] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
