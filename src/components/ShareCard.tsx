import React, { useEffect, useRef, useState } from 'react';
import type { Match, UserDetails, Team } from '../types';

interface ShareCardProps {
  userDetails: UserDetails;
  matches: Record<string, Match>;
  onReset: () => void;
}

export const ShareCard: React.FC<ShareCardProps> = ({
  userDetails,
  matches,
  onReset,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloadUrl, setDownloadUrl] = useState('');

  const finalMatch = matches['F_1'];
  const champion = finalMatch?.winner;

  // Bracket coordinate mapping for R32 to Final on a 1600x1000 canvas
  const matchPositions: Record<string, { x: number; y: number; side: 'left' | 'right' | 'center' }> = {
    // Left Side - R32
    R32_1: { x: 50, y: 140, side: 'left' },
    R32_2: { x: 50, y: 240, side: 'left' },
    R32_3: { x: 50, y: 340, side: 'left' },
    R32_4: { x: 50, y: 440, side: 'left' },
    R32_5: { x: 50, y: 540, side: 'left' },
    R32_6: { x: 50, y: 640, side: 'left' },
    R32_7: { x: 50, y: 740, side: 'left' },
    R32_8: { x: 50, y: 840, side: 'left' },
    // Left Side - R16
    R16_1: { x: 210, y: 190, side: 'left' },
    R16_2: { x: 210, y: 390, side: 'left' },
    R16_3: { x: 210, y: 590, side: 'left' },
    R16_4: { x: 210, y: 790, side: 'left' },
    // Left Side - QF
    QF_1: { x: 370, y: 290, side: 'left' },
    QF_2: { x: 370, y: 690, side: 'left' },
    // Left Side - SF
    SF_1: { x: 530, y: 490, side: 'left' },

    // Center - Final
    F_1: { x: 710, y: 490, side: 'center' },

    // Right Side - SF
    SF_2: { x: 950, y: 490, side: 'right' },
    // Right Side - QF
    QF_3: { x: 1110, y: 290, side: 'right' },
    QF_4: { x: 1110, y: 690, side: 'right' },
    // Right Side - R16
    R16_5: { x: 1270, y: 190, side: 'right' },
    R16_6: { x: 1270, y: 390, side: 'right' },
    R16_7: { x: 1270, y: 590, side: 'right' },
    R16_8: { x: 1270, y: 790, side: 'right' },
    // Right Side - R32
    R32_9: { x: 1430, y: 140, side: 'right' },
    R32_10: { x: 1430, y: 240, side: 'right' },
    R32_11: { x: 1430, y: 340, side: 'right' },
    R32_12: { x: 1430, y: 440, side: 'right' },
    R32_13: { x: 1430, y: 540, side: 'right' },
    R32_14: { x: 1430, y: 640, side: 'right' },
    R32_15: { x: 1430, y: 740, side: 'right' },
    R32_16: { x: 1430, y: 840, side: 'right' },
  };

  const boxW = 120;
  const boxH = 44;

  useEffect(() => {
    if (!champion) return;

    const renderCard = async () => {
      setLoading(true);
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = 1600;
      const height = 1000;
      canvas.width = width;
      canvas.height = height;

      // 1. Collect all unique teams
      const uniqueTeams = new Map<string, Team>();
      Object.values(matches).forEach(m => {
        if (m.team1) uniqueTeams.set(m.team1.id, m.team1);
        if (m.team2) uniqueTeams.set(m.team2.id, m.team2);
      });
      if (champion) uniqueTeams.set(champion.id, champion);

      // Load all flags
      const flagImages = new Map<string, HTMLImageElement>();
      await Promise.all(
        Array.from(uniqueTeams.values()).map(async (team) => {
          try {
            const img = await loadImage(`https://flagcdn.com/w40/${team.flagCode}.png`);
            flagImages.set(team.id, img);
          } catch (err) {
            console.error(`Failed to load flag for ${team.name}`, err);
          }
        })
      );

      // Draw Light Background Gradient (Official FIFA-like theme)
      const grad = ctx.createRadialGradient(width / 2, height / 2, 100, width / 2, height / 2, height);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(1, '#f1f5f9'); // Very light slate gray edge
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Pitch-like aesthetic line overlays in faint green/blue
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.04)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 400, 0, Math.PI * 2);
      ctx.stroke();

      // Outer gold/blue border frame
      ctx.strokeStyle = '#1e3a8a'; // Deep FIFA Blue
      ctx.lineWidth = 6;
      ctx.strokeRect(15, 15, width - 30, height - 30);

      ctx.strokeStyle = '#d97706'; // Gold accent
      ctx.lineWidth = 2;
      ctx.strokeRect(22, 22, width - 44, height - 44);

      // 2. Header
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '800 36px Outfit, sans-serif';
      ctx.fillText('FIFA WORLD CUP 2026', width / 2, 50);

      ctx.fillStyle = '#475569';
      ctx.font = '600 15px Inter, sans-serif';
      ctx.fillText('MY TOURNAMENT PREDICTIONS BRACKET', width / 2, 90);

      // 3. Draw Connectors
      ctx.strokeStyle = '#cbd5e1'; // Light grey clean lines
      ctx.lineWidth = 2;

      const drawConnector = (fromId: string, toId: string) => {
        const fromPos = matchPositions[fromId];
        const toPos = matchPositions[toId];
        if (!fromPos || !toPos) return;

        ctx.beginPath();
        if (fromPos.side === 'left') {
          const xStart = fromPos.x + boxW;
          const yStart = fromPos.y + boxH / 2;
          const xEnd = toPos.x;
          const yEnd = toPos.y + boxH / 2;
          const xMid = (xStart + xEnd) / 2;
          
          ctx.moveTo(xStart, yStart);
          ctx.lineTo(xMid, yStart);
          ctx.lineTo(xMid, yEnd);
          ctx.lineTo(xEnd, yEnd);
        } else if (fromPos.side === 'right') {
          const xStart = fromPos.x;
          const yStart = fromPos.y + boxH / 2;
          const xEnd = toPos.x + boxW;
          const yEnd = toPos.y + boxH / 2;
          const xMid = (xStart + xEnd) / 2;

          ctx.moveTo(xStart, yStart);
          ctx.lineTo(xMid, yStart);
          ctx.lineTo(xMid, yEnd);
          ctx.lineTo(xEnd, yEnd);
        }
        ctx.stroke();
      };

      // Connect Left Side
      for (let i = 1; i <= 8; i++) {
        drawConnector(`R32_${i}`, `R16_${Math.ceil(i/2)}`);
      }
      for (let i = 1; i <= 4; i++) {
        drawConnector(`R16_${i}`, `QF_${Math.ceil(i/2)}`);
      }
      drawConnector('QF_1', 'SF_1');
      drawConnector('QF_2', 'SF_1');
      drawConnector('SF_1', 'F_1');

      // Connect Right Side
      for (let i = 9; i <= 16; i++) {
        drawConnector(`R32_${i}`, `R16_${Math.ceil((i-8)/2) + 4}`);
      }
      for (let i = 5; i <= 8; i++) {
        drawConnector(`R16_${i}`, `QF_${Math.ceil((i-4)/2) + 2}`);
      }
      drawConnector('QF_3', 'SF_2');
      drawConnector('QF_4', 'SF_2');
      drawConnector('SF_2', 'F_1');

      // 4. Draw Match Boxes
      Object.keys(matchPositions).forEach(matchId => {
        const match = matches[matchId];
        const pos = matchPositions[matchId];
        if (!match || !pos) return;

        const currentW = matchId === 'F_1' ? 180 : boxW;

        // Draw Box Background
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(pos.x, pos.y, currentW, boxH, 4);
        ctx.fill();
        ctx.stroke();

        const drawTeamInBox = (team: Team | null, label: string, yOffset: number) => {
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';

          if (team) {
            // Draw flag
            const flagImg = flagImages.get(team.id);
            if (flagImg) {
              ctx.drawImage(flagImg, pos.x + 6, pos.y + yOffset - 6, 18, 12);
            }

            // Draw text
            ctx.fillStyle = match.winner?.id === team.id ? '#10b981' : '#0f172a';
            ctx.font = match.winner?.id === team.id ? '700 11px Inter, sans-serif' : '500 11px Inter, sans-serif';
            ctx.fillText(team.name.substring(0, 11), pos.x + 28, pos.y + yOffset);
          } else {
            // Placeholder label
            ctx.fillStyle = '#94a3b8';
            ctx.font = 'italic 10px Inter, sans-serif';
            ctx.fillText(label, pos.x + 8, pos.y + yOffset);
          }
        };

        drawTeamInBox(match.team1, match.label1, 13);
        drawTeamInBox(match.team2, match.label2, 31);
      });

      // 5. Draw Champion display
      const champX = width / 2;
      const champY = 190;

      // Draw Trophy
      ctx.textAlign = 'center';
      ctx.font = '56px Arial';
      ctx.fillText('🏆', champX, champY - 45);

      ctx.fillStyle = '#d97706'; // Gold
      ctx.font = '800 14px Inter, sans-serif';
      ctx.fillText('2026 WORLD CUP CHAMPION', champX, champY + 15);

      ctx.fillStyle = '#1e3a8a'; // Deep blue
      ctx.font = '800 36px Outfit, sans-serif';
      ctx.fillText(champion.name.toUpperCase(), champX, champY + 52);

      // Flag container
      const champFlag = flagImages.get(champion.id);
      if (champFlag) {
        ctx.save();
        ctx.strokeStyle = 'rgba(0,0,0,0.08)';
        ctx.lineWidth = 1;
        ctx.strokeRect(champX - 35, champY + 80, 70, 46);
        ctx.drawImage(champFlag, champX - 35, champY + 80, 70, 46);
        ctx.restore();
      }

      // 6. Footer (Credentials & Branding)
      const footerY = height - 55;
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.beginPath();
      ctx.moveTo(50, footerY - 20);
      ctx.lineTo(width - 50, footerY - 20);
      ctx.stroke();

      // Predicted By (Left aligned)
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#64748b';
      ctx.font = '600 11px Inter, sans-serif';
      ctx.fillText('PREDICTED BY', 50, footerY - 5);
      
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '700 15px Outfit, sans-serif';
      ctx.fillText(userDetails.name.toUpperCase(), 50, footerY + 14);
      
      ctx.fillStyle = '#64748b';
      ctx.font = '500 12px Inter, sans-serif';
      ctx.fillText(userDetails.email, 50, footerY + 31);

      // Branding (Right aligned)
      ctx.textAlign = 'right';
      ctx.fillStyle = '#64748b';
      ctx.font = '700 13px Outfit, sans-serif';
      ctx.fillText('FIFA 2026 BRACKET PREDICTOR', width - 50, footerY + 3);

      ctx.fillStyle = '#10b981';
      ctx.font = '600 12px Inter, sans-serif';
      ctx.fillText('WC2026.PREDICTOR.COM', width - 50, footerY + 21);

      setDownloadUrl(canvas.toDataURL('image/png'));
      setLoading(false);
    };

    renderCard();
  }, [champion, matches, userDetails]);

  const loadImage = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(e);
      img.src = src;
    });
  };

  return (
    <div className="summary-screen fade-in" style={{ maxWidth: '1000px' }}>
      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          <h2 className="section-title" style={{ fontSize: '1.8rem', color: 'var(--secondary)' }}>Your Predictions Card</h2>
          <p className="section-desc">
            Your World Cup 2026 bracket predictions are completed successfully! Download your prediction card below.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          {/* Card Preview Area */}
          <div style={{ width: '100%', position: 'relative', background: '#ffffff', border: '1px solid var(--border-clean)', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.06)' }}>
            {loading && (
              <div style={{ width: '100%', height: '360px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                Generating full predictions bracket card...
              </div>
            )}
            <canvas 
              ref={canvasRef} 
              style={{ 
                width: '100%', 
                height: 'auto', 
                display: loading ? 'none' : 'block',
                background: '#ffffff'
              }}
            />
          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', gap: '1rem', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a 
              href={downloadUrl} 
              download={`wc2026_predictor_${userDetails.name.toLowerCase().replace(/\s+/g, '_')}.png`} 
              className="btn btn-primary"
              style={{ padding: '0.85rem 2.5rem', fontSize: '1rem', fontWeight: 'bold', textDecoration: 'none' }}
            >
              📥 Download Card (PNG)
            </a>

            <button 
              className="btn btn-secondary" 
              onClick={onReset}
              style={{ padding: '0.85rem 2rem' }}
            >
              Predict Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ShareCard;
