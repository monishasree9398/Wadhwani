/**
 * Central startup configuration.
 * Change `name` here to update the startup branding across the entire platform.
 */
export const APP_CONFIG = {
  name: 'Vericore',
  tagline: 'Hire engineers for what they can do, not what their resumes say.',
  market: 'Bengaluru, Karnataka, India',
  shortMarket: 'Bengaluru',
  version: 'Hackathon MVP Prototype',
  demoDisclaimer:
    'Illustrative demo data only. All profiles, colleges, companies, scores, and verification statuses are simulated for hackathon demonstration and do not imply endorsement or partnership.',
  colors: {
    primaryNavy: '#142B4A',
    darkNavy: '#0B1B30',
    accentYellow: '#F2C94C',
    background: '#F7F8FA',
    white: '#FFFFFF',
    primaryText: '#202938',
    secondaryText: '#758195',
  },
  scoringPolicy: {
    dimension: 'Technical Correctness',
    maxScore: 100,
    note: 'Technical correctness is the sole scoring dimension in this prototype. Assessment results reflect evidence of competence in the specific skill tested, not universal engineering ability.',
  },
  disciplines: ['Mechanical Engineering', 'Civil Engineering'],
  proficiencyLevels: ['Foundational', 'Intermediate', 'Applied'],
  colleges: [
    'RV College of Engineering',
    'BMS College of Engineering',
    'Ramaiah Institute of Technology',
    'PES University',
  ],
  bengaluruLocations: [
    'Whitefield, Bengaluru',
    'Peenya Industrial Area, Bengaluru',
    'Electronic City, Bengaluru',
    'Hebbal, Bengaluru',
    'Koramangala, Bengaluru',
    'Manyata Tech Park, Bengaluru',
    'Bommasandra Industrial Area, Bengaluru',
    'Yeshwanthpur, Bengaluru',
  ],
};
