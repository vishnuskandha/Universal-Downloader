import { useRef, useState } from "react";
import { m } from "framer-motion";

// The glow follows the cursor through CSS variables set directly on the element,
// so moving the mouse never re-renders the card's children.
const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(255, 255, 255, 0.08)" }) => {
    const divRef = useRef(null);
    const focusedRef = useRef(false);
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e) => {
        const div = divRef.current;
        if (!div || focusedRef.current) return;
        const rect = div.getBoundingClientRect();
        div.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        div.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    };

    const handleFocus = () => { focusedRef.current = true; setOpacity(1); };
    const handleBlur = () => { focusedRef.current = false; setOpacity(0); };
    const handleMouseEnter = (e) => { if (e.nativeEvent.pointerType !== "touch") setOpacity(1); };
    const handleMouseLeave = () => { setOpacity(0); };

    return (
        <m.div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`glass-card ${className}`}
        >
            {opacity > 0 && (
                <>
                    {/* Spotlight glow following cursor */}
                    <div
                        className="pointer-events-none absolute -inset-px z-0 rounded-[28px]"
                        style={{
                            background: `radial-gradient(500px circle at var(--spot-x, 0px) var(--spot-y, 0px), ${spotlightColor}, transparent 40%)`,
                        }}
                    />
                    {/* Border glow */}
                    <div
                        className="pointer-events-none absolute inset-0 rounded-[28px]"
                        style={{
                            background: "radial-gradient(400px circle at var(--spot-x, 0px) var(--spot-y, 0px), rgba(20,184,166,0.15), transparent 50%)",
                            opacity: 0.6,
                        }}
                    />
                </>
            )}
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </m.div>
    );
};

export default SpotlightCard;
