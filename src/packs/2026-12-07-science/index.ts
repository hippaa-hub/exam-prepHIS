// Exam pack: Science, "From Cells to Organ Systems", formative assessment (type: Exam) on Monday 7 December 2026, 10:00.
// The teacher attached three decks to the test on 25 Nov: "Cells: The Building Blocks of Life",
// "How Do We See Cells?" and "A Cell is a System" (organelles). Every question here comes from those slides
// (notes in adele-science/SCIENCE_STUDIED.md). The lesson on specialised cells (26 Nov) and the textbook page on
// diffusion and osmosis (for 3 Dec) are in the same unit but were NOT attached to the test, so they are not in the app
// (Jenia, 28 Nov: only the teacher's test material). Cards for them are kept in extra.ts, unused, in case she adds them.
import type { Item, Pack, Topic } from '../../content/types';
import { c1 } from './c1';
import { c2 } from './c2';
import { c3 } from './c3';
import { c4 } from './c4';
import { adventure } from './adventure';
import { lessons } from './lessons';
import { mocks } from './mocks';
import { examples, meanings, simple, whyNot } from './why';
import { written } from './written';

/** The picture for each thing to know: the science app's illustrations (public/img), shown after she answers. */
const photoOf: Record<string, string> = {
  'c1-cells': 'c1-living-things', 'c1-form-function': 'c1-cell-shapes', 'c1-system': 'c3-system',
  'c1-stem-cell': 'c1-stem-cell', 'c1-stem-types': 'c1-stem-cell', 'c1-medicine': 'c1-medicine', 'c1-ethics': 'c1-ethics',
  'c2-ancient': 'c2-water-drop-lens', 'c2-janssen': 'c2-janssen', 'c2-hooke': 'c2-hooke-cork', 'c2-leeuwenhoek': 'c2-leeuwenhoek',
  'c2-plant-animal': 'c2-plant-animal-view',
  'c3-system': 'c3-system', 'c3-beta-cells': 'c3-beta-cells', 'c3-diabetes': 'c3-insulin-pen',
  'c3-respiration': 'c3-respiration', 'c3-needs': 'c3-respiration',
  'c4-membrane': 'c3-membrane', 'c4-nucleus': 'c3-nucleus', 'c4-nucleolus': 'c3-nucleus', 'c4-cytoplasm': 'c3-animal-cell',
  'c4-mitochondria': 'c3-mitochondrion', 'c4-wall': 'c3-plant-cell', 'c4-chloroplast': 'c3-chloroplast', 'c4-vacuole': 'c3-vacuole',
  'c4-found-in': 'c3-plant-cell', 'c4-table': 'c3-animal-cell',
};
const photoOfItem: Record<string, string> = { 'c2-hooke-why': 'c2-monk-rooms', 'c4-mito-liver': 'c3-liver-cell', 'w-mito': 'c3-mitochondrion' };

/** Adds a topic's written questions, the reasons why wrong answers are wrong, and the pictures. */
const complete = (t: Topic): Topic => ({
  ...t,
  items: [...t.items, ...(written[t.id] ?? [])].map((it): Item => {
    const photo = photoOfItem[it.id] ?? (it.concept ? photoOf[it.concept] : undefined);
    const withPhoto = photo ? { ...it, photo } : it;
    return (withPhoto.type === 'choice' || withPhoto.type === 'pair') && whyNot[it.id] ? { ...withPhoto, whyNot: whyNot[it.id] } : withPhoto;
  }),
});

export const pack: Pack = {
  id: '2026-12-07-science',
  subject: 'Science',
  title: 'From Cells to Organ Systems',
  date: '2026-12-07',
  criteria: ['A: knowing and understanding'],
  topics: [c1, c2, c3, c4].map(complete),
  meanings,
  simple,
  examples,
  mocks,
  // The daily journey (Jenia, 28 Nov): Yesterday's clues → Learn → Today's world → Explain it like the test.
  // Each world owns its own material; Friday's Biology Detective is the mixed review; the weekend is the two mocks.
  // Only these tasks: no optional practice anywhere. Topics are listed only for the countdown's own bookkeeping.
  journey: true,
  adventure,
  lessons,
  plan: [
    { day: -8, label: 'Learn the parts of a cell, then Build-a-Cell', topics: ['C4'], extras: [{ kind: 'play', world: 'build', title: 'Build-a-Cell' }] },
    { day: -7, label: 'Learn how the parts work as a system, then the Organelle Factory', topics: ['C3'], extras: [{ kind: 'play', world: 'factory', title: 'Organelle Factory' }] },
    { day: -6, label: 'Learn what goes in and out of a cell, then Membrane Security', extras: [{ kind: 'play', world: 'membrane', title: 'Membrane Security' }] },
    { day: -5, label: 'Learn how we see cells, then the Microscopic Escape Room', topics: ['C2'], extras: [{ kind: 'play', world: 'escape', title: 'Microscopic Escape Room' }] },
    { day: -4, label: 'Learn about stem cells and medicine, then the Stem Cell Hospital', topics: ['C1'], extras: [{ kind: 'play', world: 'hospital', title: 'Stem Cell Hospital' }] },
    { day: -3, label: 'Biology Detective: cases from the whole week', extras: [{ kind: 'play', world: 'detective', title: 'Biology Detective' }] },
    { day: -2, label: 'Final mission 1: a mock test', mock: 'mock-1' },
    { day: -1, label: 'Final mission 2: a mock test', mock: 'mock-2' },
  ],
  examTips: [
    {
      title: 'Criterion A: knowing and understanding',
      points: [
        'Read the command word first. Define = say exactly what it is. Describe = say what it is like. Explain = give the reason. Compare = say both sides.',
        'Use the science words: selectively permeable, cristae, cellulose, photosynthesis, respiration, animalcules.',
        'For "explain", link cause and effect: beta-cells destroyed → no insulin → injections.',
        'Add numbers when you know them: 1590, 1665, 1670; 10×, 50×, 200×.',
        'When you compare plant and animal cells, write both sides in every sentence: "Plant cells have…, but animal cells…".',
      ],
    },
  ],
  examMorning: {
    title: 'Before you go: the last things to remember',
    points: [
      'Glucose + oxygen → carbon dioxide + water + energy.',
      'Janssen 1590 (first compound microscope), Hooke 1665 (cork, "cells"), Leeuwenhoek 1670 ("animalcules").',
      'Plant only: cell wall, chloroplasts, large permanent vacuole.',
      'Nucleus = DNA and control. Mitochondria = respiration and energy. Membrane = selectively permeable (some things pass, not others).',
      'Three types of stem cell: embryonic, adult, artificially induced.',
      'You may bring labelled pictures of a plant cell and an animal cell. Pack them now! Good luck! 🍀',
    ],
  },
  // Added 7 Dec (exam morning) from the exam summary Jenia shared: the points of the ManageBac exam list and
  // textbook pp. 22–32 that the slides did not have. Microscope parts and magnification left out on Jenia's word.
  review: {
    title: 'Last check: the exam summary',
    intro: 'These points are on the exam list but were not in the slides. Say your answer, tap to check, then mark it.',
    items: [
      { q: 'What are the 3 rules of cell theory?', a: '1. All living things are made of one or more cells. 2. The cell is the basic unit of structure and function in living things. 3. All cells come from other cells that already exist.' },
      { q: 'What is a cell?', a: 'The smallest unit of life. It is the basic building block of all living things, like trees, snakes, bacteria, yeast and humans.' },
      { q: 'What is the difference between unicellular and multicellular?', a: 'Unicellular = made of one cell (bacteria, yeast). Multicellular = made of many cells (humans, trees).' },
      { q: 'Give 2 differences between prokaryotes and eukaryotes.', a: 'Prokaryotes (bacteria) are tiny and simple, with no nucleus and no membrane-bound organelles. Eukaryotes (animals, plants, fungi) are bigger, with a true nucleus and organelles like mitochondria.' },
      { q: 'Why do cells stay small?', a: 'Oxygen and food get in by diffusion through the membrane. Small cells have a big surface area compared with their volume, so materials get in and out fast enough.' },
      { q: 'What is cell differentiation?', a: 'When an unspecialised stem cell becomes a specialised cell with a special job, like a muscle, nerve or blood cell.' },
      { q: 'What does "form follows function" mean for specialised cells?', a: 'A cell changes its shape and its parts so it can do one job very well. Like one apple can become jam, pie or juice.' },
      { q: 'How is a red blood cell adapted to its job?', a: 'It is a flexible biconcave disc with no nucleus. So it has more room for haemoglobin to carry oxygen, a big surface area, and it can squeeze through thin vessels. It lives about 120 days.' },
      { q: 'How is a sperm cell adapted to its job?', a: 'It has a tail (flagellum) to swim to the egg, and a middle part full of mitochondria to give energy for swimming. The head holds the genetic material.' },
      { q: 'How is a nerve cell (neuron) adapted to its job?', a: 'It is very long, with an insulating myelin sheath. So it sends electrical messages fast around the body.' },
      { q: 'How is a cell in the trachea (windpipe) adapted?', a: 'It has tiny hairs called cilia. They trap dust and protect the lungs.' },
      { q: 'How is a muscle cell adapted?', a: 'It is packed with lots of mitochondria, because it needs lots of energy to move.' },
      { q: 'How is a root hair cell adapted?', a: 'It has a long finger-like part in the soil, which gives a big surface area to take in water and minerals. It has no chloroplasts, because there is no light underground.' },
      { q: 'How are xylem vessels adapted?', a: 'They are dead cells joined end to end into a tube, with walls made strong by lignin. They carry water up from the roots to the leaves without collapsing.' },
      { q: 'What happens in sickle cell anaemia?', a: 'Red blood cells become stiff and curved (sickle-shaped). They stick together and block blood vessels, so tissues do not get enough oxygen. When the form changes, the function fails.' },
      { q: 'Put in order: organ, cell, organism, tissue, organ system.', a: 'cell → tissue → organ → organ system → organism.' },
      { q: 'What is a tissue, an organ and an organ system?', a: 'Tissue = a group of similar cells doing the same job. Organ = different tissues working together (heart, stomach). Organ system = organs working together (digestive system).' },
      { q: 'Name the 4 main human tissues.', a: 'Muscle, nervous, epithelial (covering and lining) and connective (like bone and blood).' },
      { q: 'What is a biopsy?', a: 'Doctors take a small sample of tissue and look at it under a microscope, for example to find cancer cells.' },
      { q: 'Give 2 benefits of stem cell research.', a: 'New cures for diseases, and repairing damaged organs like the heart or spine. Also fewer people waiting for transplants, and help for diabetes.' },
      { q: 'Give 2 concerns about embryonic stem cells.', a: 'They come from embryos, which many people think is wrong. They can be risky (cells may grow out of control) and very expensive, so strict rules and laws are needed.' },
      { q: 'How do you answer a "discuss" or "evaluate" question?', a: 'Give 2 benefits, 2 concerns, then your own opinion with a reason. You can use the statement of inquiry about exciting but controversial developments in medicine.' },
      { q: 'Is "animalcule" a good name? Give another "-cule" word.', a: 'Yes: it means "tiny animal", and they were tiny living things. Other "-cule" words: molecule, minuscule.' },
    ],
  },
};
