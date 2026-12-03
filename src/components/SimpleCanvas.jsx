import { useEffect, useState, useRef, useId } from "react";
import {
  Cardinality,
  tableColorStripHeight,
  tableFieldHeight,
  tableHeaderHeight,
  tableWidth,
} from "../data/constants";
import { calcPath } from "../utils/calcPath";

function Table({ table, grab, dark }) {
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredField, setHoveredField] = useState(-1);
  const height =
    table.fields.length * tableFieldHeight +
    tableHeaderHeight +
    tableColorStripHeight;

  return (
    <foreignObject
      key={table.name}
      x={table.x}
      y={table.y}
      width={tableWidth}
      height={height}
      className="cursor-grab active:cursor-grabbing"
      onPointerDown={(e) => {
        e.target.releasePointerCapture?.(e.pointerId);
        if (!e.isPrimary) return;
        grab(e);
      }}
      onPointerEnter={(e) => e.isPrimary && setIsHovered(true)}
      onPointerLeave={(e) => e.isPrimary && setIsHovered(false)}
    >
      <div
        className={`border transition-colors duration-150 select-none rounded-lg w-full shadow-md overflow-hidden ${
          isHovered
            ? "border-[#4F46E5] ring-2 ring-indigo-500/20"
            : dark
              ? "border-slate-700"
              : "border-zinc-300"
        } ${dark ? "bg-slate-900 text-slate-100" : "bg-zinc-100 text-zinc-800"}`}
      >
        <div
          className="h-[7px] w-full"
          style={{ backgroundColor: table.color }}
        />
        <div
          className={`font-bold text-[13px] h-[40px] flex justify-between items-center border-b px-3 ${
            dark
              ? "border-slate-700 bg-slate-800 text-slate-100"
              : "border-zinc-300 bg-zinc-200/80 text-zinc-800"
          }`}
        >
          <span className="truncate">{table.name}</span>
          {isHovered && (
            <span className="text-[10px] font-mono text-[#4F46E5] dark:text-cyan-400">
              drag
            </span>
          )}
        </div>
        {table.fields.map((e, i) => (
          <div
            key={e.name}
            className={`${
              i === table.fields.length - 1
                ? ""
                : dark
                  ? "border-b border-slate-800"
                  : "border-b border-zinc-300/80"
            } h-[36px] px-2.5 flex justify-between items-center text-[12px] ${
              dark ? "bg-slate-900" : "bg-white"
            }`}
            onPointerEnter={(ev) => ev.isPrimary && setHoveredField(i)}
            onPointerLeave={(ev) => ev.isPrimary && setHoveredField(-1)}
            onPointerDown={(ev) => {
              ev.target.releasePointerCapture?.(ev.pointerId);
            }}
          >
            <div
              className={`flex items-center gap-2 min-w-0 ${
                hoveredField === i
                  ? dark
                    ? "text-cyan-300"
                    : "text-[#4F46E5]"
                  : ""
              }`}
            >
              <span
                className="w-[8px] h-[8px] rounded-full shrink-0"
                style={{
                  backgroundColor: e.primary
                    ? "#4F46E5"
                    : e.fk
                      ? "#06B6D4"
                      : "#64748B",
                }}
              />
              <span className="truncate font-medium">{e.name}</span>
            </div>
            <div
              className={`font-mono text-[11px] shrink-0 ms-2 ${
                dark ? "text-slate-400" : "text-zinc-400"
              }`}
            >
              {e.type}
            </div>
          </div>
        ))}
      </div>
    </foreignObject>
  );
}

function Relationship({ relationship, tables, gradId, glowId, dark }) {
  const pathRef = useRef();
  const [anchors, setAnchors] = useState(null);

  let cardinalityStart = "1";
  let cardinalityEnd = "1";

  switch (relationship.cardinality) {
    case Cardinality.MANY_TO_ONE:
      cardinalityStart = "n";
      cardinalityEnd = "1";
      break;
    case Cardinality.ONE_TO_MANY:
      cardinalityStart = "1";
      cardinalityEnd = "n";
      break;
    case Cardinality.ONE_TO_ONE:
      cardinalityStart = "1";
      cardinalityEnd = "1";
      break;
    default:
      break;
  }

  const d = calcPath({
    startFieldIndex: relationship.startFieldId,
    endFieldIndex: relationship.endFieldId,
    startTable: {
      x: tables[relationship.startTableId].x,
      y: tables[relationship.startTableId].y,
      width: tableWidth,
    },
    endTable: {
      x: tables[relationship.endTableId].x,
      y: tables[relationship.endTableId].y,
      width: tableWidth,
    },
  });

  useEffect(() => {
    if (!pathRef.current) return;
    const pathLength = pathRef.current.getTotalLength();
    if (!pathLength) return;
    const offset = Math.min(28, pathLength * 0.25);
    const point1 = pathRef.current.getPointAtLength(offset);
    const point2 = pathRef.current.getPointAtLength(pathLength - offset);
    setAnchors({
      start: { x: point1.x, y: point1.y },
      end: { x: point2.x, y: point2.y },
    });
  }, [d]);

  return (
    <g className="select-none">
      <path
        d={d}
        stroke={`url(#${gradId})`}
        strokeOpacity={dark ? 0.45 : 0.24}
        fill="none"
        strokeWidth={6}
        filter={`url(#${glowId})`}
      />
      <path
        ref={pathRef}
        d={d}
        stroke={`url(#${gradId})`}
        fill="none"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      {anchors && (
        <>
          <circle
            cx={anchors.start.x}
            cy={anchors.start.y}
            r="10.5"
            fill={dark ? "#4F46E5" : "#4F46E5"}
          />
          <text
            x={anchors.start.x}
            y={anchors.start.y + 0.5}
            fill="white"
            fontSize="11"
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {cardinalityStart}
          </text>
          <circle
            cx={anchors.end.x}
            cy={anchors.end.y}
            r="10.5"
            fill={dark ? "#06B6D4" : "#06B6D4"}
          />
          <text
            x={anchors.end.x}
            y={anchors.end.y + 0.5}
            fill="white"
            fontSize="11"
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {cardinalityEnd}
          </text>
        </>
      )}
    </g>
  );
}

export default function SimpleCanvas({ diagram, dark = false }) {
  const [tables, setTables] = useState(diagram.tables);
  const [dragging, setDragging] = useState(-1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const svgRef = useRef(null);
  const uid = useId().replace(/:/g, "");
  const gridId = `hero-grid-${uid}`;
  const gradId = `hero-rel-grad-${uid}`;
  const glowId = `hero-rel-glow-${uid}`;

  const toSvgCoords = (e) => {
    const svg = svgRef.current;
    if (!svg) return { x: e.clientX, y: e.clientY };
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: e.clientX, y: e.clientY };
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(ctm.inverse());
  };

  const grabTable = (e, id) => {
    const pt = toSvgCoords(e);
    setDragging(id);
    setOffset({
      x: pt.x - tables[id].x,
      y: pt.y - tables[id].y,
    });
  };

  const moveTable = (e) => {
    if (dragging === -1) return;
    const pt = toSvgCoords(e);
    const dx = Math.max(12, Math.min(920 - tableWidth, pt.x - offset.x));
    const dy = Math.max(12, Math.min(460 - 160, pt.y - offset.y));
    setTables((prev) =>
      prev.map((table, i) =>
        i === dragging ? { ...table, x: dx, y: dy } : table,
      ),
    );
  };

  const releaseTable = () => {
    setDragging(-1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 940 460"
      className="w-full h-full touch-none select-none"
      onPointerUp={(e) => e.isPrimary && releaseTable()}
      onPointerMove={(e) => e.isPrimary && moveTable(e)}
      onPointerLeave={(e) => e.isPrimary && releaseTable()}
    >
      <defs>
        <pattern
          id={gridId}
          x="0"
          y="0"
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="2"
            cy="2"
            r="1"
            fill={dark ? "rgba(148, 163, 184, 0.25)" : "rgb(99, 152, 191)"}
            opacity={dark ? "1" : "0.65"}
          />
        </pattern>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
        </filter>
      </defs>
      <rect x="0" y="0" width="100%" height="100%" fill={`url(#${gridId})`} />
      {diagram.relationships.map((r, i) => (
        <Relationship
          key={i}
          relationship={r}
          tables={tables}
          gradId={gradId}
          glowId={glowId}
          dark={dark}
        />
      ))}
      {tables.map((t, i) => (
        <Table key={t.id} table={t} grab={(e) => grabTable(e, i)} dark={dark} />
      ))}
    </svg>
  );
}
