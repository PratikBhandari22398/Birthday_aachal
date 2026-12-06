export default function GradientButton({ className = "", children, ...props }) {
    return (
        <button
            {...props}
            className={[
                "px-10 py-4 rounded-full text-white font-semibold text-lg",
                "bg-gradient-to-r from-red-500 via-rose-500 to-pink-600",
                "shadow-[0_0_28px_rgba(239,68,68,0.45)]",
                "transition-transform duration-200 ease-out hover:scale-[1.03] active:scale-95",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300/70 flex items-center gap-2",
                className,
            ].join(" ")}
        >
            {children}
        </button>
    )
}
