import type { Team, Match } from './types';

/**
 * Backtracking algorithm to match 8 qualified 3rd-place teams to the 8 bracket slots.
 * Slots hosts: E, I, D, G, A, L, B, K (corresponds to Matches 1, 2, 7, 8, 11, 12, 15, 16).
 * Constraint: A team from group X cannot be assigned to host slot X.
 */
export function allocateThirdPlaceTeams(qualifiedTeams: Team[]): Record<string, Team> {
  const slots = ['E', 'I', 'D', 'G', 'A', 'L', 'B', 'K'];
  const assignment: Record<string, Team> = {}; // slotGroup -> Team
  const used = new Set<string>();

  function backtrack(slotIdx: number): boolean {
    if (slotIdx === slots.length) {
      return true;
    }
    const currentSlotGroup = slots[slotIdx];
    for (const team of qualifiedTeams) {
      if (!used.has(team.id) && team.group !== currentSlotGroup) {
        used.add(team.id);
        assignment[currentSlotGroup] = team;
        if (backtrack(slotIdx + 1)) {
          return true;
        }
        used.delete(team.id);
        delete assignment[currentSlotGroup];
      }
    }
    return false;
  }

  // Deterministically sort to make assignment stable
  const sortedTeams = [...qualifiedTeams].sort((a, b) => a.group.localeCompare(b.group));

  if (backtrack(0)) {
    return assignment;
  }

  // Fallback: If backtracking fails (highly improbable), map slots in order
  const fallbackAssignment: Record<string, Team> = {};
  for (let i = 0; i < slots.length; i++) {
    fallbackAssignment[slots[i]] = sortedTeams[i % sortedTeams.length];
  }
  return fallbackAssignment;
}

export function initializeMatches(): Record<string, Match> {
  const matches: Record<string, Match> = {};

  // R32 Matches Setup (as per the user's provided diagram)
  const r32Config: [string, string, string, string, 1 | 2][] = [
    ['R32_1', '1E', '3rd', 'R16_1', 1],
    ['R32_2', '1I', '3rd', 'R16_1', 2],
    ['R32_3', '2A', '2B', 'R16_2', 1],
    ['R32_4', '1F', '2C', 'R16_2', 2],
    ['R32_5', '2K', '2L', 'R16_3', 1],
    ['R32_6', '1H', '2J', 'R16_3', 2],
    ['R32_7', '1D', '3rd', 'R16_4', 1],
    ['R32_8', '1G', '3rd', 'R16_4', 2],
    ['R32_9', '1C', '2F', 'R16_5', 1],
    ['R32_10', '2E', '2I', 'R16_5', 2],
    ['R32_11', '1A', '3rd', 'R16_6', 1],
    ['R32_12', '1L', '3rd', 'R16_6', 2],
    ['R32_13', '1J', '2H', 'R16_7', 1],
    ['R32_14', '2D', '2G', 'R16_7', 2],
    ['R32_15', '1B', '3rd', 'R16_8', 1],
    ['R32_16', '1K', '3rd', 'R16_8', 2],
  ];

  r32Config.forEach(([id, label1, label2, nextMatchId, slotIndex]) => {
    matches[id] = {
      id,
      round: 'R32',
      team1: null,
      team2: null,
      winner: null,
      label1,
      label2,
      nextMatchId,
      slotIndex,
    };
  });

  // R16 Matches Setup
  const r16Config: [string, string, string, string, 1 | 2][] = [
    ['R16_1', 'Winner R32_1', 'Winner R32_2', 'QF_1', 1],
    ['R16_2', 'Winner R32_3', 'Winner R32_4', 'QF_1', 2],
    ['R16_3', 'Winner R32_5', 'Winner R32_6', 'QF_2', 1],
    ['R16_4', 'Winner R32_7', 'Winner R32_8', 'QF_2', 2],
    ['R16_5', 'Winner R32_9', 'Winner R32_10', 'QF_3', 1],
    ['R16_6', 'Winner R32_11', 'Winner R32_12', 'QF_3', 2],
    ['R16_7', 'Winner R32_13', 'Winner R32_14', 'QF_4', 1],
    ['R16_8', 'Winner R32_15', 'Winner R32_16', 'QF_4', 2],
  ];

  r16Config.forEach(([id, label1, label2, nextMatchId, slotIndex]) => {
    matches[id] = {
      id,
      round: 'R16',
      team1: null,
      team2: null,
      winner: null,
      label1,
      label2,
      nextMatchId,
      slotIndex,
    };
  });

  // Quarterfinals Setup
  const qfConfig: [string, string, string, string, 1 | 2][] = [
    ['QF_1', 'Winner R16_1', 'Winner R16_2', 'SF_1', 1],
    ['QF_2', 'Winner R16_3', 'Winner R16_4', 'SF_1', 2],
    ['QF_3', 'Winner R16_5', 'Winner R16_6', 'SF_2', 1],
    ['QF_4', 'Winner R16_7', 'Winner R16_8', 'SF_2', 2],
  ];

  qfConfig.forEach(([id, label1, label2, nextMatchId, slotIndex]) => {
    matches[id] = {
      id,
      round: 'QF',
      team1: null,
      team2: null,
      winner: null,
      label1,
      label2,
      nextMatchId,
      slotIndex,
    };
  });

  // Semifinals Setup
  const sfConfig: [string, string, string, string, 1 | 2][] = [
    ['SF_1', 'Winner QF_1', 'Winner QF_2', 'F_1', 1],
    ['SF_2', 'Winner QF_3', 'Winner QF_4', 'F_1', 2],
  ];

  sfConfig.forEach(([id, label1, label2, nextMatchId, slotIndex]) => {
    matches[id] = {
      id,
      round: 'SF',
      team1: null,
      team2: null,
      winner: null,
      label1,
      label2,
      nextMatchId,
      slotIndex,
    };
  });

  // Final Setup
  matches['F_1'] = {
    id: 'F_1',
    round: 'F',
    team1: null,
    team2: null,
    winner: null,
    label1: 'Winner SF_1',
    label2: 'Winner SF_2',
    nextMatchId: null,
    slotIndex: 1,
  };

  return matches;
}

export function triggerConfetti() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

  const colors = ['#f43f5e', '#3b82f6', '#10b981', '#eab308', '#a855f7', '#06b6d4'];
  const particles: Array<{
    x: number;
    y: number;
    size: number;
    color: string;
    speedX: number;
    speedY: number;
    rotation: number;
    rotationSpeed: number;
  }> = [];

  for (let i = 0; i < 150; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2 - 50,
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedX: (Math.random() - 0.5) * 15,
      speedY: (Math.random() - 0.5) * 15 - 8,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10
    });
  }

  let animationFrameId: number;
  const startTime = Date.now();

  function animate() {
    if (Date.now() - startTime > 4000) {
      if (document.body.contains(canvas)) {
        document.body.removeChild(canvas);
      }
      cancelAnimationFrame(animationFrameId);
      return;
    }

    ctx!.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.speedY += 0.2; // gravity
      p.rotation += p.rotationSpeed;

      ctx!.save();
      ctx!.translate(p.x, p.y);
      ctx!.rotate((p.rotation * Math.PI) / 180);
      ctx!.fillStyle = p.color;
      ctx!.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx!.restore();
    });

    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}
