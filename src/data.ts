import type { Group, Team } from './types';

export const TEAMS: Record<string, Team> = {
  // Group A
  mexico: { id: 'mexico', name: 'Mexico', flagCode: 'mx', rank: 15, group: 'A' },
  south_africa: { id: 'south_africa', name: 'South Africa', flagCode: 'za', rank: 59, group: 'A' },
  korea_republic: { id: 'korea_republic', name: 'Korea Republic', flagCode: 'kr', rank: 23, group: 'A' },
  czechia: { id: 'czechia', name: 'Czechia', flagCode: 'cz', rank: 35, group: 'A' },

  // Group B
  canada: { id: 'canada', name: 'Canada', flagCode: 'ca', rank: 40, group: 'B' },
  bosnia: { id: 'bosnia', name: 'Bosnia & Herz.', flagCode: 'ba', rank: 74, group: 'B' },
  qatar: { id: 'qatar', name: 'Qatar', flagCode: 'qa', rank: 34, group: 'B' },
  switzerland: { id: 'switzerland', name: 'Switzerland', flagCode: 'ch', rank: 19, group: 'B' },

  // Group C
  brazil: { id: 'brazil', name: 'Brazil', flagCode: 'br', rank: 5, group: 'C' },
  morocco: { id: 'morocco', name: 'Morocco', flagCode: 'ma', rank: 14, group: 'C' },
  haiti: { id: 'haiti', name: 'Haiti', flagCode: 'ht', rank: 86, group: 'C' },
  scotland: { id: 'scotland', name: 'Scotland', flagCode: 'gb-sct', rank: 51, group: 'C' },

  // Group D
  usa: { id: 'usa', name: 'USA', flagCode: 'us', rank: 17, group: 'D' },
  paraguay: { id: 'paraguay', name: 'Paraguay', flagCode: 'py', rank: 56, group: 'D' },
  australia: { id: 'australia', name: 'Australia', flagCode: 'au', rank: 25, group: 'D' },
  turkiye: { id: 'turkiye', name: 'Türkiye', flagCode: 'tr', rank: 27, group: 'D' },

  // Group E
  germany: { id: 'germany', name: 'Germany', flagCode: 'de', rank: 16, group: 'E' },
  curacao: { id: 'curacao', name: 'Curaçao', flagCode: 'cw', rank: 91, group: 'E' },
  ivory_coast: { id: 'ivory_coast', name: 'Ivory Coast', flagCode: 'ci', rank: 38, group: 'E' },
  ecuador: { id: 'ecuador', name: 'Ecuador', flagCode: 'ec', rank: 30, group: 'E' },

  // Group F
  netherlands: { id: 'netherlands', name: 'Netherlands', flagCode: 'nl', rank: 7, group: 'F' },
  japan: { id: 'japan', name: 'Japan', flagCode: 'jp', rank: 18, group: 'F' },
  sweden: { id: 'sweden', name: 'Sweden', flagCode: 'se', rank: 25, group: 'F' },
  tunisia: { id: 'tunisia', name: 'Tunisia', flagCode: 'tn', rank: 41, group: 'F' },

  // Group G
  belgium: { id: 'belgium', name: 'Belgium', flagCode: 'be', rank: 6, group: 'G' },
  egypt: { id: 'egypt', name: 'Egypt', flagCode: 'eg', rank: 36, group: 'G' },
  ir_iran: { id: 'ir_iran', name: 'IR Iran', flagCode: 'ir', rank: 21, group: 'G' },
  new_zealand: { id: 'new_zealand', name: 'New Zealand', flagCode: 'nz', rank: 107, group: 'G' },

  // Group H
  spain: { id: 'spain', name: 'Spain', flagCode: 'es', rank: 3, group: 'H' },
  cabo_verde: { id: 'cabo_verde', name: 'Cabo Verde', flagCode: 'cv', rank: 65, group: 'H' },
  saudi_arabia: { id: 'saudi_arabia', name: 'Saudi Arabia', flagCode: 'sa', rank: 56, group: 'H' },
  uruguay: { id: 'uruguay', name: 'Uruguay', flagCode: 'uy', rank: 15, group: 'H' },

  // Group I
  france: { id: 'france', name: 'France', flagCode: 'fr', rank: 2, group: 'I' },
  senegal: { id: 'senegal', name: 'Senegal', flagCode: 'sn', rank: 20, group: 'I' },
  iraq: { id: 'iraq', name: 'Iraq', flagCode: 'iq', rank: 55, group: 'I' },
  norway: { id: 'norway', name: 'Norway', flagCode: 'no', rank: 47, group: 'I' },

  // Group J
  argentina: { id: 'argentina', name: 'Argentina', flagCode: 'ar', rank: 1, group: 'J' },
  algeria: { id: 'algeria', name: 'Algeria', flagCode: 'dz', rank: 44, group: 'J' },
  austria: { id: 'austria', name: 'Austria', flagCode: 'at', rank: 22, group: 'J' },
  jordan: { id: 'jordan', name: 'Jordan', flagCode: 'jo', rank: 71, group: 'J' },

  // Group K
  portugal: { id: 'portugal', name: 'Portugal', flagCode: 'pt', rank: 8, group: 'K' },
  congo_dr: { id: 'congo_dr', name: 'Congo DR', flagCode: 'cd', rank: 60, group: 'K' },
  uzbekistan: { id: 'uzbekistan', name: 'Uzbekistan', flagCode: 'uz', rank: 66, group: 'K' },
  colombia: { id: 'colombia', name: 'Colombia', flagCode: 'co', rank: 12, group: 'K' },

  // Group L
  england: { id: 'england', name: 'England', flagCode: 'gb-eng', rank: 4, group: 'L' },
  croatia: { id: 'croatia', name: 'Croatia', flagCode: 'hr', rank: 11, group: 'L' },
  ghana: { id: 'ghana', name: 'Ghana', flagCode: 'gh', rank: 64, group: 'L' },
  panama: { id: 'panama', name: 'Panama', flagCode: 'pa', rank: 43, group: 'L' },
};

export const GROUPS: Group[] = [
  { id: 'A', name: 'Group A', teams: [TEAMS.mexico, TEAMS.south_africa, TEAMS.korea_republic, TEAMS.czechia] },
  { id: 'B', name: 'Group B', teams: [TEAMS.canada, TEAMS.bosnia, TEAMS.qatar, TEAMS.switzerland] },
  { id: 'C', name: 'Group C', teams: [TEAMS.brazil, TEAMS.morocco, TEAMS.haiti, TEAMS.scotland] },
  { id: 'D', name: 'Group D', teams: [TEAMS.usa, TEAMS.paraguay, TEAMS.australia, TEAMS.turkiye] },
  { id: 'E', name: 'Group E', teams: [TEAMS.germany, TEAMS.curacao, TEAMS.ivory_coast, TEAMS.ecuador] },
  { id: 'F', name: 'Group F', teams: [TEAMS.netherlands, TEAMS.japan, TEAMS.sweden, TEAMS.tunisia] },
  { id: 'G', name: 'Group G', teams: [TEAMS.belgium, TEAMS.egypt, TEAMS.ir_iran, TEAMS.new_zealand] },
  { id: 'H', name: 'Group H', teams: [TEAMS.spain, TEAMS.cabo_verde, TEAMS.saudi_arabia, TEAMS.uruguay] },
  { id: 'I', name: 'Group I', teams: [TEAMS.france, TEAMS.senegal, TEAMS.iraq, TEAMS.norway] },
  { id: 'J', name: 'Group J', teams: [TEAMS.argentina, TEAMS.algeria, TEAMS.austria, TEAMS.jordan] },
  { id: 'K', name: 'Group K', teams: [TEAMS.portugal, TEAMS.congo_dr, TEAMS.uzbekistan, TEAMS.colombia] },
  { id: 'L', name: 'Group L', teams: [TEAMS.england, TEAMS.croatia, TEAMS.ghana, TEAMS.panama] },
];
