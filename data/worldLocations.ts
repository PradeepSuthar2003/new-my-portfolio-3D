export type ZoneId =
  | 'home'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'education'
  | 'achievements'
  | 'contact';

export interface WorldZone {
  id: ZoneId;
  name: string;
  subtitle: string;
  position: [number, number, number];
  radius: number;
  spawnPoint: [number, number, number];
  color: string;
  icon: string;
}

export interface InteractiveTarget {
  id: string;
  zoneId: ZoneId;
  title: string;
  subtitle: string;
  position: [number, number, number];
  radius: number;
  type:
    | 'about'
    | 'experience'
    | 'skill'
    | 'project'
    | 'education'
    | 'achievement'
    | 'contact';
  itemId?: string;
}

export const WORLD_ZONES: WorldZone[] = [
  {
    id: 'home',
    name: 'Home Island',
    subtitle: 'About Me',
    position: [0, 0, 0],
    radius: 15,
    spawnPoint: [0, 1.5, 6],
    color: '#34d399',
    icon: 'Home',
  },
  {
    id: 'experience',
    name: 'Experience City',
    subtitle: 'Work Experience',
    position: [-36, 0, -24],
    radius: 16,
    spawnPoint: [-28, 1.5, -16],
    color: '#6366f1',
    icon: 'Building2',
  },
  {
    id: 'skills',
    name: 'Skills Forest',
    subtitle: 'Technical Skills',
    position: [36, 0, -22],
    radius: 16,
    spawnPoint: [28, 1.5, -14],
    color: '#10b981',
    icon: 'Sparkles',
  },
  {
    id: 'projects',
    name: 'Project Island',
    subtitle: 'Featured Projects',
    position: [-36, 0, 24],
    radius: 15,
    spawnPoint: [-28, 1.5, 16],
    color: '#38bdf8',
    icon: 'Rocket',
  },
  {
    id: 'education',
    name: 'Education Mountain',
    subtitle: 'Academic Journey',
    position: [34, 0, 24],
    radius: 16,
    spawnPoint: [26, 1.5, 16],
    color: '#f59e0b',
    icon: 'GraduationCap',
  },
  {
    id: 'achievements',
    name: 'Achievement Castle',
    subtitle: 'Milestones & Learning',
    position: [0, 2, -48],
    radius: 15,
    spawnPoint: [0, 3.5, -37],
    color: '#c084fc',
    icon: 'Trophy',
  },
  {
    id: 'contact',
    name: 'Contact Island',
    subtitle: "Let's Connect",
    position: [0, 0, 40],
    radius: 13,
    spawnPoint: [0, 1.5, 31],
    color: '#fb7185',
    icon: 'Mail',
  },
];

export const INTERACTIVE_TARGETS: InteractiveTarget[] = [
  // Home Island
  {
    id: 'interact-about',
    zoneId: 'home',
    title: 'Pradeep Suthar',
    subtitle: 'About Me & Profile Summary',
    position: [0, 1.2, -0.5],
    radius: 5.2,
    type: 'about',
  },

  // Experience City (3 towers)
  {
    id: 'interact-exp-software-dev',
    zoneId: 'experience',
    title: 'Software Developer',
    subtitle: 'Bankai Informatics (Apr 2026 – Present)',
    position: [-36, 1.2, -31],
    radius: 5.5,
    type: 'experience',
    itemId: 'exp-software-dev',
  },
  {
    id: 'interact-exp-associate-dev',
    zoneId: 'experience',
    title: 'Associate Software Developer',
    subtitle: 'Bankai Informatics (Apr 2025 – Present)',
    position: [-43, 1.2, -21],
    radius: 5.5,
    type: 'experience',
    itemId: 'exp-associate-dev',
  },
  {
    id: 'interact-exp-trainee-dev',
    zoneId: 'experience',
    title: 'Trainee Software Developer',
    subtitle: 'Bankai Informatics (Oct 2023 – Mar 2025)',
    position: [-29, 1.2, -21],
    radius: 5.5,
    type: 'experience',
    itemId: 'exp-trainee-dev',
  },

  // Skills Forest (5 groves)
  {
    id: 'interact-skill-frontend',
    zoneId: 'skills',
    title: 'Frontend Magic',
    subtitle: 'React, Next.js, TypeScript, Redux, Tailwind',
    position: [36, 1.2, -29],
    radius: 5.0,
    type: 'skill',
    itemId: 'skill-frontend',
  },
  {
    id: 'interact-skill-backend',
    zoneId: 'skills',
    title: 'Backend Forge',
    subtitle: 'Node.js, Express.js',
    position: [43, 1.2, -22],
    radius: 5.0,
    type: 'skill',
    itemId: 'skill-backend',
  },
  {
    id: 'interact-skill-devtools',
    zoneId: 'skills',
    title: 'Dev Tools & Platforms',
    subtitle: 'GitHub, Docker',
    position: [30, 1.2, -23],
    radius: 5.0,
    type: 'skill',
    itemId: 'skill-devtools',
  },
  {
    id: 'interact-skill-ai',
    zoneId: 'skills',
    title: 'AI Tools Grove',
    subtitle: 'Claude Code, ChatGPT, Prompt Engineering',
    position: [41, 1.2, -15],
    radius: 5.0,
    type: 'skill',
    itemId: 'skill-ai',
  },
  {
    id: 'interact-skill-other',
    zoneId: 'skills',
    title: 'Architecture & APIs',
    subtitle: 'REST APIs, Responsive Design, Component Architecture',
    position: [31, 1.2, -15],
    radius: 5.0,
    type: 'skill',
    itemId: 'skill-other',
  },

  // Project Island (4 portals)
  {
    id: 'interact-proj-gateway',
    zoneId: 'projects',
    title: 'Centralized API Hub & Gateway',
    subtitle: 'Next.js • Enterprise Banking',
    position: [-42, 1.2, 19],
    radius: 5.0,
    type: 'project',
    itemId: 'proj-api-gateway',
  },
  {
    id: 'interact-proj-sandbox',
    zoneId: 'projects',
    title: 'Postman-like API Sandbox',
    subtitle: 'Next.js • Interactive API Testing',
    position: [-30, 1.2, 19],
    radius: 5.0,
    type: 'project',
    itemId: 'proj-api-sandbox',
  },
  {
    id: 'interact-proj-signal',
    zoneId: 'projects',
    title: 'Signal Hub',
    subtitle: 'Next.js • Monitoring & Billing',
    position: [-42, 1.2, 30],
    radius: 5.0,
    type: 'project',
    itemId: 'proj-signal-hub',
  },
  {
    id: 'interact-proj-migration',
    zoneId: 'projects',
    title: 'NetBanking Admin Panel Migration',
    subtitle: 'React.js • TypeScript',
    position: [-30, 1.2, 30],
    radius: 5.0,
    type: 'project',
    itemId: 'proj-netbanking-migration',
  },

  // Education Mountain (2 shrines)
  {
    id: 'interact-edu-bca',
    zoneId: 'education',
    title: 'Bachelor of Computer Application',
    subtitle: 'Shree Umiya BCA College (2019 – 2022)',
    position: [26.5, 1.2, 19.5],
    radius: 5.2,
    type: 'education',
    itemId: 'edu-bca',
  },
  {
    id: 'interact-edu-mca',
    zoneId: 'education',
    title: 'Master of Computer Application',
    subtitle: 'LJ University (2022 – 2024)',
    position: [32.5, 4.2, 23.5],
    radius: 5.5,
    type: 'education',
    itemId: 'edu-mca',
  },

  // Achievement Castle
  {
    id: 'interact-achievements',
    zoneId: 'achievements',
    title: 'Hall of Milestones & AI Learning',
    subtitle: 'Career Progression & Continuous Learning',
    position: [0, 3.2, -50],
    radius: 6.5,
    type: 'achievement',
  },

  // Contact Island
  {
    id: 'interact-contact',
    zoneId: 'contact',
    title: 'Beacon of Connection',
    subtitle: 'Email, LinkedIn, GitHub & Resume',
    position: [0, 1.2, 41],
    radius: 6.0,
    type: 'contact',
  },
];

export interface BridgeSegment {
  start: [number, number];
  end: [number, number];
  width: number;
  startY: number;
  endY: number;
}

export const BRIDGES: BridgeSegment[] = [
  // Home -> Experience City
  { start: [-12.0, -8.0], end: [-23.2, -15.5], width: 4.2, startY: 0.16, endY: 0.16 },
  // Home -> Skills Forest
  { start: [12.3, -7.5], end: [22.9, -14.0], width: 4.2, startY: 0.16, endY: 0.16 },
  // Home -> Project Island
  { start: [-12.0, 8.0], end: [-24.0, 16.0], width: 4.2, startY: 0.16, endY: 0.16 },
  // Home -> Education Mountain
  { start: [11.8, 8.3], end: [21.4, 15.1], width: 4.2, startY: 0.16, endY: 0.16 },
  // Home -> Achievement Castle
  { start: [0, -14.4], end: [0, -33.6], width: 4.6, startY: 0.16, endY: 2.16 },
  // Home -> Contact Island
  { start: [0, 14.4], end: [0, 27.6], width: 4.2, startY: 0.16, endY: 0.16 },
];

function distToSegment(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number
): { dist: number; t: number } {
  const vx = bx - ax;
  const vz = bz - az;
  const wx = px - ax;
  const wz = pz - az;
  const lenSq = vx * vx + vz * vz;
  if (lenSq === 0) return { dist: Math.hypot(wx, wz), t: 0 };
  const t = Math.max(0, Math.min(1, (wx * vx + wz * vz) / lenSq));
  const projX = ax + t * vx;
  const projZ = az + t * vz;
  return { dist: Math.hypot(px - projX, pz - projZ), t };
}

/**
 * Returns { walkable, groundY, currentZone } for any (x, z) world coordinate.
 */
export function getWorldGroundAt(
  x: number,
  z: number
): { walkable: boolean; groundY: number; zoneId: ZoneId | null } {
  let islandWalkable = false;
  let islandY = -1.5;
  let zoneId: ZoneId | null = null;

  for (const zone of WORLD_ZONES) {
    const dx = x - zone.position[0];
    const dz = z - zone.position[2];
    const dist = Math.hypot(dx, dz);
    if (dist <= zone.radius) {
      islandWalkable = true;
      islandY = zone.position[1];
      zoneId = zone.id;

      // Education Mountain terrace at [38, 29]
      if (zone.id === 'education') {
        const terraceDist = Math.hypot(x - 38, z - 29);
        if (terraceDist <= 10.2) {
          islandY = 3.0;
        }
      }
      break;
    }
  }

  for (const bridge of BRIDGES) {
    const { dist, t } = distToSegment(
      x,
      z,
      bridge.start[0],
      bridge.start[1],
      bridge.end[0],
      bridge.end[1]
    );
    if (dist <= bridge.width * 0.52) {
      const arch = Math.sin(t * Math.PI) * 0.75;
      const base = bridge.startY + (bridge.endY - bridge.startY) * t;
      const bridgeY = base + arch;
      return {
        walkable: true,
        groundY: islandWalkable ? Math.max(islandY, bridgeY) : bridgeY,
        zoneId,
      };
    }
  }

  if (islandWalkable) {
    return { walkable: true, groundY: islandY, zoneId };
  }

  return { walkable: false, groundY: -1.5, zoneId: null };
}
