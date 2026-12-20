/**
 * Illustrative mock data for the Bengaluru Mechanical & Civil Engineering
 * Talent Verification Platform hackathon prototype.
 *
 * NOTE: Colleges listed are recognizable Bengaluru institutions used strictly
 * as fictional student backgrounds. No affiliation, partnership, or endorsement
 * is implied. All companies, people, scores, and submissions are fictional.
 */

export const SKILL_CATALOG = {
  'Mechanical Engineering': [
    'CAD & Component Design',
    'Manufacturing Process Selection',
    'Materials & Tolerances',
    'GD&T',
    'Shaft & Coupling Design',
    'Mechanical Systems',
    'Thermal System Design',
    'Engineering Drawings',
  ],
  'Civil Engineering': [
    'Structural Load Analysis',
    'Building Floor Plan Design',
    'Quantity Estimation',
    'Concrete Mix Design',
    'Construction Planning',
    'RCC Detailing',
    'BBS Preparation',
    'Site Scheduling',
  ],
};

export const CURRENT_STUDENT_ID = 'cand-arjun';

export const ASSESSMENTS = [
  {
    id: 'mech-shaft-coupling',
    code: 'ME-204',
    title: 'Shaft Coupling Design',
    branch: 'Mechanical Engineering',
    type: 'Design Challenge',
    difficulty: 'Intermediate',
    duration: '90 min',
    skills: ['Shaft & Coupling Design', 'CAD & Component Design', 'Materials & Tolerances', 'GD&T'],
    status: 'Completed',
    diagramType: 'shaft-coupling',
    shortDescription:
      'Size and detail a rigid flange coupling transmitting 15 kW at 960 RPM between an electric motor and a centrifugal pump shaft.',
    brief:
      'Design a cast-iron protected rigid flange coupling connecting a 15 kW induction motor operating at 960 RPM to a steady-load centrifugal pump. Determine the shaft diameter, key cross-section, hub dimensions, flange thickness, and bolt circle specification. Produce a dimensioned 2D assembly drawing with standard H7/k6 interference fit callouts and material specifications.',
    constraints: [
      'Transmitted power: 15 kW at 960 RPM (service factor 1.25 for steady pump load)',
      'Shaft & key material: C45 medium-carbon steel (yield strength 380 MPa, FoS ≥ 3.0)',
      'Flange material: Grey cast iron FG 200 (allowable shear stress 15 MPa)',
      'Fasteners: 4x M10 Grade 8.8 hex bolts on a computed pitch circle diameter',
      'Keyway & hub bore must specify ISO fit tolerances (H7/js6 or H7/k6)',
    ],
    submissionFormat: [
      'PDF calculation sheet detailing torque, shaft diameter, and shear/crushing checks',
      'Dimensioned 2D CAD assembly drawing (front elevation + side flange view)',
      'Bill of Materials table specifying grade, quantity, and surface finish',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Torque, shaft diameter, and bolt shear stress bounds',
        detail: 'Validates computed design torque (186.5 N·m with service factor) and minimum shaft diameter (≥ 35 mm) against permissible stress envelopes.',
      },
      {
        stage: 'Automated Checks',
        item: 'Key length and crushing stress verification',
        detail: 'Checks parallel key standard cross-section per IS 2048 and confirms shear and bearing stress safety margins.',
      },
      {
        stage: 'Expert Review',
        item: 'Drawing completeness, GD&T, and manufacturability',
        detail: 'An industry mechanical engineer reviews hub concentricity callouts, bolt clearance pockets, chamfer details, and BOM accuracy.',
      },
    ],
    sampleSubmission: {
      submittedDate: '12 Dec 2026',
      fileName: 'Arjun_Nair_ME204_FlangeCoupling_RevB.pdf',
      drawingFile: 'FC-35-GA-Sheet1.dwg (static preview)',
      technicalCorrectnessScore: 88,
      evaluationStatus: 'Evaluated',
      verificationStatus: 'Verified',
      automatedCheckSummary: '9 / 10 constraint checks passed',
      expertReviewerNote:
        'Accurate design torque derivation and sound bolt shear verification. Key crushing stress check correctly uses IS 2048 10×8 key geometry. Minor deduction: hub bore tolerance was specified as H7/p6 instead of H7/k6 for detachable pump maintenance, and flange outer rim chamfer depth was omitted on Section A-A.',
      keyOutputs: [
        { label: 'Design Torque (incl. SF 1.25)', value: '186.5 N·m', status: 'pass' },
        { label: 'Selected Shaft Diameter', value: 'Ø 35 mm (IS standard)', status: 'pass' },
        { label: 'Bolt Shear Stress (4× M10)', value: '19.4 MPa (limit 60 MPa)', status: 'pass' },
        { label: 'Key Crushing Check (10×8×50)', value: '53.3 MPa (limit 95 MPa)', status: 'pass' },
        { label: 'Hub Bore Fit Specification', value: 'Ø35 H7/p6 (flagged)', status: 'flag' },
      ],
    },
  },
  {
    id: 'mech-component-design',
    code: 'ME-112',
    title: 'Mechanical Component Design',
    branch: 'Mechanical Engineering',
    type: 'CAD Modelling',
    difficulty: 'Intermediate',
    duration: '75 min',
    skills: ['CAD & Component Design', 'Engineering Drawings', 'Mechanical Systems'],
    status: 'Completed',
    diagramType: 'bracket-drawing',
    shortDescription:
      'Design a lightweight cast-aluminium L-bracket carrying an eccentric vertical load of 4.2 kN with deflection under 0.25 mm.',
    brief:
      'Create a manufacturable mounting bracket for a conveyor sensor frame subjected to a static 4.2 kN eccentric vertical load at 85 mm offset from the mounting face. Include stiffening gussets, mounting slot tolerances, and fillet radii appropriate for gravity die casting.',
    constraints: [
      'Material: AlSi10Mg cast aluminium (allowable bending stress 90 MPa)',
      'Maximum vertical tip deflection: ≤ 0.25 mm under 4.2 kN load',
      'Minimum wall thickness: 6 mm; internal corner fillet radius ≥ 4 mm',
      '4× Ø11 mm slotted mounting holes aligned on 90 × 60 mm datum grid',
    ],
    submissionFormat: [
      'Orthographic 3-view engineering drawing with datum references',
      'Hand calculation or FEA boundary-condition summary sheet',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Wall thickness and slot pitch geometry validation',
        detail: 'Ensures minimum draft/fillet clearances and bolt-to-edge distance ratios.',
      },
      {
        stage: 'Expert Review',
        item: 'Load path logic and gusset placement',
        detail: 'Industry reviewer checks bending stress reduction via rib geometry and practical casting release.',
      },
    ],
    sampleSubmission: {
      submittedDate: '04 Dec 2026',
      fileName: 'Arjun_Nair_ME112_SensorBracket.pdf',
      drawingFile: 'SB-042-Orthographic.pdf (static preview)',
      technicalCorrectnessScore: 84,
      evaluationStatus: 'Evaluated',
      verificationStatus: 'Verified',
      automatedCheckSummary: '8 / 9 constraint checks passed',
      expertReviewerNote:
        'Effective gusset rib alignment along the principal bending plane keeps deflection within 0.19 mm. Datum A/B callouts are consistent across all three orthographic views. Edge distance at the upper-right slot is marginally below 1.5× bolt diameter.',
      keyOutputs: [
        { label: 'Max Bending Stress', value: '68.2 MPa (limit 90 MPa)', status: 'pass' },
        { label: 'Tip Deflection', value: '0.19 mm (limit 0.25 mm)', status: 'pass' },
        { label: 'Minimum Wall Thickness', value: '6.5 mm', status: 'pass' },
        { label: 'Upper Slot Edge Distance', value: '14.5 mm (min 16.5 mm)', status: 'flag' },
      ],
    },
  },
  {
    id: 'mech-manufacturing-selection',
    code: 'ME-215',
    title: 'Manufacturing Process Selection',
    branch: 'Mechanical Engineering',
    type: 'Technical Analysis',
    difficulty: 'Foundational',
    duration: '60 min',
    skills: ['Manufacturing Process Selection', 'Materials & Tolerances'],
    status: 'Completed',
    diagramType: 'manufacturing-process',
    shortDescription:
      'Select primary and secondary manufacturing processes for an automotive gear housing produced at 25,000 units/year in Bengaluru.',
    brief:
      'Given a 2.8 kg precision gear housing requiring ±0.05 mm bearing bore concentricity and an annual batch volume of 25,000 units, select an appropriate primary forming route, secondary CNC machining sequence, and heat/surface treatment workflow.',
    constraints: [
      'Annual demand: 25,000 units across 2 shift lines',
      'Bearing bore tolerance: Ø52 H7 (±0.015 mm), surface finish Ra 1.6 µm',
      'Non-critical exterior surfaces: Ra 6.3 µm as-cast',
      'Account for tooling amortisation and cycle-time bottlenecks',
    ],
    submissionFormat: [
      'Process flow routing sheet with cycle times and tolerance allocation',
      'Material and surface treatment justification memo (max 2 pages)',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Tolerance-capability alignment check',
        detail: 'Flags mismatches between selected forming process tolerance capability and drawing requirements.',
      },
      {
        stage: 'Expert Review',
        item: 'Process sequencing and fixture datum strategy',
        detail: 'Checks datum consistency between casting location pads and finish-boring operations.',
      },
    ],
    sampleSubmission: {
      submittedDate: '21 Nov 2026',
      fileName: 'Arjun_Nair_ME215_ProcessRouting.pdf',
      drawingFile: 'GH-Routing-Diagram.pdf (static preview)',
      technicalCorrectnessScore: 91,
      evaluationStatus: 'Evaluated',
      verificationStatus: 'Verified',
      automatedCheckSummary: '10 / 10 constraint checks passed',
      expertReviewerNote:
        'Strong selection of high-pressure die casting (ADC12) paired with finish boring on a twin-spindle VMC for the Ø52 H7 bores. Fixture datums prevent tolerance stack-up across the oil-seal housing face.',
      keyOutputs: [
        { label: 'Primary Forming Route', value: 'HPDC (ADC12 Aluminium)', status: 'pass' },
        { label: 'Finish Bore Operation', value: 'CNC Fine Boring (H7)', status: 'pass' },
        { label: 'Cycle Time Match', value: '148 s / unit (meets target)', status: 'pass' },
        { label: 'Datum Stack-up Check', value: 'Single-setup reference', status: 'pass' },
      ],
    },
  },
  {
    id: 'mech-material-tolerance',
    code: 'ME-301',
    title: 'Material and Tolerance Analysis',
    branch: 'Mechanical Engineering',
    type: 'Technical Analysis',
    difficulty: 'Applied',
    duration: '80 min',
    skills: ['Materials & Tolerances', 'GD&T', 'Engineering Drawings'],
    status: 'Available',
    diagramType: 'tolerance-stack',
    shortDescription:
      'Perform worst-case and RSS tolerance stack-up analysis for a multi-part bearing housing assembly under thermal expansion.',
    brief:
      'Evaluate axial end-play clearance across a 5-component shaft-bearing sub-assembly operating between 20°C and 85°C. Specify GD&T position and flatness controls to prevent binding while limiting axial rattle to 0.35 mm.',
    constraints: [
      'Operating range: 20°C to 85°C (steel shaft vs aluminium housing)',
      'Required minimum hot clearance: ≥ 0.04 mm; max cold clearance: ≤ 0.35 mm',
      'Apply ISO 1101 / ASME Y14.5 feature control frames',
    ],
    submissionFormat: [
      '1D tolerance stack-up loop table (Worst-Case & RSS)',
      'Annotated cross-section drawing with updated tolerances',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Thermal expansion & RSS interval computation',
        detail: 'Checks differential thermal growth and resultant min/max axial gap.',
      },
      {
        stage: 'Expert Review',
        item: 'GD&T syntax and functional datum relevance',
        detail: 'Verifies modifier usage (MMC/RFS) and realistic shop-floor inspection methods.',
      },
    ],
  },
  {
    id: 'mech-thermal-system',
    code: 'ME-308',
    title: 'Thermal System Design',
    branch: 'Mechanical Engineering',
    type: 'Design Challenge',
    difficulty: 'Applied',
    duration: '100 min',
    skills: ['Thermal System Design', 'Mechanical Systems'],
    status: 'Available',
    diagramType: 'heat-exchanger',
    shortDescription:
      'Size a shell-and-tube oil cooler maintaining hydraulic oil exit temperature below 55°C at continuous duty.',
    brief:
      'Determine the required heat transfer surface area, tube count, baffle spacing, and allowable pressure drop for a single-pass shell, two-pass tube hydraulic oil cooler serving an industrial press unit.',
    constraints: [
      'Hydraulic oil inlet: 78°C, required outlet: ≤ 55°C, flow rate 1.4 kg/s',
      'Cooling water inlet: 28°C, max outlet: 38°C',
      'Fouling factor: 0.0002 m²·K/W; tube side pressure drop ≤ 45 kPa',
    ],
    submissionFormat: [
      'LMTD calculation sheet and iterative overall U-value estimation',
      'Tube-sheet layout sketch with baffle pitch specification',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Energy balance and LMTD correction factor',
        detail: 'Checks heat duty consistency and F-factor validity for 1-2 shell-and-tube pass.',
      },
      {
        stage: 'Expert Review',
        item: 'Pressure drop trade-off and maintenance clearance',
        detail: 'Assesses tube velocity bounds and cleaning access.',
      },
    ],
  },
  {
    id: 'civil-structural-load',
    code: 'CE-202',
    title: 'Structural Load Analysis',
    branch: 'Civil Engineering',
    type: 'Design Challenge',
    difficulty: 'Intermediate',
    duration: '90 min',
    skills: ['Structural Load Analysis', 'RCC Detailing'],
    status: 'Available',
    diagramType: 'structural-load',
    shortDescription:
      'Compute dead, live, and factored load distribution across a 2-span RCC office floor beam per IS 456:2000 and IS 875.',
    brief:
      'Analyse an interior continuous RCC beam (spans 5.2 m and 4.8 m) supporting a 150 mm two-way slab in a G+4 commercial office building in Bengaluru (Seismic Zone II). Determine factored bending moments, shear forces, and critical reinforcement curtailment sections.',
    constraints: [
      'Code compliance: IS 456:2000 (Limit State Method) and IS 875 Part 1 & 2',
      'Imposed floor load: 4.0 kN/m²; floor finish: 1.5 kN/m²; slab thickness: 150 mm',
      'Concrete grade M25; reinforcement steel Fe 500D',
      'Clear cover 25 mm; preliminary beam size 300 × 500 mm',
    ],
    submissionFormat: [
      'Load calculation sheet showing tributary slab transfer and factored load diagram',
      'Bending Moment Diagram (BMD), Shear Force Diagram (SFD), and reinforcement sketch',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Factored load, reaction equilibrium, and BMD/SFD extrema',
        detail: 'Validates dead + live load factoring (1.5×) and peak hogging/sagging moment envelope.',
      },
      {
        stage: 'Expert Review',
        item: 'Reinforcement detailing and development length checks',
        detail: 'Practising structural engineer reviews bar curtailment, stirrup spacing near supports, and crack-width control.',
      },
    ],
    sampleSubmission: {
      submittedDate: '10 Dec 2026',
      fileName: 'Ananya_Reddy_CE202_BeamLoadAnalysis.pdf',
      drawingFile: 'B2-SFD-BMD-Rev2.pdf (static preview)',
      technicalCorrectnessScore: 92,
      evaluationStatus: 'Evaluated',
      verificationStatus: 'Verified',
      automatedCheckSummary: '10 / 10 constraint checks passed',
      expertReviewerNote:
        'Clean tributary load breakdown and accurate IS 456 moment coefficients. Stirrup zoning (2L-Ø8 @ 125 mm c/c near support, 200 mm c/c mid-span) satisfies shear demand with proper anchorage lengths.',
      keyOutputs: [
        { label: 'Factored Peak UDL (Span AB)', value: '48.6 kN/m', status: 'pass' },
        { label: 'Max Support Hogging Moment', value: '146.2 kN·m', status: 'pass' },
        { label: 'Main Tension Steel (Fe 500D)', value: '4-Ø16 + 2-Ø12 (Ast 1030 mm²)', status: 'pass' },
        { label: 'Shear Stirrup Check', value: '2L-Ø8 @ 125 mm c/c', status: 'pass' },
      ],
    },
  },
  {
    id: 'civil-floor-plan',
    code: 'CE-118',
    title: 'Building Floor Plan Design',
    branch: 'Civil Engineering',
    type: 'CAD Modelling',
    difficulty: 'Foundational',
    duration: '75 min',
    skills: ['Building Floor Plan Design', 'Construction Planning'],
    status: 'Available',
    diagramType: 'floor-plan',
    shortDescription:
      'Prepare a functional ground-floor layout for a 12 m × 18 m plot respecting BBMP setback and daylighting guidelines.',
    brief:
      'Develop a compliant ground-floor architectural/structural grid layout on a 12 m × 18 m urban plot in Bengaluru. Position the column grid (3.5 m – 4.5 m spans), staircase core, service shafts, ventilation openings, and minimum setbacks.',
    constraints: [
      'Plot size: 12.0 m frontage × 18.0 m depth (216 m²)',
      'Minimum setbacks: 2.0 m front, 1.5 m sides and rear',
      'Column grid aligned for continuous vertical load transfer',
      'Natural cross-ventilation opening ratio ≥ 15% of floor area in habitable rooms',
    ],
    submissionFormat: [
      'Dimensioned floor plan with column centreline grid and room schedule',
      'Ventilation and setback compliance table',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Setback envelope and minimum room area check',
        detail: 'Checks built-up footprint boundaries and staircase tread/riser ratios.',
      },
      {
        stage: 'Expert Review',
        item: 'Structural grid rationality and MEP shaft placement',
        detail: 'Evaluates column alignment continuity and wet-area stacking.',
      },
    ],
  },
  {
    id: 'civil-quantity-estimation',
    code: 'CE-209',
    title: 'Quantity Estimation',
    branch: 'Civil Engineering',
    type: 'Technical Analysis',
    difficulty: 'Intermediate',
    duration: '85 min',
    skills: ['Quantity Estimation', 'BBS Preparation', 'RCC Detailing'],
    status: 'Available',
    diagramType: 'bbs-estimation',
    shortDescription:
      'Extract concrete volume, shuttering area, and Bar Bending Schedule (BBS) for an isolated footing and pedestal assembly.',
    brief:
      'Given a dimensioned RCC isolated footing (2.2 m × 1.8 m × 0.45 m) with a 300 × 450 mm pedestal column, calculate excavation volume, PCC bed, M25 concrete quantity, formwork area, and a complete steel BBS including lap/bend deductions.',
    constraints: [
      'Use IS 1200 method of measurement conventions',
      'Clear cover: 50 mm footing bottom/sides, 40 mm column pedestal',
      'Include 90° bend deductions (2d) and 50d development length hooks',
    ],
    submissionFormat: [
      'Measurement sheet (BOQ format) with unit quantities',
      'Bar Bending Schedule (BBS) with cutting lengths and unit weight totals',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Concrete, excavation, and steel tonnage variance',
        detail: 'Flags quantity variance beyond ±2.5% of baseline engineering estimate.',
      },
      {
        stage: 'Expert Review',
        item: 'Bend deduction accuracy and BOQ line-item clarity',
        detail: 'Verifies cover deductions and realistic wastage assumptions.',
      },
    ],
  },
  {
    id: 'civil-concrete-mix',
    code: 'CE-304',
    title: 'Concrete Mix Design',
    branch: 'Civil Engineering',
    type: 'Technical Analysis',
    difficulty: 'Intermediate',
    duration: '70 min',
    skills: ['Concrete Mix Design', 'Structural Load Analysis'],
    status: 'Available',
    diagramType: 'concrete-mix',
    shortDescription:
      'Design an M30 pumpable concrete mix per IS 10262:2019 for a moderate-exposure commercial superstructure.',
    brief:
      'Calculate target mean strength, water-cement ratio, cementitious content (with 25% fly ash replacement), and SSD aggregate proportions per cubic metre using OPC 53 grade cement, Zone II river sand, and 20 mm crushed granite.',
    constraints: [
      'Target grade: M30; required slump: 120 mm (pumped placement)',
      'Exposure condition: Moderate (min cementitious content 300 kg/m³)',
      'Apply moisture correction for 1.8% fine aggregate absorption',
    ],
    submissionFormat: [
      'Step-by-step IS 10262:2019 mix proportioning sheet',
      'Batch weight summary for 1 m³ and 0.05 m³ trial cube mix',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Target mean strength, w/c ratio, and absolute volume sum',
        detail: 'Verifies total absolute volume equals 1.00 m³ within ±0.005 m³.',
      },
      {
        stage: 'Expert Review',
        item: 'Workability admixture dosing and moisture adjustment',
        detail: 'Reviews practical site pumpability adjustments.',
      },
    ],
  },
  {
    id: 'civil-construction-planning',
    code: 'CE-311',
    title: 'Construction Planning',
    branch: 'Civil Engineering',
    type: 'Design Challenge',
    difficulty: 'Applied',
    duration: '90 min',
    skills: ['Construction Planning', 'Site Scheduling', 'Quantity Estimation'],
    status: 'Available',
    diagramType: 'gantt-network',
    shortDescription:
      'Build a CPM network and critical path schedule for a 16-activity commercial foundation and plinth package.',
    brief:
      'Sequence 16 interconnected site activities (dewatering, excavation, PCC, footing rebar, curing, plinth beam, waterproofing, backfilling) with predecessor dependencies, crew productivity rates, and float calculations to hit a 60-day milestone.',
    constraints: [
      'Total package duration target: ≤ 60 working days (6-day workweek)',
      'Curing lag: mandatory 7-day FS lag before backfilling',
      'Resource limit: 1 excavator and max 2 shuttering gangs simultaneously',
    ],
    submissionFormat: [
      'Activity dependency table with ES, EF, LS, LF, and Total Float',
      'Critical path summary highlighting resource-levelled bottlenecks',
    ],
    evaluationCriteria: [
      {
        stage: 'Automated Checks',
        item: 'Critical path duration and float matrix validation',
        detail: 'Validates forward/backward pass arithmetic across all 16 nodes.',
      },
      {
        stage: 'Expert Review',
        item: 'Practical curing lags and resource levelling logic',
        detail: 'Assesses constructability and monsoon contingency buffer placement.',
      },
    ],
  },
];

export const CANDIDATES = [
  {
    id: 'cand-arjun',
    name: 'Arjun Nair',
    initials: 'AN',
    college: 'RV College of Engineering',
    branch: 'Mechanical Engineering',
    year: '4th Year (B.E. Final Year)',
    graduationYear: '2027',
    location: 'Bengaluru, Karnataka',
    cgpa: '8.4 / 10',
    email: 'arjun.nair@example.edu (demo)',
    summary:
      'Final-year Mechanical Engineering student focused on rotating equipment design, GD&T, and manufacturable sheet-metal/cast components. Demonstrated practical competence across flange coupling sizing and CNC/HPDC process routing assessments.',
    skills: [
      { name: 'Shaft & Coupling Design', level: 'Applied', verified: true, score: 88, assessmentId: 'mech-shaft-coupling' },
      { name: 'CAD & Component Design', level: 'Applied', verified: true, score: 86, assessmentId: 'mech-component-design' },
      { name: 'Manufacturing Process Selection', level: 'Applied', verified: true, score: 91, assessmentId: 'mech-manufacturing-selection' },
      { name: 'Materials & Tolerances', level: 'Intermediate', verified: true, score: 88, assessmentId: 'mech-shaft-coupling' },
      { name: 'GD&T', level: 'Intermediate', verified: true, score: 84, assessmentId: 'mech-component-design' },
      { name: 'Engineering Drawings', level: 'Intermediate', verified: true, score: 84, assessmentId: 'mech-component-design' },
    ],
    completedAssessments: [
      {
        assessmentId: 'mech-shaft-coupling',
        title: 'Shaft Coupling Design',
        code: 'ME-204',
        date: '12 Dec 2026',
        score: 88,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'shaft-coupling',
        feedback:
          'Accurate design torque derivation and bolt shear check. Minor deduction on hub bore fit selection (specified H7/p6 instead of H7/k6 for maintainable pump coupling).',
        workSample: 'FC-35 Protected Rigid Flange Coupling Assembly & Calc Sheet',
      },
      {
        assessmentId: 'mech-manufacturing-selection',
        title: 'Manufacturing Process Selection',
        code: 'ME-215',
        date: '21 Nov 2026',
        score: 91,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'manufacturing-process',
        feedback:
          'Sound selection of HPDC ADC12 paired with twin-spindle VMC fine boring for bearing bore concentricity.',
        workSample: '25k-unit Gear Housing Routing & Datum Strategy',
      },
      {
        assessmentId: 'mech-component-design',
        title: 'Mechanical Component Design',
        code: 'ME-112',
        date: '04 Dec 2026',
        score: 84,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'bracket-drawing',
        feedback:
          'Good rib load path keeping deflection within 0.19 mm. Upper-right mounting slot edge distance slightly below 1.5× bolt diameter.',
        workSample: 'Cast-Aluminium Sensor Bracket Orthographic Drawing',
      },
    ],
    projects: [
      {
        title: 'Belt-Driven Test Rig Gearbox Housing',
        context: 'Departmental Lab Project · 2026',
        summary: 'Designed split cast-iron bearing housing and selected taper roller bearings for 2.2 kW student dynamometer.',
      },
      {
        title: 'Jig & Fixture Redesign for Small-Batch Milling',
        context: 'Summer Workshop · Peenya (Illustrative)',
        summary: 'Drafted modular clamping plate drawings reducing manual setup time across 3 bracket variants.',
      },
    ],
    averageScore: 88,
    availability: 'Available Jan 2027 (6-month internship)',
  },
  {
    id: 'cand-kavya',
    name: 'Kavya Venkatesh',
    initials: 'KV',
    college: 'PES University',
    branch: 'Mechanical Engineering',
    year: '4th Year (B.Tech Final Year)',
    graduationYear: '2027',
    location: 'Bengaluru, Karnataka',
    cgpa: '8.7 / 10',
    email: 'kavya.v@example.edu (demo)',
    summary:
      'Mechanical Engineering undergraduate specialising in precision tolerance stack-up, GD&T detailing, and rotating machine elements. Consistently strong technical correctness on drawing-based verification tasks.',
    skills: [
      { name: 'Shaft & Coupling Design', level: 'Applied', verified: true, score: 93, assessmentId: 'mech-shaft-coupling' },
      { name: 'GD&T', level: 'Applied', verified: true, score: 90, assessmentId: 'mech-material-tolerance' },
      { name: 'Materials & Tolerances', level: 'Applied', verified: true, score: 90, assessmentId: 'mech-material-tolerance' },
      { name: 'CAD & Component Design', level: 'Applied', verified: true, score: 89, assessmentId: 'mech-component-design' },
      { name: 'Thermal System Design', level: 'Intermediate', verified: true, score: 81, assessmentId: 'mech-thermal-system' },
    ],
    completedAssessments: [
      {
        assessmentId: 'mech-shaft-coupling',
        title: 'Shaft Coupling Design',
        code: 'ME-204',
        date: '14 Dec 2026',
        score: 93,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'shaft-coupling',
        feedback:
          'Complete torque, key crushing, and flange bending calculations with correct H7/k6 bore specification and detailed section chamfers.',
        workSample: 'Flange Coupling General Assembly Sheet & Stress Verification',
      },
      {
        assessmentId: 'mech-material-tolerance',
        title: 'Material and Tolerance Analysis',
        code: 'ME-301',
        date: '02 Dec 2026',
        score: 90,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'tolerance-stack',
        feedback:
          'Rigorous thermal growth differential calculation between steel shaft and aluminium housing. Feature control frames comply with ISO 1101.',
        workSample: 'Bearing Sub-assembly Worst-Case & RSS Loop Sheet',
      },
      {
        assessmentId: 'mech-component-design',
        title: 'Mechanical Component Design',
        code: 'ME-112',
        date: '18 Nov 2026',
        score: 89,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'bracket-drawing',
        feedback:
          'Clean castable geometry with consistent draft angles and verified fillet radii.',
        workSample: 'Eccentric Load Bracket 3-View Drawing',
      },
    ],
    projects: [
      {
        title: 'Solar Thermal Collector Manifold Sizing',
        context: 'Capstone Phase I · 2026',
        summary: 'Calculated header pipe diameters and flow distribution losses for flat-plate water heating bank.',
      },
    ],
    averageScore: 91,
    availability: 'Immediate (6-month internship)',
  },
  {
    id: 'cand-rohan',
    name: 'Rohan Deshmukh',
    initials: 'RD',
    college: 'BMS College of Engineering',
    branch: 'Mechanical Engineering',
    year: '3rd Year (B.E.)',
    graduationYear: '2028',
    location: 'Bengaluru, Karnataka',
    cgpa: '7.9 / 10',
    email: 'rohan.d@example.edu (demo)',
    summary:
      'Third-year Mechanical student with practical exposure to manufacturing process planning, shop-floor inspection, and fundamental component sizing.',
    skills: [
      { name: 'Manufacturing Process Selection', level: 'Applied', verified: true, score: 85, assessmentId: 'mech-manufacturing-selection' },
      { name: 'Materials & Tolerances', level: 'Intermediate', verified: true, score: 78, assessmentId: 'mech-material-tolerance' },
      { name: 'CAD & Component Design', level: 'Intermediate', verified: true, score: 76, assessmentId: 'mech-component-design' },
      { name: 'Engineering Drawings', level: 'Foundational', verified: true, score: 76, assessmentId: 'mech-component-design' },
    ],
    completedAssessments: [
      {
        assessmentId: 'mech-manufacturing-selection',
        title: 'Manufacturing Process Selection',
        code: 'ME-215',
        date: '09 Dec 2026',
        score: 85,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'manufacturing-process',
        feedback:
          'Accurate cycle-time balance and tooling break-even comparison. Secondary deburring sequence could be consolidated.',
        workSample: 'Gear Housing Process Flow & Machine Selection Memo',
      },
      {
        assessmentId: 'mech-component-design',
        title: 'Mechanical Component Design',
        code: 'ME-112',
        date: '25 Nov 2026',
        score: 76,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'bracket-drawing',
        feedback:
          'Meets deflection requirement with slight over-design on wall thickness (9 mm vs 6 mm minimum). Datum references incomplete on side view.',
        workSample: 'Mounting Bracket Concept & Calculation Summary',
      },
    ],
    projects: [
      {
        title: 'Manual Pipe Bender Frame Optimisation',
        context: 'Workshop Lab · 2026',
        summary: 'Produced bill of materials and weldment cut-list for 25 mm MS tube bender.',
      },
    ],
    averageScore: 81,
    availability: 'Available May 2027 (summer internship)',
  },
  {
    id: 'cand-siddharth',
    name: 'Siddharth Rao',
    initials: 'SR',
    college: 'Ramaiah Institute of Technology',
    branch: 'Mechanical Engineering',
    year: '4th Year (B.E. Final Year)',
    graduationYear: '2027',
    location: 'Bengaluru, Karnataka',
    cgpa: '8.2 / 10',
    email: 'siddharth.rao@example.edu (demo)',
    summary:
      'Thermal and industrial systems enthusiast focused on heat exchangers, pump assemblies, and mechanical component validation.',
    skills: [
      { name: 'Thermal System Design', level: 'Applied', verified: true, score: 89, assessmentId: 'mech-thermal-system' },
      { name: 'Mechanical Systems', level: 'Applied', verified: true, score: 87, assessmentId: 'mech-thermal-system' },
      { name: 'Shaft & Coupling Design', level: 'Intermediate', verified: true, score: 80, assessmentId: 'mech-shaft-coupling' },
      { name: 'Manufacturing Process Selection', level: 'Intermediate', verified: true, score: 82, assessmentId: 'mech-manufacturing-selection' },
    ],
    completedAssessments: [
      {
        assessmentId: 'mech-thermal-system',
        title: 'Thermal System Design',
        code: 'ME-308',
        date: '11 Dec 2026',
        score: 89,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'heat-exchanger',
        feedback:
          'Accurate LMTD correction factor and fouling allowance selection. Pressure drop sits safely inside the 45 kPa envelope.',
        workSample: '1-2 Shell & Tube Hydraulic Oil Cooler Sizing Sheet',
      },
      {
        assessmentId: 'mech-shaft-coupling',
        title: 'Shaft Coupling Design',
        code: 'ME-204',
        date: '29 Nov 2026',
        score: 80,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'shaft-coupling',
        feedback:
          'Correct primary shaft diameter and key calculations. Protective flange rim thickness fell marginally short of standard recommendation.',
        workSample: 'Motor-Pump Rigid Coupling Calculations',
      },
    ],
    projects: [
      {
        title: 'Compact Radiator Fin Pitch Parametric Study',
        context: 'Independent Study · 2026',
        summary: 'Compared convective heat transfer coefficients across louvred vs plain fin geometry.',
      },
    ],
    averageScore: 85,
    availability: 'Available Jan 2027 (full-time / internship)',
  },
  {
    id: 'cand-ananya',
    name: 'Ananya Reddy',
    initials: 'AR',
    college: 'RV College of Engineering',
    branch: 'Civil Engineering',
    year: '4th Year (B.E. Final Year)',
    graduationYear: '2027',
    location: 'Bengaluru, Karnataka',
    cgpa: '8.9 / 10',
    email: 'ananya.reddy@example.edu (demo)',
    summary:
      'Final-year Civil Engineering student focused on RCC structural analysis, IS 456 detailing, and accurate quantity estimation for commercial buildings.',
    skills: [
      { name: 'Structural Load Analysis', level: 'Applied', verified: true, score: 92, assessmentId: 'civil-structural-load' },
      { name: 'RCC Detailing', level: 'Applied', verified: true, score: 90, assessmentId: 'civil-structural-load' },
      { name: 'Quantity Estimation', level: 'Applied', verified: true, score: 87, assessmentId: 'civil-quantity-estimation' },
      { name: 'BBS Preparation', level: 'Intermediate', verified: true, score: 87, assessmentId: 'civil-quantity-estimation' },
      { name: 'Concrete Mix Design', level: 'Intermediate', verified: true, score: 84, assessmentId: 'civil-concrete-mix' },
    ],
    completedAssessments: [
      {
        assessmentId: 'civil-structural-load',
        title: 'Structural Load Analysis',
        code: 'CE-202',
        date: '10 Dec 2026',
        score: 92,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'structural-load',
        feedback:
          'Clean tributary load transfer and accurate IS 456 moment coefficients. Stirrup zoning satisfies shear demand with proper anchorage lengths.',
        workSample: '2-Span Continuous RCC Beam Analysis & Detailing Sheet',
      },
      {
        assessmentId: 'civil-quantity-estimation',
        title: 'Quantity Estimation',
        code: 'CE-209',
        date: '27 Nov 2026',
        score: 87,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'bbs-estimation',
        feedback:
          'Concrete and excavation quantities within 0.8% of baseline estimate. Bend deduction applied properly for 90° hooks.',
        workSample: 'Isolated Footing BOQ & Bar Bending Schedule',
      },
    ],
    projects: [
      {
        title: 'Seismic Zone II Load Path Audit for G+5 Office',
        context: 'Final Year Project · 2026',
        summary: 'Prepared gravity and lateral load combinations per IS 1893 for an academic framed model.',
      },
    ],
    averageScore: 90,
    availability: 'Available Jan 2027 (6-month internship)',
  },
  {
    id: 'cand-vikram',
    name: 'Vikram Kulkarni',
    initials: 'VK',
    college: 'BMS College of Engineering',
    branch: 'Civil Engineering',
    year: '4th Year (B.E. Final Year)',
    graduationYear: '2027',
    location: 'Bengaluru, Karnataka',
    cgpa: '8.1 / 10',
    email: 'vikram.k@example.edu (demo)',
    summary:
      'Civil Engineering student focused on site execution, Bar Bending Schedules, BOQ verification, and CPM construction planning for urban infrastructure.',
    skills: [
      { name: 'Construction Planning', level: 'Applied', verified: true, score: 88, assessmentId: 'civil-construction-planning' },
      { name: 'Site Scheduling', level: 'Applied', verified: true, score: 88, assessmentId: 'civil-construction-planning' },
      { name: 'Quantity Estimation', level: 'Applied', verified: true, score: 84, assessmentId: 'civil-quantity-estimation' },
      { name: 'Concrete Mix Design', level: 'Intermediate', verified: true, score: 82, assessmentId: 'civil-concrete-mix' },
    ],
    completedAssessments: [
      {
        assessmentId: 'civil-construction-planning',
        title: 'Construction Planning',
        code: 'CE-311',
        date: '13 Dec 2026',
        score: 88,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'gantt-network',
        feedback:
          'Accurate critical path (58 working days) with realistic curing lag and single-excavator resource levelling.',
        workSample: '16-Activity Substructure CPM Network & Float Table',
      },
      {
        assessmentId: 'civil-concrete-mix',
        title: 'Concrete Mix Design',
        code: 'CE-304',
        date: '22 Nov 2026',
        score: 82,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'concrete-mix',
        feedback:
          'IS 10262 absolute volume sum checks out cleanly; minor adjustment missed in SSD absorption for coarse aggregate.',
        workSample: 'M30 Pumpable Mix Proportioning Sheet',
      },
    ],
    projects: [
      {
        title: 'Stormwater Drain Quantity Takeoff (400 m Stretch)',
        context: 'Field Survey Studio · 2026',
        summary: 'Prepared earthwork, bedding PCC, and precast cover-slab BOQ from municipal cross-sections.',
      },
    ],
    averageScore: 85,
    availability: 'Immediate (site / planning intern)',
  },
  {
    id: 'cand-meera',
    name: 'Meera Iyer',
    initials: 'MI',
    college: 'Ramaiah Institute of Technology',
    branch: 'Civil Engineering',
    year: '3rd Year (B.E.)',
    graduationYear: '2028',
    location: 'Bengaluru, Karnataka',
    cgpa: '8.5 / 10',
    email: 'meera.iyer@example.edu (demo)',
    summary:
      'Detail-oriented Civil Engineering student skilled in floor plan coordination, structural grids, and material specification per Indian Standards.',
    skills: [
      { name: 'Building Floor Plan Design', level: 'Applied', verified: true, score: 90, assessmentId: 'civil-floor-plan' },
      { name: 'Structural Load Analysis', level: 'Intermediate', verified: true, score: 83, assessmentId: 'civil-structural-load' },
      { name: 'Concrete Mix Design', level: 'Applied', verified: true, score: 86, assessmentId: 'civil-concrete-mix' },
      { name: 'Construction Planning', level: 'Foundational', verified: true, score: 77, assessmentId: 'civil-construction-planning' },
    ],
    completedAssessments: [
      {
        assessmentId: 'civil-floor-plan',
        title: 'Building Floor Plan Design',
        code: 'CE-118',
        date: '08 Dec 2026',
        score: 90,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'floor-plan',
        feedback:
          'Thoughtful structural column alignment and compliant BBMP setback margins with cross-ventilation exceeding 18%.',
        workSample: '12m × 18m Ground Floor Layout & Column Grid',
      },
      {
        assessmentId: 'civil-concrete-mix',
        title: 'Concrete Mix Design',
        code: 'CE-304',
        date: '20 Nov 2026',
        score: 86,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'concrete-mix',
        feedback:
          'Sound fly-ash replacement ratio and proper moisture adjustment calculations for Zone II sand.',
        workSample: 'IS 10262 M30 Mix Trial Calculation Sheet',
      },
    ],
    projects: [
      {
        title: 'Modular Duplex Housing Column-Grid Template',
        context: 'CAD Studio · 2026',
        summary: 'Drafted standardised structural grid avoiding floating columns across G+2 residential layouts.',
      },
    ],
    averageScore: 87,
    availability: 'Available May 2027 (summer internship)',
  },
  {
    id: 'cand-karthik',
    name: 'Karthik Gowda',
    initials: 'KG',
    college: 'PES University',
    branch: 'Civil Engineering',
    year: '4th Year (B.Tech Final Year)',
    graduationYear: '2027',
    location: 'Bengaluru, Karnataka',
    cgpa: '7.8 / 10',
    email: 'karthik.g@example.edu (demo)',
    summary:
      'Civil undergraduate focused on quantity surveying, AutoCAD drafting, and site supervision workflows across residential and commercial projects.',
    skills: [
      { name: 'Quantity Estimation', level: 'Intermediate', verified: true, score: 79, assessmentId: 'civil-quantity-estimation' },
      { name: 'BBS Preparation', level: 'Intermediate', verified: true, score: 79, assessmentId: 'civil-quantity-estimation' },
      { name: 'Building Floor Plan Design', level: 'Intermediate', verified: true, score: 81, assessmentId: 'civil-floor-plan' },
      { name: 'Construction Planning', level: 'Intermediate', verified: true, score: 74, assessmentId: 'civil-construction-planning' },
    ],
    completedAssessments: [
      {
        assessmentId: 'civil-quantity-estimation',
        title: 'Quantity Estimation',
        code: 'CE-209',
        date: '05 Dec 2026',
        score: 79,
        status: 'Verified',
        evaluationMethod: 'Automated + Expert Review',
        diagramType: 'bbs-estimation',
        feedback:
          'Correct footing excavation and PCC volumes. Steel cutting lengths omitted 2d bend deductions on 2 cranked bars.',
        workSample: 'Footing & Pedestal Quantity Takeoff Sheet',
      },
    ],
    projects: [
      {
        title: 'Residential Slab BBS Verification Checklist',
        context: 'Site Visit Study · Whitefield (Illustrative)',
        summary: 'Documented common bar-placement errors between structural drawings and site bending yards.',
      },
    ],
    averageScore: 79,
    availability: 'Available Jan 2027 (site internship)',
  },
];

export const INITIAL_HIRING_REQUIREMENTS = [
  {
    id: 'req-mech-design-intern',
    title: 'Mechanical Design Intern — Rotating Equipment',
    department: 'Product Engineering',
    companyName: 'Kaveri Precision Systems (Demo)',
    branch: 'Mechanical Engineering',
    description:
      'Work alongside senior mechanical engineers on motor-pump coupling assemblies, cast housing drawings, and manufacturing tolerance checks for industrial fluid-handling equipment.',
    requiredSkills: ['Shaft & Coupling Design', 'CAD & Component Design', 'Materials & Tolerances', 'GD&T'],
    proficiencyLevel: 'Intermediate',
    minScore: 80,
    openings: 3,
    location: 'Peenya Industrial Area, Bengaluru',
    employmentType: 'Internship',
    duration: '6 months',
    createdDate: '15 Dec 2026',
    status: 'Active',
  },
  {
    id: 'req-civil-structural-intern',
    title: 'Junior Structural Engineering Intern',
    department: 'Buildings & Structures',
    companyName: 'Deccan Buildtech Consultants (Demo)',
    branch: 'Civil Engineering',
    description:
      'Assist in RCC beam-slab load calculations, IS 456 reinforcement detailing, and footing quantity estimation for commercial projects across Bengaluru.',
    requiredSkills: ['Structural Load Analysis', 'RCC Detailing', 'Quantity Estimation'],
    proficiencyLevel: 'Intermediate',
    minScore: 80,
    openings: 2,
    location: 'Koramangala, Bengaluru',
    employmentType: 'Internship',
    duration: '6 months',
    createdDate: '12 Dec 2026',
    status: 'Active',
  },
];

export const OPPORTUNITIES = [
  {
    id: 'opp-kaveri-mech',
    company: 'Kaveri Precision Systems (Demo)',
    sector: 'Industrial Rotating Equipment',
    role: 'Mechanical Design Intern',
    branch: 'Mechanical Engineering',
    requiredSkills: ['Shaft & Coupling Design', 'CAD & Component Design', 'Materials & Tolerances'],
    minScore: 80,
    location: 'Peenya Industrial Area, Bengaluru',
    workMode: 'On-site',
    duration: '6 months',
    stipend: '₹22,000 / month',
    eligibility: 'Final Year B.E. / B.Tech (Mechanical)',
    postedDate: '15 Dec 2026',
    defaultStatus: 'Open',
  },
  {
    id: 'opp-nandi-mfg',
    company: 'Nandi Motion Components (Demo)',
    sector: 'Automotive Precision Manufacturing',
    role: 'Manufacturing Engineering Intern',
    branch: 'Mechanical Engineering',
    requiredSkills: ['Manufacturing Process Selection', 'Materials & Tolerances', 'GD&T'],
    minScore: 78,
    location: 'Bommasandra Industrial Area, Bengaluru',
    workMode: 'On-site',
    duration: '6 months',
    stipend: '₹20,000 / month',
    eligibility: '3rd or 4th Year Mechanical',
    postedDate: '11 Dec 2026',
    defaultStatus: 'Open',
  },
  {
    id: 'opp-helios-thermal',
    company: 'Vayu Thermal Engineering (Demo)',
    sector: 'HVAC & Industrial Cooling',
    role: 'Graduate Engineer Trainee — Thermal',
    branch: 'Mechanical Engineering',
    requiredSkills: ['Thermal System Design', 'Mechanical Systems'],
    minScore: 80,
    location: 'Whitefield, Bengaluru',
    workMode: 'Hybrid',
    duration: 'Full-time',
    stipend: '₹5.4 LPA (indicative)',
    eligibility: '2027 Mechanical Graduates',
    postedDate: '09 Dec 2026',
    defaultStatus: 'Open',
  },
  {
    id: 'opp-deccan-civil',
    company: 'Deccan Buildtech Consultants (Demo)',
    sector: 'Structural Engineering Consultancy',
    role: 'Junior Structural Intern',
    branch: 'Civil Engineering',
    requiredSkills: ['Structural Load Analysis', 'RCC Detailing', 'Quantity Estimation'],
    minScore: 80,
    location: 'Koramangala, Bengaluru',
    workMode: 'On-site',
    duration: '6 months',
    stipend: '₹18,000 / month',
    eligibility: 'Final Year Civil Engineering',
    postedDate: '12 Dec 2026',
    defaultStatus: 'Open',
  },
  {
    id: 'opp-sahyadri-qs',
    company: 'Sahyadri Infra Projects (Demo)',
    sector: 'Commercial Infrastructure',
    role: 'Quantity Surveying & Planning Intern',
    branch: 'Civil Engineering',
    requiredSkills: ['Quantity Estimation', 'BBS Preparation', 'Construction Planning'],
    minScore: 75,
    location: 'Hebbal, Bengaluru',
    workMode: 'On-site',
    duration: '4 months',
    stipend: '₹16,000 / month',
    eligibility: '3rd or 4th Year Civil',
    postedDate: '08 Dec 2026',
    defaultStatus: 'Open',
  },
  {
    id: 'opp-malnad-concrete',
    company: 'Malnad Ready-Mix & Materials (Demo)',
    sector: 'Construction Materials & QA',
    role: 'Concrete Technology Trainee',
    branch: 'Civil Engineering',
    requiredSkills: ['Concrete Mix Design', 'Structural Load Analysis'],
    minScore: 75,
    location: 'Yeshwanthpur, Bengaluru',
    workMode: 'On-site',
    duration: '6 months',
    stipend: '₹17,500 / month',
    eligibility: 'Final Year Civil Engineering',
    postedDate: '06 Dec 2026',
    defaultStatus: 'Open',
  },
];

export const COMPANY_PROFILE = {
  name: 'Kaveri Precision Systems',
  demoLabel: 'Illustrative Demo Company',
  industry: 'Industrial Fluid Handling & Precision Manufacturing',
  location: 'Peenya Industrial Area, Phase 2, Bengaluru 560058',
  size: '180–250 employees',
  founded: '2011',
  website: 'kaveriprecision.example (demo)',
  recruiterName: 'Prakash Shenoy',
  recruiterRole: 'Head of Engineering Recruitment',
  about:
    'Kaveri Precision Systems is a fictional Bengaluru-based engineering firm designing industrial centrifugal pumps, precision couplings, and machined aluminium housings. The engineering team hires 8–12 Mechanical and Civil Engineering interns and graduate engineers each year.',
  hiringFocus: [
    'Mechanical Engineering (Design, CAD, GD&T, Manufacturing)',
    'Civil Engineering (Plant Foundations & Industrial Structures)',
  ],
  standardProcess: [
    'Define required branch, skills, and minimum technical correctness score',
    'Review verified assessment drawings and calculation evidence',
    'Shortlist candidates and conduct a 30-minute technical discussion based on their submitted work',
  ],
};

export const STUDENT_ACTIVITY = [
  {
    id: 'act-1',
    date: '16 Dec 2026',
    title: 'Shortlisted by Kaveri Precision Systems (Demo)',
    detail: 'Matched on Shaft & Coupling Design (88%) and Manufacturing Process Selection (91%).',
    type: 'shortlist',
  },
  {
    id: 'act-2',
    date: '12 Dec 2026',
    title: 'Assessment verified: ME-204 Shaft Coupling Design',
    detail: 'Technical correctness score of 88/100 recorded after automated + expert review.',
    type: 'verification',
  },
  {
    id: 'act-3',
    date: '04 Dec 2026',
    title: 'Assessment verified: ME-112 Mechanical Component Design',
    detail: 'Technical correctness score of 84/100 recorded with evaluator feedback.',
    type: 'verification',
  },
  {
    id: 'act-4',
    date: '21 Nov 2026',
    title: 'Assessment verified: ME-215 Manufacturing Process Selection',
    detail: 'Technical correctness score of 91/100 recorded (10/10 automated checks passed).',
    type: 'verification',
  },
];

/**
 * Computes an explainable, deterministic match summary between a candidate
 * and a selected hiring requirement (no random percentages).
 */
export function evaluateCandidateMatch(candidate, requirement) {
  if (!requirement) {
    return {
      matchedSkills: [],
      missingSkills: [],
      meetsBranch: true,
      meetsMinScore: true,
      relevantScore: candidate.averageScore,
      reason: 'Showing overall verified technical correctness across completed assessments.',
      tier: 'General',
    };
  }

  const meetsBranch = candidate.branch === requirement.branch;
  const reqSkills = requirement.requiredSkills || [];
  const candidateSkillMap = new Map(candidate.skills.map((s) => [s.name, s]));

  const matchedSkills = [];
  const missingSkills = [];

  for (const skillName of reqSkills) {
    const found = candidateSkillMap.get(skillName);
    if (found && found.verified) {
      matchedSkills.push({ name: skillName, score: found.score, level: found.level });
    } else {
      missingSkills.push(skillName);
    }
  }

  const relevantScore =
    matchedSkills.length > 0
      ? Math.round(matchedSkills.reduce((acc, s) => acc + s.score, 0) / matchedSkills.length)
      : candidate.averageScore;

  const minScore = Number(requirement.minScore || 0);
  const meetsMinScore = relevantScore >= minScore;

  let tier = 'Partial Match';
  if (!meetsBranch) {
    tier = 'Different Branch';
  } else if (missingSkills.length === 0 && meetsMinScore) {
    tier = 'Strong Match';
  } else if (matchedSkills.length >= Math.ceil(reqSkills.length / 2) && meetsMinScore) {
    tier = 'Good Match';
  }

  let reason = '';
  if (!meetsBranch) {
    reason = `${candidate.branch} candidate — requirement targets ${requirement.branch}.`;
  } else if (missingSkills.length === 0 && meetsMinScore) {
    reason = `Demonstrates all ${matchedSkills.length} required skills with ${relevantScore}% avg technical correctness (threshold: ${minScore}%).`;
  } else if (matchedSkills.length > 0) {
    const meetNote = meetsMinScore
      ? `meets ${minScore}% minimum score`
      : `below ${minScore}% threshold (${relevantScore}%)`;
    reason = `Verified in ${matchedSkills.length} of ${reqSkills.length} required skills; ${meetNote}.`;
  } else {
    reason = `Same engineering branch, but no verified assessments yet for the selected skills.`;
  }

  return {
    matchedSkills,
    missingSkills,
    meetsBranch,
    meetsMinScore,
    relevantScore,
    reason,
    tier,
  };
}
