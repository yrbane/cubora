import type { Dictionary } from './fr';

/** English. */
export const en: Dictionary = {
  meta: {
    name: 'English',
    title: 'Cubora — learn to solve the Rubik’s Cube',
    description:
      'Learn to solve the Rubik’s Cube step by step on a 3D cube, then explore every algorithm: F2L, OLL, PLL and patterns.',
  },
  app: {
    tagline: 'Solve the cube, layer by layer',
    learn: 'Learn',
    algorithms: 'Algorithms',
    help: 'Help',
    language: 'Language',
    modes: 'Mode',
    skip: 'Skip to content',
    version: 'Version {v}',
    noWebgl:
      'This browser cannot display the 3D cube (WebGL is unavailable). The lessons and algorithms are still readable.',
  },
  colors: ['yellow', 'orange', 'green', 'white', 'red', 'blue'],
  faces: {
    U: 'Up',
    D: 'Down',
    R: 'Right',
    L: 'Left',
    F: 'Front',
    B: 'Back',
  },
  player: {
    play: 'Play',
    pause: 'Pause',
    next: 'Next move',
    prev: 'Previous move',
    restart: 'Back to the start',
    speed: 'Speed',
    position: 'Position in the algorithm',
    moveOf: '{i} / {n}',
    empty: 'Pick a demonstration to animate it here.',
    free: 'Free cube',
    viewReset: 'Recentre the view',
    viewBelow: 'View from below',
    viewAbove: 'View from above',
    cube: 'Three-dimensional cube. Drag to rotate it.',
    turnFace: 'Turn the {color} face',
  },
  learn: {
    title: 'The course',
    progress: '{n} of {total} chapters completed',
    chapter: 'Chapter {i}',
    goal: 'Goal',
    watch: 'Show on the cube',
    watching: 'On screen',
    tips: 'Keep in mind',
    markDone: 'Got it, next chapter',
    finish: 'Finish the course',
    done: 'Completed',
    previous: 'Previous chapter',
    moves: '{n} moves',
  },
  chapters: {
    pieces: {
      title: 'Understand the cube',
      short: 'The cube',
      goal: 'Know what the cube is made of before turning it.',
      paragraphs: [
        'The cube has 26 pieces of three kinds. The 6 centres never move relative to each other: yellow always faces white, green faces blue, orange faces red. The centre is what gives a face its colour.',
        'The 12 edges carry two colours and the 8 corners carry three. An edge will never become a corner: each piece has exactly one home on the solved cube, the one its colours point to.',
        'So the cube is not solved face by face but layer by layer: the bottom layer first, then the middle one, then the top. Throughout the course, hold the cube with white on the bottom and yellow on top.',
      ],
      tips: ['Drag your finger or mouse across the cube to look at it from every angle.'],
      demos: {
        centers: { title: 'The 6 centres', text: 'Fixed: they set the colour of each face.' },
        edges: { title: 'The 12 edges', text: 'Two colours each, between two centres.' },
        corners: { title: 'The 8 corners', text: 'Three colours each, where three faces meet.' },
        full: { title: 'The whole cube', text: 'All 26 pieces together.' },
      },
    },
    notation: {
      title: 'Read the moves',
      short: 'Notation',
      goal: 'Read an algorithm such as R U R’ U’ and know how to perform it.',
      paragraphs: [
        'Each face has a letter: U (up), D (down), R (right), L (left), F (front), B (back).',
        'A letter on its own turns that face a quarter turn clockwise, as if you were looking straight at it. Followed by an apostrophe (R’), it turns the other way. Followed by a 2 (R2), it makes a half turn.',
        'Try it: drag a sticker to turn its row, or use the buttons below. To rotate the view, drag next to the cube. A chip takes the colour of the centre of the face to turn.',
      ],
      tips: [
        'Classic trap: for B and L, clockwise is judged while looking at that face, not from the front.',
        'Brackets in an algorithm change nothing: they group moves that flow well together.',
        'On a keyboard: type the letter of a face, holding Shift for the reverse direction.',
      ],
      demos: {},
    },
    cross: {
      title: 'The white cross',
      short: 'White cross',
      goal: 'Place the four white edges around the white centre, each lined up with the centre of its colour.',
      paragraphs: [
        'This step is not memorised, it is understood. Spot a white edge, look at its second colour, and bring it between the white centre and the centre of that colour.',
        'The cross is built on the bottom. To follow what happens there, use the “View from below” button next to the cube. Greyed pieces do not matter yet.',
        'An edge is correctly placed when its two colours touch the two matching centres. A white cross whose sides do not match the centres has to be redone.',
      ],
      tips: [
        'If a move disturbs an edge that is already placed, undo it right after storing the new one: that is what the final R does in the third example.',
      ],
      demos: {
        crossTop: {
          title: 'Edge on top, white facing up',
          text: 'Turn the top face until the side colour meets its centre, then bring the edge down with a half turn.',
        },
        crossMiddle: {
          title: 'Edge in the middle layer',
          text: 'A quarter turn of the face carrying its side colour is enough to bring it down.',
        },
        crossFlip: {
          title: 'Edge on top, white facing sideways',
          text: 'Shift it one step, tuck it into the middle layer, then bring it down as in the previous case.',
        },
      },
    },
    corners: {
      title: 'The white corners',
      short: 'White corners',
      goal: 'Complete the white face and, with it, the whole first layer.',
      paragraphs: [
        'Look in the top layer for a corner with white on it. Its two other colours tell you where it belongs: at the bottom, between the two centres of those colours.',
        'Turn the top face to bring the corner right above its home, then turn the whole cube so that home sits at the bottom, front, right. Now look at where the white sticker is: there are three cases, one algorithm for each.',
      ],
      tips: [
        'A white corner stuck at the bottom, in the wrong spot or twisted? Put it at the front right and do R U R’: it pops up into the top layer, ready to be placed.',
        'When you are done, each side should show a bottom row of three stickers in the colour of its centre.',
      ],
      demos: {
        cornerRight: {
          title: 'White faces right',
          text: 'The simplest case: three moves.',
        },
        cornerFront: {
          title: 'White faces you',
          text: 'The same motion mirrored, using the front face.',
        },
        cornerUp: {
          title: 'White faces up',
          text: 'First the corner is twisted, then you are back to the first case.',
        },
      },
    },
    middle: {
      title: 'The second layer',
      short: 'Second layer',
      goal: 'Place the four edges of the middle layer.',
      paragraphs: [
        'In the top layer, look for an edge with no yellow. Turn the top face until its side colour meets the matching centre, then turn the cube so that face is in front of you.',
        'Look at the colour on top of the edge: it matches either the right centre or the left centre. It tells you which side the edge goes down.',
      ],
      tips: [
        'An edge sits in the second layer but in the wrong place, or flipped? Use either algorithm to slide any other edge in there: yours pops back up to the top.',
        'If only edges with yellow are left on top, a misplaced edge has to be taken out first.',
      ],
      demos: {
        edgeRight: {
          title: 'The edge goes down to the right',
          text: 'Move the edge away, take the corner out, then bring both back in together.',
        },
        edgeLeft: {
          title: 'The edge goes down to the left',
          text: 'The exact mirror of the previous algorithm.',
        },
      },
    },
    yellowCross: {
      title: 'The yellow cross',
      short: 'Yellow cross',
      goal: 'Make a yellow cross appear on the top face, without caring about the sides.',
      paragraphs: [
        'Look only at the edges of the top face: the yellow draws a dot, an L, a line or already the cross. A single algorithm takes you from one shape to the next.',
        'It all comes down to how you hold the cube before starting: the L goes in the back-left corner, the line is held horizontally.',
      ],
      tips: [
        'Ignore the corners: whether they show yellow on top or not makes no difference at this step.',
      ],
      demos: {
        line: {
          title: 'The line',
          text: 'Line held horizontally: the algorithm once, and the cross is there.',
        },
        angle: {
          title: 'The L',
          text: 'L in the back-left corner: the algorithm twice, passing through the line.',
        },
        dot: {
          title: 'The dot',
          text: 'The algorithm once, a half turn of the top to reposition the L, then twice more.',
        },
      },
    },
    yellowEdges: {
      title: 'The yellow edges',
      short: 'Yellow edges',
      goal: 'Line up each arm of the yellow cross with the centre on its side.',
      paragraphs: [
        'Turn the top face and count the edges whose side colour matches its centre. You can always line up at least two.',
        'If all four match, move on to the next chapter. If two neighbouring edges are right, hold the cube so they are on the right and at the back, then do the algorithm: it swaps the other two.',
        'If the two correct edges are opposite each other, do the algorithm once from any side: you will then find two neighbouring edges.',
      ],
      tips: ['The final U is part of the algorithm: without it, the cross stays one step off.'],
      demos: {
        swap: {
          title: 'Swap two edges',
          text: 'The right and back edges stay put; the front and left edges trade places.',
        },
      },
    },
    cornersPlace: {
      title: 'Place the yellow corners',
      short: 'Place the corners',
      goal: 'Bring each yellow corner to its home, even if it is still twisted.',
      paragraphs: [
        'A corner is home when its three colours are those of the three centres around it, whichever way it is twisted.',
        'Find a corner that is already home and hold the cube so it sits at the top, front, right. The algorithm cycles the three other corners; sometimes it has to be done twice.',
        'No corner is home? Do the algorithm once from any side: one corner will fall into place.',
      ],
      tips: [
        'The four edges do not move during this algorithm: if the cross breaks, a move was reversed.',
      ],
      demos: {
        cycle: {
          title: 'Cycle three corners',
          text: 'The front-right corner stays where it is, the three others move on one place.',
        },
      },
    },
    cornersOrient: {
      title: 'Twist the yellow corners',
      short: 'Twist the corners',
      goal: 'Twist the last corners in place to finish the cube.',
      paragraphs: [
        'Hold the cube with a twisted corner at the top, front, right. Repeat R’ D’ R D until the yellow of that corner faces up: it takes two or four repetitions.',
        'After that, stop turning the cube in your hand. Turn only the top face to bring the next corner to the front right, and start again.',
        'During the process, the first two layers look completely scrambled. That is normal: they fall back into place when the last corner is twisted. One last adjustment of the top face, and the cube is solved.',
      ],
      tips: [
        'The trap of this step: rotating the whole cube between two corners. Only the top face may move.',
        'Always complete all four moves R’ D’ R D before checking the corner.',
      ],
      demos: {
        twist: {
          title: 'Two corners to twist',
          text: 'Two repetitions for the first corner, a quarter turn of the top, four repetitions for the second.',
        },
      },
    },
    practice: {
      title: 'Your turn',
      short: 'Guided solve',
      goal: 'Follow the full solve of a scrambled cube, step by step.',
      paragraphs: [
        'Scramble the cube: the solution is computed using only the algorithms from the course, then split step by step. Press play, or advance move by move to repeat each one on your own cube.',
      ],
      tips: [
        'To follow along with a real cube, scramble it with the scramble shown, yellow on top and green in front.',
      ],
      demos: {},
    },
  },
  notation: {
    faces: 'The six faces',
    wide: 'Two layers at once',
    slices: 'Middle slices',
    rotations: 'Turn the whole cube',
    advancedTitle: 'Going further',
    advanced:
      'Advanced algorithms also use lowercase letters (r, l, u, d, f, b), which turn two layers at once; M, E and S, the middle slices; and x, y, z, which rotate the whole cube in your hand without scrambling anything.',
    reset: 'Reset the cube',
    undo: 'Undo the last move',
  },
  practice: {
    scramble: 'Scramble the cube',
    again: 'New scramble',
    scrambleLabel: 'Scramble',
    summary: 'Solution in {n} moves',
    nothing: 'Already in place, nothing to turn.',
    current: 'Current step',
    edge: '{colors} edge',
    corner: '{colors} corner',
    eject: 'Take out a misplaced piece',
    alg: 'Apply the algorithm',
    adjust: 'Adjust the top face',
    lesson: 'Review the chapter',
    solved: 'Cube solved',
  },
  library: {
    title: 'Algorithm library',
    lead: '{n} algorithms, each one checked on the cube model. Pick a case to watch it being solved.',
    sets: {
      beginner: {
        title: 'Beginner method',
        desc: 'The nine algorithms from the course, from the first layer to the last corner.',
      },
      f2l: {
        title: 'F2L',
        desc: 'First two layers: insert a corner and its edge in a single motion.',
      },
      oll: {
        title: 'OLL',
        desc: 'Orient the last layer: make the top face fully yellow with one algorithm.',
      },
      pll: {
        title: 'PLL',
        desc: 'Permute the last layer: send the yellow pieces home with one algorithm.',
      },
      patterns: {
        title: 'Patterns',
        desc: 'Algorithms to run on a solved cube, just for the look of it.',
      },
    },
    search: 'Search a case or an algorithm',
    all: 'All',
    twoLook: '2-look',
    twoLookHint: 'The subset to learn first: the same step done with two short algorithms.',
    count: '{n} cases',
    none: 'No case matches. Clear the search or choose “All”.',
    moves: '{n} moves',
    selected: 'Case shown on the cube',
    filters: 'Filter by family',
    setsLabel: 'Algorithm sets',
    grayNote: 'Grey stickers are the ones whose colour does not matter for this case.',
  },
  groups: {
    firstLayer: 'First layer',
    secondLayer: 'Second layer',
    lastLayer: 'Last layer',
    f2lBasic: 'Basic inserts',
    f2lWhiteSide: 'Corner on top, white on the side',
    f2lWhiteUp: 'Corner on top, white facing up',
    f2lEdgeInSlot: 'Edge already in its slot',
    f2lCornerInSlot: 'Corner already in its slot',
    f2lBothInSlot: 'Pair in the slot, misplaced',
    ollCross: 'Cross',
    ollDot: 'Dot',
    ollT: 'T shapes',
    ollSquare: 'Squares',
    ollC: 'C shapes',
    ollW: 'W shapes',
    ollCornersDone: 'Corners oriented',
    ollP: 'P shapes',
    ollI: 'I shapes',
    ollFish: 'Fish',
    ollKnight: 'Knight moves',
    ollAwkward: 'Awkward shapes',
    ollSmallL: 'Small Ls',
    ollLightning: 'Lightning bolts',
    pllEdges: 'Edges only',
    pllCorners: 'Corners only',
    pllAdjacent: 'Adjacent corner swap',
    pllDiagonal: 'Diagonal corner swap',
    patternClassic: 'Classics',
    patternAdvanced: 'Showpieces',
  },
  cases: {
    'beginner-cornerRight': 'White corner, white on the right',
    'beginner-cornerFront': 'White corner, white in front',
    'beginner-cornerUp': 'White corner, white on top',
    'beginner-edgeRight': 'Middle edge, to the right',
    'beginner-edgeLeft': 'Middle edge, to the left',
    'beginner-yellowCross': 'Yellow cross',
    'beginner-yellowEdges': 'Yellow edge swap',
    'beginner-cornersPlace': 'Three-corner cycle',
    'beginner-cornersOrient': 'Yellow corner twist',
    'pattern-checkerboard': 'Checkerboard',
    'pattern-sixSpots': 'Six spots',
    'pattern-fourSpots': 'Four spots',
    'pattern-zigzag': 'Zigzag',
    'pattern-plus': 'Six crosses',
    'pattern-wire': 'Wire',
    'pattern-cubeInCube': 'Cube in a cube',
    'pattern-cubeInCubeInCube': 'Cube in a cube in a cube',
    'pattern-snake': 'Snake',
    'pattern-superflip': 'Superflip',
  },
  help: {
    title: 'How it works',
    close: 'Close',
    sections: [
      {
        title: 'Two modes',
        body: 'Learn follows a ten-chapter course, from discovering the pieces to the guided solve of a scrambled cube. Algorithms gathers every algorithm, sorted by method and family, each one playable on the cube.',
      },
      {
        title: 'The cube',
        body: 'Drag your finger or mouse across the cube to rotate it in space. The buttons next to the cube recentre the view or take it underneath. Grey stickers are the ones that do not matter for the current step. In the Notation chapter, dragging a sticker turns its row; drag next to the cube to rotate the view.',
      },
      {
        title: 'The player',
        body: 'Below the cube, the player runs the chosen algorithm. Play it through, step one move forward or back, change the speed, or tap a chip to jump to that move. A chip takes the colour of the centre of the face to turn.',
      },
      {
        title: 'The notation',
        body: 'U, D, R, L, F, B: a clockwise quarter turn of the up, down, right, left, front, back face. Apostrophe: the other way. 2: half turn. Lowercase: two layers. M, E, S: middle slices. x, y, z: the whole cube.',
      },
      {
        title: 'Your data',
        body: 'Your progress and language are stored in this browser only. Nothing is sent over the Internet.',
      },
    ],
    shortcutsTitle: 'Keyboard shortcuts',
    shortcuts: [
      { keys: 'Space', action: 'Play or pause' },
      { keys: '← →', action: 'Previous or next move' },
      { keys: 'Home', action: 'Back to the start of the algorithm' },
      { keys: 'U D R L F B', action: 'Turn a face (Notation chapter)' },
      { keys: 'Shift + letter', action: 'Turn the other way' },
    ],
  },
};
