export type FlowStep = {
  id: string;
  botMessage: string;
  options: { label: string; value: string }[];
  field: string;
  multiSelect?: boolean;
  condition?: (prefs: Record<string, string | string[]>) => boolean;
};

export const FLOW_STEPS: FlowStep[] = [
  {
    id: 'age',
    botMessage: "What's your age range?",
    options: [
      { label: '16–20', value: '16-20' },
      { label: '21–30', value: '21-30' },
      { label: '31–45', value: '31-45' },
      { label: '45+', value: '45+' },
      { label: "Let's go with all options", value: 'all' },
    ],
    field: 'age',
  },
  {
    id: 'category',
    botMessage: 'What do you want to see today? (Select up to 3)',
    options: [
      { label: 'Shirts/Tops', value: 'top' },
      { label: 'Trousers/Bottoms', value: 'bottom' },
      { label: 'Shoes', value: 'shoes' },
      { label: 'Outerwear', value: 'outerwear' },
      { label: 'Accessories', value: 'accessory' },
      { label: "Let's go with all options", value: 'all' },
    ],
    field: 'categories',
    multiSelect: true,
  },
  {
    id: 'occasion',
    botMessage: "What's the occasion?",
    options: [
      'Casual', 'Party', 'Semi-formal', 'Formal', 'Streetwear', 'Office',
      'Date night', 'Vacation', 'Wedding guest', 'Gym', "Let's go with all options"
    ].map(s => ({ label: s, value: s === "Let's go with all options" ? 'all' : s.toLowerCase() })),
    field: 'occasion',
  },
  {
    id: 'season',
    botMessage: 'Season / climate?',
    options: [
      'Summer', 'Winter', 'Monsoon', 'AC-heavy indoor', "Let's go with all options"
    ].map(s => ({ label: s, value: s === "Let's go with all options" ? 'all' : s })),
    field: 'season',
  },
  {
    id: 'fit',
    botMessage: 'Preferred fit?',
    options: [
      'Slim', 'Regular', 'Oversized', "Let's go with all options"
    ].map(s => ({ label: s, value: s === "Let's go with all options" ? 'all' : s })),
    field: 'fit',
  },
  {
    id: 'gender',
    botMessage: 'How do you identify?',
    options: [
      { label: 'Male', value: 'male' },
      { label: 'Female', value: 'female' },
      { label: 'Non-binary', value: 'non-binary' },
      { label: 'Prefer not to say', value: 'not-say' },
    ],
    field: 'gender',
  },
  {
    id: 'photosPrompt',
    botMessage: "Want to upload 2–3 photos for a deeper style analysis? I'll simulate analyzing your wardrobe cues.",
    options: [
      { label: 'Yes, upload photos', value: 'upload' },
      { label: 'Skip', value: 'skip' },
    ],
    field: 'photosChoice',
  },
  {
    id: 'favColors',
    botMessage: 'Pick your favorite colors:',
    options: [
      'Black', 'White', 'Beige', 'Navy', 'Olive', 'Brown', 'Red', 'Blue', 'Pink', "Let's go with all options"
    ].map(s => ({ label: s, value: s === "Let's go with all options" ? 'all' : s.toLowerCase() })),
    field: 'favColors',
    multiSelect: true,
    condition: (prefs) => prefs.photosChoice === 'skip',
  },
  {
    id: 'dislikeColors',
    botMessage: 'Any colors you dislike?',
    options: [
      { label: 'Red', value: 'red' },
      { label: 'Yellow', value: 'yellow' },
      { label: 'Green', value: 'green' },
      { label: 'Blue', value: 'blue' },
      { label: 'Pink', value: 'pink' },
      { label: 'Brown', value: 'brown' },
      { label: 'White', value: 'white' },
      { label: 'Black', value: 'black' },
      { label: 'No', value: 'none' },
    ],
    field: 'dislikeColors',
    multiSelect: true,
    condition: (prefs) => prefs.photosChoice === 'skip',
  },
  {
    id: 'constraints',
    botMessage: 'Any style constraints?',
    options: [
      { label: 'No leather', value: 'no-leather' },
      { label: 'Modest', value: 'modest' },
      { label: 'No sleeveless', value: 'no-sleeveless' },
      { label: 'Prefer breathable', value: 'breathable' },
      { label: "Let's go with all options", value: 'all' },
    ],
    field: 'constraints',
    multiSelect: true,
    condition: (prefs) => prefs.photosChoice === 'skip',
  },
];

export function getNextStepIndex(currentIndex: number, prefs: Record<string, string | string[]>): number {
  for (let i = currentIndex + 1; i < FLOW_STEPS.length; i++) {
    const step = FLOW_STEPS[i];
    if (step.condition && !step.condition(prefs)) continue;
    return i;
  }
  return -1;
}
