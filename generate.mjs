import { parseArgs } from 'node:util';

const options = {
  idea: { type: 'string' },
  style: { type: 'string', default: 'Cinematic, realistic lighting' },
  duration: { type: 'string', default: '8' },
  ratio: { type: 'string', default: '9:16' },
  dialogue: { type: 'string' },
  help: { type: 'boolean', short: 'h' },
};

function main() {
  const { values } = parseArgs({ options });
  if (values.help) {
    console.log('Usage: node generate.mjs --idea "Scene idea" [--style "Visual style"] [--duration 8] [--ratio 9:16] [--dialogue "Exact line"]');
    return;
  }

  const idea = values.idea?.trim();
  const style = values.style.trim();
  const duration = Number(values.duration);
  const ratio = values.ratio;
  const dialogue = values.dialogue?.trim();

  if (!idea || !style) throw new Error('Provide a non-empty --idea and --style.');
  if (!Number.isInteger(duration) || duration < 3 || duration > 60) {
    throw new Error('--duration must be a whole number from 3 to 60 seconds.');
  }
  if (!['9:16', '16:9', '1:1'].includes(ratio)) {
    throw new Error('--ratio must be 9:16, 16:9, or 1:1.');
  }
  if (values.dialogue !== undefined && !dialogue) {
    throw new Error('--dialogue must contain text when supplied.');
  }

  const firstCut = Math.round(duration * 0.3);
  const finalCut = Math.round(duration * 0.75);

  console.log([
    `Create one complete ${duration}-second video (0–${duration}s), aspect ratio ${ratio}.`,
    `Scene: ${idea}`,
    `Visual style: ${style}`,
    '',
    'SHOT PLAN',
    `0–${firstCut}s: Open on the main subject already in motion. Establish the setting and the immediate goal.`,
    `${firstCut}–${finalCut}s: Cut to a closer angle as the central action develops. Keep wardrobe, props, and screen direction consistent.`,
    `${finalCut}–${duration}s: Show the action's outcome and finish on the subject's reaction.`,
    '',
    'AUDIO',
    dialogue
      ? `Say this line exactly once, starting immediately: ${JSON.stringify(dialogue)}. Sync lip movement to speech. After the line, use ambience and sound effects only.`
      : 'Use location ambience and action-synced sound effects. Keep the scene free of spoken dialogue.',
    '',
    'Deliver all three beats in one video, with no captions, logos, or frozen filler.',
  ].join('\n'));
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error.message} Run with --help for usage.`);
  process.exitCode = 1;
}
