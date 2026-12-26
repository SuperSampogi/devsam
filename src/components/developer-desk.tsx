"use client";

import { useEffect, useRef } from "react";

/**
 * Animated "developer at his desk" scene (pure SVG + CSS).
 * - Code lines reveal one-by-one on the monitor, cursor blinks
 * - Developer bobs gently, typing arm taps, coffee steams,
 *   plant sways, clouds drift, lamp glows, clock ticks
 * - Layers parallax with the mouse (background < developer < desk)
 * Fully static for prefers-reduced-motion users.
 */
export default function DeveloperDesk() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      const px = (e.clientX / window.innerWidth - 0.5) * 2;
      const py = (e.clientY / window.innerHeight - 0.5) * 2;
      root.style.setProperty("--px", px.toFixed(3));
      root.style.setProperty("--py", py.toFixed(3));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0" aria-hidden="true">
      <svg viewBox="0 0 640 540" className="h-full w-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <defs>
          <linearGradient id="desk-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4F9FC" />
            <stop offset="100%" stopColor="#DDECF5" />
          </linearGradient>
          <linearGradient id="desk-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16283F" />
            <stop offset="100%" stopColor="#0B1524" />
          </linearGradient>
          <linearGradient id="desk-wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B07A45" />
            <stop offset="100%" stopColor="#8A5A33" />
          </linearGradient>
          <clipPath id="desk-window-clip">
            <rect x="34" y="34" width="196" height="158" rx="16" />
          </clipPath>
          <clipPath id="desk-screen-clip">
            <rect x="140" y="172" width="236" height="138" rx="9" />
          </clipPath>
        </defs>

        {/* ── Background wall & floor ── */}
        <rect width="640" height="540" fill="url(#desk-wall)" />
        <rect y="470" width="640" height="70" fill="#C9DEEB" />

        {/* ── Window (deep layer) ── */}
        <g className="parallax-deep">
          <rect x="34" y="34" width="196" height="158" rx="16" fill="#AEDCFF" />
          <g clipPath="url(#desk-window-clip)">
            <circle cx="78" cy="72" r="20" fill="#FFD66B" />
            <g className="cloud-drift" fill="#ffffff" opacity="0.95">
              <ellipse cx="110" cy="66" rx="30" ry="13" />
              <ellipse cx="132" cy="58" rx="22" ry="11" />
            </g>
            <g className="cloud-drift" style={{ animationDelay: "-6s" }} fill="#ffffff" opacity="0.8">
              <ellipse cx="180" cy="96" rx="26" ry="11" />
              <ellipse cx="198" cy="89" rx="17" ry="9" />
            </g>
            <rect x="40" y="132" width="34" height="62" fill="#7FB3DA" opacity="0.85" />
            <rect x="84" y="112" width="28" height="82" fill="#6EA8D4" opacity="0.9" />
            <rect x="120" y="142" width="40" height="52" fill="#7FB3DA" opacity="0.85" />
            <rect x="168" y="122" width="30" height="72" fill="#6EA8D4" opacity="0.9" />
            <rect x="204" y="146" width="26" height="48" fill="#7FB3DA" opacity="0.85" />
          </g>
          <rect x="34" y="34" width="196" height="158" rx="16" fill="none" stroke="#ffffff" strokeWidth="7" />
          <line x1="132" y1="34" x2="132" y2="192" stroke="#ffffff" strokeWidth="6" />
          <line x1="34" y1="113" x2="230" y2="113" stroke="#ffffff" strokeWidth="6" />
        </g>

        {/* ── Shelf with books & plant (mid layer) ── */}
        <g className="parallax-mid">
          <rect x="452" y="58" width="16" height="46" rx="3" fill="#EF6F6C" />
          <rect x="472" y="50" width="14" height="54" rx="3" fill="#3B82F6" />
          <rect x="490" y="62" width="15" height="42" rx="3" fill="#F2B134" />
          <rect x="509" y="54" width="13" height="50" rx="3" fill="#34D399" />
          <rect x="438" y="104" width="164" height="10" rx="5" fill="#8A5A33" />
          <rect x="438" y="114" width="164" height="4" fill="#6F4A2B" opacity="0.5" />
          <path d="M548 104 L586 104 L581 78 L553 78 Z" fill="#0F766E" />
          <g className="sway" stroke="#2F9E6E" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M567 80 C567 64 558 56 548 52" />
            <path d="M567 80 C570 62 582 54 592 52" />
            <path d="M567 80 C566 66 570 58 567 48" />
          </g>
        </g>

        {/* ── Wall clock ── */}
        <g className="parallax-deep">
          <circle cx="322" cy="64" r="27" fill="#ffffff" stroke="#B8CCDA" strokeWidth="5" />
          <circle cx="322" cy="44" r="2.5" fill="#8FB0C6" />
          <circle cx="342" cy="64" r="2.5" fill="#8FB0C6" />
          <circle cx="322" cy="84" r="2.5" fill="#8FB0C6" />
          <circle cx="302" cy="64" r="2.5" fill="#8FB0C6" />
          <line x1="322" y1="64" x2="311" y2="53" stroke="#24384A" strokeWidth="4" strokeLinecap="round" />
          <line x1="322" y1="64" x2="337" y2="52" stroke="#24384A" strokeWidth="3" strokeLinecap="round" />
          <line className="clock-hand" x1="322" y1="64" x2="322" y2="45" stroke="#E05252" strokeWidth="2" strokeLinecap="round" />
          <circle cx="322" cy="64" r="3.5" fill="#24384A" />
        </g>

        {/* ── Chair ── */}
        <g className="parallax-mid">
          <rect x="474" y="238" width="92" height="158" rx="34" fill="#2F4356" />
          <rect x="488" y="254" width="64" height="105" rx="24" fill="#3D5A73" />
          <rect x="512" y="392" width="16" height="56" fill="#24384A" />
          <path d="M488 456 L552 456 M500 456 L490 470 M540 456 L550 470" stroke="#24384A" strokeWidth="7" strokeLinecap="round" />
          <circle cx="488" cy="472" r="6" fill="#24384A" />
          <circle cx="552" cy="472" r="6" fill="#24384A" />
        </g>

        {/* ── Developer (head + torso + arms) ── */}
        <g className="parallax-mid">
          <rect x="458" y="238" width="28" height="36" rx="9" fill="#E8B48C" />
          <path d="M430 264 C450 246 496 246 516 266 L530 360 C502 375 448 375 422 362 Z" fill="#245B8F" />
          <path d="M452 258 C462 268 486 268 496 258 L492 282 C482 290 464 290 455 282 Z" fill="#1B4B78" />
          <path d="M462 286 L458 304 M486 286 L490 304" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <rect x="458" y="320" width="52" height="34" rx="9" fill="#1B4B78" opacity="0.85" />
          {/* arm reaching to the keyboard (animated) */}
          <g className="type-arm">
            <path d="M442 282 C415 302 392 322 374 340" stroke="#245B8F" strokeWidth="25" strokeLinecap="round" fill="none" />
          </g>
          {/* other arm resting toward the mouse */}
          <path d="M508 284 C528 304 536 326 528 344" stroke="#245B8F" strokeWidth="24" strokeLinecap="round" fill="none" />

          <g className="developer-bob">
            <circle cx="510" cy="214" r="10" fill="#E8B48C" />
            <circle cx="472" cy="205" r="43" fill="#F4C69D" />
            <path d="M430 203 C426 158 458 139 483 145 C513 152 525 180 517 209 C512 188 499 176 478 174 C456 172 438 185 430 203 Z" fill="#1F2937" />
            <circle cx="454" cy="208" r="13" fill="rgba(255,255,255,0.12)" stroke="#1F2937" strokeWidth="3.5" />
            <circle cx="489" cy="208" r="13" fill="rgba(255,255,255,0.12)" stroke="#1F2937" strokeWidth="3.5" />
            <line x1="467" y1="206" x2="476" y2="206" stroke="#1F2937" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="441" y1="204" x2="430" y2="200" stroke="#1F2937" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="454" cy="209" r="3.2" fill="#1F2937" />
            <circle cx="489" cy="209" r="3.2" fill="#1F2937" />
            <ellipse cx="455" cy="226" rx="8" ry="4.5" fill="#F19A7B" opacity="0.55" />
            <path d="M440 237 C450 245 464 246 474 240" stroke="#B4704A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        </g>

        {/* ── Monitor with live code (front layer) ── */}
        <g className="parallax-front">
          <rect x="126" y="158" width="264" height="176" rx="16" fill="#172638" />
          <rect x="140" y="172" width="236" height="138" rx="9" fill="url(#desk-screen)" />
          <g clipPath="url(#desk-screen-clip)">
            <rect x="140" y="172" width="236" height="26" fill="#1E324C" />
            <circle cx="156" cy="185" r="5.5" fill="#F87171" />
            <circle cx="174" cy="185" r="5.5" fill="#FBBF24" />
            <circle cx="192" cy="185" r="5.5" fill="#34D399" />
            <rect x="208" y="178" width="140" height="14" rx="7" fill="#2B4767" />
            <g fontFamily="ui-monospace, monospace" fontSize="12">
              <text className="code-line" x="154" y="224" style={{ animationDelay: "0s" }}>
                <tspan fill="#7DD3FC">{"<div"}</tspan>
                <tspan fill="#FACC15">{" class"}</tspan>
                <tspan fill="#A5B4FC">{`="hero"`}</tspan>
                <tspan fill="#7DD3FC">{">"}</tspan>
              </text>
              <text className="code-line" x="170" y="248" style={{ animationDelay: "0.9s" }}>
                <tspan fill="#7DD3FC">{"<h1>"}</tspan>
                <tspan fill="#E2E8F0">Welcome!</tspan>
                <tspan fill="#7DD3FC">{"</h1>"}</tspan>
              </text>
              <text className="code-line" x="170" y="272" style={{ animationDelay: "1.8s" }}>
                <tspan fill="#7DD3FC">{"<p>"}</tspan>
                <tspan fill="#E2E8F0">Fresh &amp; easy to use</tspan>
                <tspan fill="#7DD3FC">{"</p>"}</tspan>
              </text>
              <text className="code-line" x="170" y="296" style={{ animationDelay: "2.7s" }}>
                <tspan fill="#F472B6">{"<button>"}</tspan>
                <tspan fill="#E2E8F0">Contact me</tspan>
                <tspan fill="#F472B6">{"</button>"}</tspan>
              </text>
            </g>
            <rect className="cursor-blink" x="352" y="282" width="8" height="16" rx="2" fill="#38BDF8" />
            <rect x="140" y="312" width="236" height="16" fill="#1E324C" opacity="0" />
          </g>
          <rect className="monitor-progress" x="148" y="316" width="120" height="5" rx="2.5" fill="#38BDF8" opacity="0.9" />
          <path d="M238 334 L278 334 L294 360 L222 360 Z" fill="#24384A" />
          <rect x="206" y="358" width="104" height="10" rx="5" fill="#24384A" />
        </g>

        {/* ── Desk ── */}
        <g className="parallax-front">
          <ellipse cx="320" cy="482" rx="245" ry="15" fill="#0B1220" opacity="0.12" />
          <rect x="64" y="360" width="512" height="18" rx="9" fill="url(#desk-wood)" />
          <rect x="84" y="378" width="472" height="56" rx="10" fill="#9C6A3C" />
          <rect x="92" y="374" width="16" height="100" fill="#6F4A2B" />
          <rect x="526" y="374" width="16" height="100" fill="#6F4A2B" />
        </g>

        {/* ── Keyboard, typing hand, mouse, coffee, lamp ── */}
        <g className="parallax-front">
          <g transform="rotate(-2 300 354)">
            <rect x="216" y="342" width="168" height="24" rx="9" fill="#22344A" />
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((col) => (
                <rect key={`${row}-${col}`} x={228 + col * 15} y={348 + row * 6} width="10" height="4" rx="2" fill="#ffffff" opacity="0.28" />
              ))
            )}
          </g>
          <g className="type-arm">
            <ellipse cx="362" cy="346" rx="16" ry="11" fill="#F4C69D" transform="rotate(-14 362 346)" />
            <path d="M352 340 L350 350 M362 338 L361 349 M372 340 L373 349" stroke="#D99E73" strokeWidth="3" strokeLinecap="round" />
          </g>
          <ellipse cx="502" cy="350" rx="20" ry="13" fill="#22344A" />
          <line x1="502" y1="338" x2="502" y2="350" stroke="#ffffff" strokeWidth="2.5" opacity="0.5" />
          <circle cx="502" cy="346" r="3" fill="#38BDF8" />

          {/* coffee mug with steam */}
          <path className="steam" d="M532 312 C528 302 536 296 532 286" stroke="#9FB6C9" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path className="steam" style={{ animationDelay: "0.8s" }} d="M544 312 C540 302 548 296 544 286" stroke="#9FB6C9" strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="518" y="322" width="36" height="32" rx="6" fill="#0F766E" />
          <ellipse cx="536" cy="324" rx="17" ry="4.5" fill="#5B3A24" />
          <path d="M554 330 C566 332 566 346 554 348" stroke="#0F766E" strokeWidth="6" fill="none" />

          {/* desk lamp */}
          <circle className="lamp-glow" cx="120" cy="288" r="34" fill="#FFD66B" />
          <ellipse cx="98" cy="360" rx="20" ry="6" fill="#334155" />
          <path d="M98 358 L116 298" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <path d="M104 316 L146 290 L158 306 L122 330 Z" fill="#F59E0B" />
          <circle cx="128" cy="306" r="7" fill="#FFE9A8" />
        </g>
      </svg>
    </div>
  );
}
