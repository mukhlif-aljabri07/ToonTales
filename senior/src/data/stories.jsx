export const stories = {
 story1: {
    id: 'story1',
    title: 'Treasure Hunt Adventure',
    description: 'Discover ancient secrets and hunt for legendary pirate treasure',
    backgroundVideo: '/assets/story1/videoplayback (1).mp4',
    fallbackImage: '/assets/story1/treasure-fallback.jpg',
        coverImage: '/assets/story1/story1cover.png', 

    storyData: {
      "1": {
        title: "The Mysterious Treasure Map",
        text: "Thunder growls outside as you rummage through your grandfather’s old attic, a place filled with forgotten trunks and layers of history. Behind a stack of dusty crates, you find a small leather chest sealed with a rusted clasp. When you open it, a warm glow spills out—there, wrapped gently in a piece of faded silk, rests an ancient treasure map. The parchment feels soft and warm, as though alive with magic. Faint golden lines trace two winding paths toward the legendary Starfish Treasure of Captain Oceana. As you tilt the map, the ink shimmers, and the central starfish emblem pulses softly, as if calling you toward a long-lost destiny.",
        choices: [
          { text: "Follow the shimmering Seashell Trail along the coastline", next: "1A" },
          { text: "Take the mysterious Driftwood Path through the forest", next: "1B" }
        ]
      },
      "1A": {
        title: "The Enchanted Seashell Trail",
        text: "You make your way toward the moonlit coast, where the Seashell Trail stretches ahead like a glowing ribbon. Thousands of seashells line the sandy path, each one glowing with soft hues of teal and lavender. As you walk, the shells emit faint whispers—echoes of old sea songs carried by the wind. Waves crash gently nearby, their mist sparkling in the moonlight. A sense of wonder and quiet magic surrounds you, as though the ocean itself is guiding your steps toward forgotten secrets.",
        choices: [
          { text: "Enter the mysterious Glowing Tide Cave", next: "2A-A" },
          { text: "Climb the ancient Seagull Lighthouse", next: "2A-B" }
        ]
      },
      "1B": {
        title: "The Whispering Driftwood Path",
        text: "The forest greets you with a hush as you step onto the Driftwood Path. Tall trees arch overhead, their branches woven together like the ribs of an ancient ship. Driftwood markers rise from the ground, each carved with glowing amber symbols that pulse gently as you pass. The air smells of damp moss and salt carried on the breeze. As you follow the trail, you notice weathered ship hulls merged into the forest landscape, now covered in vines and luminescent mushrooms. The woods feel alive—watchful, but welcoming you deeper into their mysteries.",
        choices: [
          { text: "Explore the mysterious Shipwreck Forest", next: "2B" },
          { text: "Climb the precarious Rope Ladder to the lookout", next: "2B-A" }
        ]
      },
      "2A-A": {
        title: "The Glowing Tide Cave",
        text: "The moment you step inside the Glowing Tide Cave, the world erupts into color. Towering bioluminescent crystals rise from the ground like frozen beams of rainbow light. Pools of clear water reflect shimmering patterns across the cavern walls. Ethereal sea-creatures made entirely of light drift lazily above you, leaving glittering trails that sparkle like falling stars. Carvings etched into the stone tell stories of Captain Oceana—tales of bravery, storms, and treasures hidden deep beneath the waves. The air hums with ancient energy, inviting you further inside.",
        choices: [
          { text: "Follow the path to meet the Pearl Guardian", next: "2A-A-A" },
          { text: "Take the tunnel toward the Singing Waterfall", next: "2A-A-B" }
        ]
      },
      "2A-B": {
        title: "The Seagull Lighthouse",
        text: "The old lighthouse stands proudly against the crashing waves, its stone walls weathered by centuries of storms. Inside, you climb a spiraling staircase lit by slivers of moonlight slipping through narrow windows. When you reach the top, the circular chamber opens to a breathtaking panorama of the coastline below. Ancient navigation tools lie scattered across wooden tables—brass compasses, rolled-up charts, and a massive crystal lens that still channels moonlight into a piercing white beam. A gentle hum fills the room, as though the lighthouse remembers every sailor it once guided home.",
        choices: [
          { text: "Study the Lighthouse Keeper's magical journal", next: "2A-B-A" },
          { text: "Investigate the mysterious Storm Signal Chamber", next: "2A-B-B" }
        ]
      },
      "2B": {
        title: "The Shipwreck Forest",
        text: "The Shipwreck Forest greets you with haunting beauty. Ship masts tower above like ancient trees, their tattered sails now draped in glowing vines. Hulls split in half form twisting tunnels and natural bridges connecting one wreck to another. As you walk, the creaking of old wood echoes through the forest—like whispers from long-lost sailors. Strange, luminous plants grow along the pathways, lighting your way with soft blues and greens. Every step feels like walking through history, a place where the sea and forest have woven themselves into something completely new.",
        choices: [
          { text: "Open the mysterious Hidden Trapdoor", next: "2B-B" }
        ]
      },
      "2B-A": {
        title: "The Rope Ladder Lookout",
        text: "You grip the rope ladder as it sways gently in the wind, climbing higher and higher above the forest floor. When you reach the top, you find yourself in a crow’s nest built into the tallest shipwreck in the entire forest. The view is breathtaking—clouds drift so close you feel you could reach out and touch them. Old weather instruments sit scattered around the platform, still ticking and whirring with faint traces of magic. A brass telescope points toward the horizon, waiting for someone brave enough to uncover its secrets.",
        choices: [
          { text: "Search for the legendary Sky Captain's Chest", next: "2B-A-A" },
          { text: "Enter the mysterious Cloud Compass Room", next: "2B-A-B" }
        ]
      },
      "2A-A-A": {
        title: "The Pearl Guardian's Chamber",
        text: "The chamber glows with soft, shifting colors as you step inside. At its center floats an enormous pearl, shimmering with swirling light. Gentle water spirits glide around it in graceful circles. Suddenly, the Pearl Guardian appears—a majestic figure shaped from liquid light, her voice flowing like a soothing tide. She asks you riddles about courage, kindness, and the sea. When you answer with honesty and heart, she smiles warmly and presents you with the Wisdom Pearl, a radiant gem filled with the knowledge of oceans past and future.",
        ending: "Pearl of Ancient Wisdom",
        choices: []
      },
      "2A-A-B": {
        title: "The Chamber of Singing Waters",
        text: "A gentle chorus leads you to a cavern where a massive waterfall flows upward instead of down, sparkling as it rises toward the ceiling. The water sings as it climbs, creating harmonies that fill the chamber with ancient melodies. Behind the waterfall, you discover a hidden grotto where treasure chests pulse in rhythm with the music. Inside them lie magical instruments: conch shells whispering lost sea tales, wave harps that soothe storms, and ocean drums capable of calling friendly creatures from the deep.",
        ending: "Treasure of Ocean Melodies",
        choices: []
      },
      "2A-B-A": {
        title: "The Keeper's Study",
        text: "The lighthouse keeper’s study feels alive with history. Maps clutter every surface—some hand-drawn, others enchanted to reveal shifting stars. When you open the keeper’s journal, the pages glow faintly and animate into moving scenes of Captain Oceana’s voyages. Storms swirl, sea monsters dive across the margins, and mighty ships dance across the water. As you decipher the journal’s final coded map, it transforms into a brilliant celestial chart, illuminating all the secret routes that span both sea and sky.",
        ending: "Keeper's Star Map",
        choices: []
      },
      "2A-B-B": {
        title: "The Storm Chamber",
        text: "You step into a circular room filled with miniature swirling storms contained within crystal domes. Lightning crackles softly as tiny cyclones twist above platforms of enchanted glass. Strange instruments surround the room—levers that summon winds, knobs that coax thunder, and dials that shape clouds. When you align the crystals during a passing storm, a hidden compartment opens to reveal the Weather Crystal, a gem that glows with swirling patterns and grants you the rare ability to understand and gently influence the elements.",
        ending: "Stormcaller's Crystal",
        choices: []
      },
      "2B-A-A": {
        title: "The Sky Captain's Vault",
        text: "A soft breeze carries you across a floating cloud platform where the Sky Captain’s Chest rests, watched over by playful cloud spirits. The chest opens easily, revealing treasures crafted for explorers of the sky: a compass that points not north, but toward adventure; a spyglass capable of peering through time; and maps etched in silver ink that rewrite themselves with every new discovery you make.",
        ending: "Sky Navigator's Tools",
        choices: []
      },
      "2B-A-B": {
        title: "The Cloud Compass Observatory",
        text: "Inside the observatory, shifting clouds paint living maps across the curved walls, showing distant islands and changing winds. At the center stands a massive compass unlike any other. Its needle spins slowly until you place your hand on it—then it steadies, glowing softly as it points toward your heart’s truest desire. Visions blossom around you: places you’ve yet to explore, friends you’ll meet, and the many lives you’ll brighten on your journey.",
        ending: "Compass of True Destiny",
        choices: []
      },
      "2B-B": {
        title: "The Underground Smuggler's Network",
        text: "The trapdoor creaks open to reveal a maze of ancient tunnels lit by clusters of glowing mushrooms. The further you walk, the more secrets you uncover: hidden alcoves filled with relics from distant lands, maps drawn by forgotten explorers, and journals describing mysterious trade routes. The air hums with the energy of countless stories woven into the earth. You realize you’ve stumbled upon a network used by smugglers and treasure hunters long before your time—its secrets now yours to keep.",
        ending: "Tunnel of Ancient Secrets",
        choices: []
      }
    }
  },
   story2: {
    id: 'story2',
    title: 'Space Adventure: The Nebula of Wonders',
    description: 'Explore the cosmos and discover alien worlds',
    backgroundVideo: '/assets/story2/videoplayback.mp4',
    fallbackImage: '/assets/story2/space-fallback.jpg',
        coverImage: '/assets/story2/story2cover.png',
    storyData: {
      "A": {
        title: "The Nebula of Wonders",
        text: "Nova drifts weightlessly inside her small but sturdy ship, *The Comet Hopper*, as it glides toward the breathtaking Nebula of Wonders. Vast clouds of cosmic dust swirl around her like living paintings—stripes of pink, blue, and gold blending into shimmering patterns. Stars sparkle inside the nebula like scattered diamonds, each one pulsing with a heartbeat of its own. Suddenly, two wormholes bloom open ahead of her—one glowing crystal-blue, the other shimmering violet like spilled starlight. The blue wormhole sparkles with sharp, icy rays, while the violet one ripples in soft waves as though calling her deeper into the galaxy.",
        choices: [
          { text: "Enter the Blue Crystal Wormhole", next: "B1" },
          { text: "Enter the Violet Starstream Wormhole", next: "B2" }
        ]
      },
      "B1": {
        title: "The Crystal Belt",
        text: "The ship emerges into a peaceful expanse filled with enormous drifting crystals, each one humming with a low cosmic tone that vibrates gently through Nova’s suit. Rainbow light refracts across the void as the crystals rotate in slow spirals. Out of nowhere, a small spherical robot zooms forward—Pip-42—its glowing eyes blinking like friendly stars. It zips around Nova in excited loops. 'Explorer detected!' it beeps, voice cheerful and metallic. 'Welcome to the Crystal Belt. State your mission, adventurer of the cosmos!'",
        choices: [
          { text: "Search for alien life hidden in the crystals", next: "C1" },
          { text: "Look for the ancient Crystal Core rumored to grant power", next: "C2" }
        ]
      },
      "B2": {
        title: "Starlight Station",
        text: "Nova rides a river of streaming starlight and gently docks beside Starlight Station, a peaceful metallic outpost glowing like a lantern above a soft pink planet. The station radiates warm energy, and the windows reflect swirling pastel clouds from the world below. As Nova steps out, a hologram flickers to life—Astra, a tall guardian of shimmering light, projecting calm kindness. 'Traveler,' she greets with a soft echo, 'you have reached the Starlight Station. What wisdom do you seek beneath these gentle stars?'",
        choices: [
          { text: "Learn the secrets of the pink planet", next: "C3" },
          { text: "Accept a mission to fix a broken star", next: "C4" }
        ]
      },
      "C1": {
        title: "Crystal Caverns",
        text: "Deep inside a giant floating crystal, Nova and Pip-42 wander through breathtaking caverns carved entirely from shining quartz-like walls. Light ripples across every surface, casting dancing reflections that move with them like silent companions. A soft hum fills the air, vibrating with hidden energy. Then Nova notices something unusual—fresh glowing footprints appearing one by one on the crystal path ahead, each print fading slowly as if made by an invisible being. Pip-42 emits a high-pitched beep of excitement. 'Lifeform detected! The trail is active—what’s our next move?'",
        choices: [
          { text: "Follow the glowing footprints", next: "D1" },
          { text: "Scan the cavern walls for hidden messages", next: "D2" }
        ]
      },
      "C2": {
        title: "The Ancient Core Chamber",
        text: "The cavern opens into a vast chamber where a colossal crystal—the legendary Ancient Core—floats weightlessly above a stone platform. Bolts of shimmering energy crackle through the air, lighting the chamber in waves of electric blue. Ancient runes etched into the walls glow faintly, telling forgotten stories of cosmic guardians who once protected the galaxy. Pip-42 hovers behind Nova, its voice quivering. 'Warning: energy levels extremely high. Approach with caution, explorer.'",
        choices: [
          { text: "Touch the Ancient Core directly", next: "D3" },
          { text: "Try to activate it using your space-tablet", next: "D4" }
        ]
      },
      "C3": {
        title: "The Pink Planet",
        text: "Nova steps onto the velvety surface of the pink planet, where the ground glows softly beneath her boots, as if lit from within. The air sparkles with drifting particles of stardust that twirl gently around her. Suddenly, floating luminous creatures appear—Glimmers—each one shining in warm pastel hues. They circle her in playful spirals, chiming soft musical notes that sound like tiny bells. Their gentle lights brighten with excitement as they welcome her to their peaceful world.",
        choices: [
          { text: "Follow the Glimmers to their village", next: "D5" },
          { text: "Ask the Glimmers to teach you how they glow", next: "D6" }
        ]
      },
      "C4": {
        title: "The Dying Star",
        text: "Astra guides Nova to a viewing deck where a distant star flickers weakly, its golden light dimming like a lantern running out of fuel. Waves of fading heat ripple across the blackness. Nearby planets drift in chilly shadows, waiting for salvation. Astra’s voice softens with urgency. 'This star has given warmth to the galaxy for millennia. If we do not act soon, its light will fade forever—and many worlds will lose their spark of life.'",
        choices: [
          { text: "Use your ship's energy beam to reignite the star", next: "D7" },
          { text: "Search for the lost Star Spark needed to restart it", next: "D8" }
        ]
      },
      "D1": {
        title: "The Crystal Cloak",
        text: "The footprints lead Nova into a hidden hollow where a shimmering shimmer of light slowly forms into a gentle alien being—Vee. At first transparent, Vee gradually reveals itself as a graceful creature woven entirely from shifting beams of light. Grateful for Nova’s bravery and kindness, Vee creates a cloak woven from crystal energy. It floats into Nova’s hands, sparkling like woven moonlight. 'Wear this gift,' Vee whispers softly, 'and you shall move unseen through the darkest corners of space.'",
        ending: "Crystal Cloak of Stealth",
        choices: []
      },
      "D2": {
        title: "Star Navigator Badge",
        text: "Nova scans the crystal walls, and ancient symbols ignite in cascading waves of light. The cavern transforms into a breathtaking 3D star map—entire galaxies swirling around her like glowing constellations in motion. Pip-42 eagerly records every fragment of data before forging a golden badge shaped like a tiny shooting star. It attaches it to Nova’s suit with pride. 'Congratulations! You are now an official Star Navigator of the Crystal Belt!'",
        ending: "Star Navigator Badge",
        choices: []
      },
      "D3": {
        title: "Light-Pulse Ability",
        text: "As Nova gently places her hand on the Ancient Core, a surge of warm, brilliant energy flows into her suit. Blue light wraps around her like a living ribbon, filling her with a new sense of power and harmony. Her fingertips sparkle, and beams of soft light pulse outward in rhythmic waves. She realizes she can now send light signals, illuminate darkness, and manipulate small objects with glowing energy. She has become a beacon in the shadows of space.",
        ending: "Light-Pulse Ability",
        choices: []
      },
      "D4": {
        title: "Crystal Companion",
        text: "Nova’s tablet glows brightly, syncing with the Ancient Core. A sphere of light emerges, spinning gracefully until it forms a tiny crystal creature—Lumina. With a soft melodic hum, Lumina floats up to Nova’s shoulder like a loyal friend. 'Explorer,’ Lumina speaks gently, ‘I am the keeper of crystal wisdom. I shall accompany you through the cosmos and guide you with knowledge long forgotten.'",
        ending: "Crystal Companion Lumina",
        choices: []
      },
      "D5": {
        title: "Keeper of Light",
        text: "The Glimmers lead Nova to their shimmering village, woven from strands of living starlight. Floating lanterns drift through the air, humming gentle harmonies. At the village center, the elder Glimmer gifts Nova a radiant orb no larger than a marble. It glows warmly in her hands. 'You have shown great kindness,' the elder chimes softly. 'From this day on, you are Keeper of Light—protector of harmony among the stars.'",
        ending: "Keeper of Light Title",
        choices: []
      },
      "D6": {
        title: "Star Glow Skill",
        text: "Nova sits with the Glimmers in a quiet meadow where the air shimmers with cosmic dust. They teach her how to focus her energy and let her inner light shine. Slowly, her spacesuit begins to glow in gentle waves, matching the rhythm of the Glimmers' own radiance. Tiny sparkles float around her as she learns to brighten dark places, send glowing signals across great distances, and soothe frightened creatures with warm starlight.",
        ending: "Star Glow Skill",
        choices: []
      },
      "D7": {
        title: "Star Engineer",
        text: "Nova positions her ship carefully and channels its remaining energy into a focused beam. The moment the beam touches the fading star, a brilliant explosion of golden light erupts, spreading across the sky like fire blooming in slow motion. Warmth floods the nearby worlds as the star roars back to life. Astra watches with pride. 'You have restored an ancient sun,' she declares. 'From this day, you are the Star Engineer of this galaxy.'",
        ending: "Star Engineer Title",
        choices: []
      },
      "D8": {
        title: "Spark Finder Medal",
        text: "In a hidden cosmic cave, Nova discovers the legendary Star Spark—a brilliant gem that pulses like a tiny sun. When she places it gently into the heart of the dying star, a dazzling wave of energy bursts forth. The star awakens with renewed brilliance, glowing stronger than ever before. Astra awards Nova a shining medal shaped like a blazing spark. 'You have found what many believed impossible,' Astra says with deep gratitude. 'You are forever a Spark Finder.'",
        ending: "Spark Finder Medal",
        choices: []
      }
    }
  }
};