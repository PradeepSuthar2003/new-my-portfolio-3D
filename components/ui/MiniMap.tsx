'use client';

import { WORLD_ZONES } from '@/data/worldLocations';
import { useWorldStore } from '@/store/worldStore';

export function MiniMap() {
  const playerPosition = useWorldStore((s) => s.playerPosition);
  const discoveredZones = useWorldStore((s) => s.discoveredZones);
  const currentZone = useWorldStore((s) => s.currentZone);
  const teleportToZone = useWorldStore((s) => s.teleportToZone);

  // World bounds roughly [-58..58] in X and [-65..55] in Z
  const mapScale = 1.15;
  const toMapCoord = (x: number, z: number) => ({
    mx: 70 + x * mapScale,
    my: 76 + z * mapScale,
  });

  const playerCoord = toMapCoord(playerPosition[0], playerPosition[2]);

  return (
    <div className="hidden rounded-2xl border border-white/15 bg-slate-900/70 p-2.5 shadow-xl backdrop-blur-xl sm:block">
      <div className="mb-1.5 flex items-center justify-between px-1 text-[10px] font-semibold tracking-wider text-slate-300 uppercase">
        <span>World Radar</span>
        <span className="text-emerald-300">
          {discoveredZones.length}/{WORLD_ZONES.length}
        </span>
      </div>
      <svg
        width={140}
        height={140}
        viewBox="0 0 140 140"
        className="rounded-xl bg-slate-950/60"
      >
        {/* Bridge lines from Home (0,0) */}
        {WORLD_ZONES.filter((z) => z.id !== 'home').map((zone) => {
          const h = toMapCoord(0, 0);
          const p = toMapCoord(zone.position[0], zone.position[2]);
          return (
            <line
              key={`line-${zone.id}`}
              x1={h.mx}
              y1={h.my}
              x2={p.mx}
              y2={p.my}
              stroke="rgba(148,163,184,0.28)"
              strokeWidth={1.5}
              strokeDasharray="2 2"
            />
          );
        })}

        {/* Island nodes */}
        {WORLD_ZONES.map((zone) => {
          const { mx, my } = toMapCoord(zone.position[0], zone.position[2]);
          const isCurrent = currentZone === zone.id;
          const isDiscovered = discoveredZones.includes(zone.id);
          return (
            <g
              key={zone.id}
              onClick={() => teleportToZone(zone.id)}
              className="cursor-pointer"
            >
              <title>{`${zone.name} (${zone.subtitle}) — Click to teleport`}</title>
              <circle
                cx={mx}
                cy={my}
                r={isCurrent ? 7.5 : 5.5}
                fill={isDiscovered ? zone.color : '#475569'}
                fillOpacity={isDiscovered ? 0.85 : 0.6}
                stroke={isCurrent ? '#ffffff' : 'rgba(255,255,255,0.35)'}
                strokeWidth={isCurrent ? 1.8 : 1}
              />
            </g>
          );
        })}

        {/* Player live position */}
        <circle
          cx={playerCoord.mx}
          cy={playerCoord.my}
          r={3.5}
          fill="#fde047"
          stroke="#0f172a"
          strokeWidth={1.2}
        />
      </svg>
    </div>
  );
}
