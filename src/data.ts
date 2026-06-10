import { TrainingProgram, SkillLevel, Exercise } from './types';

export const EXERCISES: Exercise[] = [
  {
    id: 'hollow-body-hold',
    name: 'Hollow Body Hold',
    description: 'The foundation of all gymnastics holds. Lie flat on your back, press your lower lumbar spine fully into the floor with no gaps, and elevate your shoulders and toes slightly. Squeeze your core and glutes.',
    targetSets: 4,
    targetSeconds: 45,
    category: 'FOUNDATION',
    imagePlaceholderId: 'hollow_body'
  },
  {
    id: 'wrist-extension-prep',
    name: 'Wrist Durability Prep',
    description: 'Critical joint conditioning. Kneel on the floor, place hands flat with fingers forward/backward, and gently lean weight over your fingers to condition the forearm flexors and wrists. Pulsing and active gripping.',
    targetSets: 3,
    targetSeconds: 30,
    category: 'FOUNDATION',
    imagePlaceholderId: 'wrist_prep'
  },
  {
    id: 'chest-to-wall-hold',
    name: 'Chest-to-Wall Support',
    description: 'Walk your feet up the wall into a handstand. Keep your chest pointing facing the wall, nose 1 inch away. Shrug your shoulders upwards against the floor and look at your thumbs. Squeeze legs together.',
    targetSets: 4,
    targetSeconds: 30,
    category: 'ALIGNMENT',
    imagePlaceholderId: 'chest_wall'
  },
  {
    id: 'l-sit-wall-walk',
    name: 'L-Sit Wall Hold',
    description: 'Walk your feet up the wall until your chest is at 90 degrees relative to your legs, creating a perfect L-shape. Push hard out of your shoulders. Trains hip stacking directly.',
    targetSets: 3,
    targetSeconds: 40,
    category: 'ALIGNMENT',
    imagePlaceholderId: 'l_sit_wall'
  },
  {
    id: 'kick-up-entry',
    name: 'Freestanding Kick-Up Entries',
    description: 'Set hands shoulder-width, index fingers slightly outward. Step, dive into the handstand entry trailing with one leg, and catch yourself using finger tension. Focus on repeatability.',
    targetSets: 5,
    targetSeconds: 15,
    category: 'BALANCE',
    imagePlaceholderId: 'kick_up'
  },
  {
    id: 'toe-taps-wall',
    name: 'Wall-Assisted Toe Taps',
    description: 'Hold a chest-to-wall handstand. Slowly peel one toe off the wall, using finger-tip pressure to find the freestanding balance center. Gently alternate feet to build alignment muscle memory.',
    targetSets: 4,
    targetSeconds: 20,
    category: 'BALANCE',
    imagePlaceholderId: 'toe_taps'
  },
  {
    id: 'freestanding-hold',
    name: 'Freestanding Handstand',
    description: 'The ultimate standard. Kick up, squeeze the body tight, activate head neutrality, and grip the floor aggressively with your knuckles to regulate underbalance. Hold as long as possible with clean form.',
    targetSets: 4,
    targetSeconds: 30,
    category: 'BALANCE',
    imagePlaceholderId: 'freestanding'
  },
  {
    id: 'shoulder-tapping',
    name: 'Shoulder Tap Transitions',
    description: 'In a freestanding hold or extremely light wall support, shift weight onto one hand to lift the opposite hand and tap your shoulder. Trains deep alignment and shoulder unilateral load.',
    targetSets: 3,
    targetSeconds: 15,
    category: 'STRENGTH',
    imagePlaceholderId: 'shoulder_taps'
  },
  {
    id: 'straddle-press-prep',
    name: 'Straddle Press Progression',
    description: 'Set hands from a wide-angled standing straddle. Lean shoulders forward, load weight onto fingers, and float feet off the floor into a handstand without jumping.',
    targetSets: 4,
    targetSeconds: 10,
    category: 'STRENGTH',
    imagePlaceholderId: 'straddle_press'
  }
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'level-1-foundation',
    title: 'Level 1: Iron Foundation',
    difficulty: SkillLevel.BEGINNER,
    description: 'Establish the core wrist endurance, scapular elevation, and abdominal hollow-body shape required to support your full bodyweight upside down.',
    durationWeeks: 4,
    targetHoldSeconds: 30,
    exercises: [
      EXERCISES[0], // Hollow body
      EXERCISES[1], // Wrist prep
      EXERCISES[2], // Chest-to-wall
    ]
  },
  {
    id: 'level-2-alignment',
    title: 'Level 2: Balance Integration',
    difficulty: SkillLevel.INTERMEDIATE,
    description: 'Shift from static shoulder endurance to active balance coordination. Learn to stack hips and adjust with finger pressure.',
    durationWeeks: 6,
    targetHoldSeconds: 45,
    exercises: [
      EXERCISES[1], // Wrist prep
      EXERCISES[3], // L-sit wall hold
      EXERCISES[4], // Kick-up entry
      EXERCISES[5], // Toe taps
    ]
  },
  {
    id: 'level-3-freestanding',
    title: 'Level 3: Freestanding Mastery',
    difficulty: SkillLevel.ADVANCED,
    description: 'Defy the wall entirely. Lock in a clean kick-up entry and master active balance with fingers, forearm tension, and solid shoulder push.',
    durationWeeks: 8,
    targetHoldSeconds: 60,
    exercises: [
      EXERCISES[4], // Kick-up entry
      EXERCISES[6], // Freestanding Handstand
      EXERCISES[7], // Shoulder tap
    ]
  },
  {
    id: 'level-4-press-prodigy',
    title: 'Level 4: Press and Unilateral Load',
    difficulty: SkillLevel.PRODIGY,
    description: 'Uncompromising strength. Press upwards into handstands using leverage rather than momentum, and introduce advanced weight shifts.',
    durationWeeks: 12,
    targetHoldSeconds: 90,
    exercises: [
      EXERCISES[6], // Freestanding
      EXERCISES[7], // Shoulder tap
      EXERCISES[8], // Straddle press
    ]
  }
];

export const GENERAL_COACHING_TIPS = [
  {
    title: "1. The First Knuckle Rule",
    detail: "To balance, do not keep hands flat. Claw the floor like a bird of prey. Ground the first knuckle of your fingers to steer and prevent underbalance (falling back down)."
  },
  {
    title: "2. Shrug the Earth Space",
    detail: "In handstands, lax shoulders spell catastrophe. Actively push the floor away, trying to close the gap between your shoulders and your ears. This locks down bone-on-bone alignment."
  },
  {
    title: "3. Eliminate the Arch",
    detail: "A banana-back handstand puts high stress on the lumbar spine. Squeeze your inner thighs tight and contract your glutes. This rotates the pelvis backward into a neutral alignment."
  }
];
