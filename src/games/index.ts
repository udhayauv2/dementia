import { gameRegistry } from './GameRegistry';
import { MemoryTrainingGame } from './MemoryTrainingGame';
import { TouchSequenceGame } from './TouchSequenceGame';
import { ConcentrationGame } from './ConcentrationGame';
import { IconIdentificationGame } from './IconIdentificationGame';
import { GraphInterpretationGame } from './GraphInterpretationGame';
import { VisionAdaptationGame } from './VisionAdaptationGame';

// Register all 6 standard game modules
gameRegistry.registerGame({
  gameId: 'memory_training',
  domain: 'memory',
  title: 'Memory Card Match',
  description: 'Strengthen short-term visual recall by matching pairs of familiar symbols.',
  targetTimeSeconds: 40,
  component: MemoryTrainingGame,
});

gameRegistry.registerGame({
  gameId: 'touch_sequence',
  domain: 'response_time',
  title: 'Chime Sequence Recall',
  description: 'Follow illuminated musical color pads in sequence to sharpen psychomotor speed.',
  targetTimeSeconds: 30,
  component: TouchSequenceGame,
});

gameRegistry.registerGame({
  gameId: 'concentration',
  domain: 'attention',
  title: 'Focus Flanker & Target Finder',
  description: 'Discriminate target symbols amidst distractors to enhance selective attention.',
  targetTimeSeconds: 35,
  component: ConcentrationGame,
});

gameRegistry.registerGame({
  gameId: 'icon_identification',
  domain: 'logic',
  title: 'Daily Item & Category Naming',
  description: 'Identify real-world objects and classify items into functional categories.',
  targetTimeSeconds: 35,
  component: IconIdentificationGame,
});

gameRegistry.registerGame({
  gameId: 'graph_interpretation',
  domain: 'logic',
  title: 'Trail Connect & Sequence Matrix',
  description: 'Connect numbers and letters in alternating sequence (Trail Making Test).',
  targetTimeSeconds: 45,
  component: GraphInterpretationGame,
});

gameRegistry.registerGame({
  gameId: 'vision_adaptation',
  domain: 'attention',
  title: 'Contrast & Spatial Search',
  description: 'Detect subtle contrast variations and spatial grid orientation changes.',
  targetTimeSeconds: 30,
  component: VisionAdaptationGame,
});

export { gameRegistry };
