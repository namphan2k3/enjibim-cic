import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';

export interface DataFlowDiagramProps {
  nodes: EnjibimContent['EXCHANGE']['nodes'];
  logoMark: string;
  brandProduct: string;
  diagramAriaLabel: string;
  replayLabel: string;
}

const SYMMETRIC_16_ANGLES_DEG = [
  0, 29.5, 54, 73, 90, 107, 126, 150.5, 180, 209.5, 234, 253, 270, 287, 306, 330.5,
];

function getNodeAngleRad(index: number, count: number): number {
  const deg = count === 16 ? SYMMETRIC_16_ANGLES_DEG[index] : (index * 360) / count;
  return (-90 + deg) * (Math.PI / 180);
}

export function DataFlowDiagram({
  nodes,
  logoMark,
  brandProduct,
  diagramAriaLabel,
  replayLabel,
}: DataFlowDiagramProps) {
  const visualRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [playState, setPlayState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [playKey, setPlayKey] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const playAnimation = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPlayState('idle');
    setPlayKey((k) => k + 1);
    window.requestAnimationFrame(() => {
      setPlayState('playing');
      timerRef.current = window.setTimeout(() => {
        setPlayState('finished');
      }, 7100);
    });
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = visualRef.current;
    if (!el) return;

    setEnabled(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          playAnimation();
        }
      },
      { threshold: 0.22 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [playAnimation]);

  const count = Math.max(nodes.length, 1);
  const cx = 350;
  const cy = 350;
  const rGlow = 346;
  const rDash = 196;
  const rCenter = 86;
  const rInner = 94;
  const rNode = 276;
  const cardW = 122;
  const cardH = 52;
  const arrowPad = 8;

  const nodeLayouts = nodes.map((node, i) => {
    const angle = getNodeAngleRad(i, count);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const nx = cx + rNode * cos;
    const ny = cy + rNode * sin;
    const x1 = cx + rInner * cos;
    const y1 = cy + rInner * sin;
    const hw = cardW / 2 + arrowPad;
    const hh = cardH / 2 + arrowPad;
    const tBox = Math.min(
      Math.abs(cos) > 1e-6 ? hw / Math.abs(cos) : Infinity,
      Math.abs(sin) > 1e-6 ? hh / Math.abs(sin) : Infinity,
    );
    const x2 = nx - cos * tBox;
    const y2 = ny - sin * tBox;
    return { node, i, nx, ny, x1, y1, x2, y2, dx: x2 - x1, dy: y2 - y1 };
  });

  const visualClass = [
    'exchange-visual flow-visual',
    enabled ? 'flow-enabled' : '',
    playState === 'playing' ? 'flow-playing' : '',
    playState === 'finished' ? 'flow-finished' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={visualRef} className={visualClass}>
      <svg
        key={playKey}
        className="flow-diagram"
        viewBox="0 0 700 700"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={diagramAriaLabel}
      >
        <defs>
          <radialGradient id="exchangeGlow">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#fff1e7" />
          </radialGradient>
          <marker
            id="exchangeArrow"
            markerWidth="6"
            markerHeight="6"
            refX="3"
            refY="3"
            orient="auto-start-reverse"
          >
            <path d="M0 0L6 3L0 6Z" fill="#f75e1c" />
          </marker>
        </defs>
        <circle cx={cx} cy={cy} r={rGlow} fill="url(#exchangeGlow)" />
        <circle cx={cx} cy={cy} r={rDash} stroke="#f2d8c8" fill="none" strokeDasharray="3 7" />

        {nodeLayouts.map(({ node, i, x1, y1, x2, y2, dx, dy }) => {
          const lineStyle = {
            '--flow-delay': `${330 + i * 65}ms`,
            '--x1': `${x1}px`,
            '--y1': `${y1}px`,
            '--dx': `${dx}px`,
            '--dy': `${dy}px`,
          } as CSSProperties;
          const packetStyle = {
            '--packet-delay': `${1740 + (i % 4) * 120}ms`,
          } as CSSProperties;

          return (
            <g
              key={`conn-${node.id}`}
              className={`flow-connection${activeIndex === i ? ' flow-active' : ''}`}
              data-flow-index={i}
              style={lineStyle}
            >
              <line
                className="flow-link"
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#d99169"
                strokeWidth="1.4"
                markerStart="url(#exchangeArrow)"
                markerEnd="url(#exchangeArrow)"
              />
              <circle
                className="flow-packet"
                cx={x1}
                cy={y1}
                r="3.1"
                fill="#f75e1c"
                style={packetStyle}
              />
            </g>
          );
        })}

        <g className="flow-center">
          <circle cx={cx} cy={cy} r={rCenter} fill="#fff" stroke="#f75e1c" strokeWidth="2.2" />
          <image
            x={cx - 78}
            y={cy - 26}
            width="156"
            height="52"
            preserveAspectRatio="xMidYMid meet"
            href={resolvePublicAsset(logoMark)}
            aria-label={brandProduct}
          />
        </g>

        {nodeLayouts.map(({ node, i, nx, ny }) => {
          const nodeStyle = { '--flow-delay': `${510 + i * 65}ms` } as CSSProperties;
          const labelFontSize =
            node.label.length > 18 ? 10.2 : node.label.length > 14 ? 12 : 13.5;

          return (
            <g
              key={node.id}
              className={`flow-node${activeIndex === i ? ' flow-active' : ''}`}
              data-flow-index={i}
              transform={`translate(${nx},${ny})`}
              onPointerEnter={() => setActiveIndex(i)}
              onPointerLeave={() => setActiveIndex(null)}
            >
              <g className="flow-node-content" style={nodeStyle}>
                <rect
                  x={-cardW / 2}
                  y={-cardH / 2}
                  width={cardW}
                  height={cardH}
                  rx="9"
                  fill="white"
                  stroke="#e5e7e9"
                />
                <text
                  y="-4"
                  textAnchor="middle"
                  fontSize={labelFontSize}
                  fontWeight="700"
                  fill="#343a40"
                >
                  {node.label}
                </text>
                <text y="14" textAnchor="middle" fontSize="11.8" fontWeight="600" fill="#c54a14">
                  {node.sublabel}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      {replayLabel.trim() ? (
        <button
          className="flow-replay"
          type="button"
          aria-label={replayLabel}
          onClick={playAnimation}
        >
          <span aria-hidden="true">↻</span> {replayLabel}
        </button>
      ) : null}
    </div>
  );
}
