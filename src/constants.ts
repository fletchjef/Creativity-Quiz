import { Question, PrimaryType, Subtype } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "When you walk into a new space, what's the first thing you notice?",
    options: [
      { value: 1, label: "The subtle details and lighting" },
      { value: 2, label: "The materials and textures used" },
      { value: 3, label: "The 'vibe' or story the room tells" },
      { value: 4, label: "The unusual or unexpected elements" },
      { value: 5, label: "The layout and visual harmony" },
      { value: 6, label: "How people are interacting in it" }
    ]
  },
  {
    id: 2,
    text: "How do you prefer to spend a free afternoon?",
    options: [
      { value: 1, label: "People-watching or sketching in a park" },
      { value: 2, label: "Building, baking, or fixing something" },
      { value: 3, label: "Writing, reading, or watching a movie" },
      { value: 4, label: "Exploring a new hobby or technique" },
      { value: 5, label: "Organizing your space or curating a list" },
      { value: 6, label: "Meeting friends for a collaborative project" }
    ]
  },
  {
    id: 3,
    text: "What's your biggest creative strength?",
    options: [
      { value: 1, label: "Deep focus and observation" },
      { value: 2, label: "Physical skill and craftsmanship" },
      { value: 3, label: "Imagination and narrative flow" },
      { value: 4, label: "Willingness to fail and try again" },
      { value: 5, label: "An eye for balance and aesthetics" },
      { value: 6, label: "Bringing people together" }
    ]
  },
  {
    id: 4,
    text: "When faced with a problem, you usually...",
    options: [
      { value: 1, label: "Step back and analyze it quietly" },
      { value: 2, label: "Start tinkering with a solution" },
      { value: 3, label: "Think about how to explain it to others" },
      { value: 4, label: "Try the most radical idea first" },
      { value: 5, label: "Look for the most elegant, clean fix" },
      { value: 6, label: "Ask for input from your network" }
    ]
  },
  {
    id: 5,
    text: "What kind of art museum exhibit draws you in most?",
    options: [
      { value: 1, label: "Hyper-realistic portraits or landscapes" },
      { value: 2, label: "Tactile sculptures or craft history" },
      { value: 3, label: "Graphic novels or cinematic installations" },
      { value: 4, label: "Experimental digital or abstract art" },
      { value: 5, label: "Modernist design or fashion" },
      { value: 6, label: "Interactive or community-based art" }
    ]
  },
  {
    id: 6,
    text: "Your ideal workspace is...",
    options: [
      { value: 1, label: "A quiet corner with a good view" },
      { value: 2, label: "A workshop full of tools and scraps" },
      { value: 3, label: "A cozy desk with books and notes" },
      { value: 4, label: "A flexible space that changes daily" },
      { value: 5, label: "A perfectly organized, minimal studio" },
      { value: 6, label: "A bustling hub where others work too" }
    ]
  },
  {
    id: 7,
    text: "How do you feel about rules and conventions?",
    options: [
      { value: 1, label: "They are interesting to study" },
      { value: 2, label: "They provide a necessary structure" },
      { value: 3, label: "They are tools for better storytelling" },
      { value: 4, label: "They are meant to be tested and broken" },
      { value: 5, label: "They help create order and beauty" },
      { value: 6, label: "They should be decided by the group" }
    ]
  },
  {
    id: 8,
    text: "What's your favorite part of a project?",
    options: [
      { value: 1, label: "The initial research and looking" },
      { value: 2, label: "The physical act of making" },
      { value: 3, label: "Developing the characters or theme" },
      { value: 4, label: "The 'aha!' moment of a new discovery" },
      { value: 5, label: "The final polishing and layout" },
      { value: 6, label: "Sharing the result with the world" }
    ]
  },
  {
    id: 9,
    text: "If you were a color, you'd be...",
    options: [
      { value: 1, label: "A subtle, observational grey" },
      { value: 2, label: "An earthy, grounded terracotta" },
      { value: 3, label: "A vibrant, narrative blue" },
      { value: 4, label: "A bold, experimental neon" },
      { value: 5, label: "A clean, sophisticated white" },
      { value: 6, label: "A warm, inclusive yellow" }
    ]
  },
  {
    id: 10,
    text: "What motivates you to create?",
    options: [
      { value: 1, label: "To capture the world as I see it" },
      { value: 2, label: "To master a craft or material" },
      { value: 3, label: "To share a message or story" },
      { value: 4, label: "To see what happens if I do 'this'" },
      { value: 5, label: "To bring more beauty and order" },
      { value: 6, label: "To connect with others" }
    ]
  }
];

export const PRIMARY_TYPES: PrimaryType[] = [
  { 
    min: 10, 
    max: 18, 
    title: "Observer", 
    description: "You are a master of the quiet gaze. You see the world with a clarity others miss, finding beauty in the subtle details and the stillness of the moment.",
    bgImage: "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?q=80&w=1920&auto=format&fit=crop" // Quiet observation/Lens
  },
  { 
    min: 19, 
    max: 26, 
    title: "Maker", 
    description: "You are a builder at heart. You find your flow when your hands are busy, translating your vision into tangible, physical objects.",
    bgImage: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1920&auto=format&fit=crop" // Pottery/Workshop
  },
  { 
    min: 27, 
    max: 34, 
    title: "Visual Storyteller", 
    description: "You bridge the gap between image and narrative. You see stories everywhere and use visual language to bring them to life for others.",
    bgImage: "https://images.unsplash.com/photo-1519791883288-dc8bd696e667?q=80&w=1920&auto=format&fit=crop" // Storytelling/Books
  },
  { 
    min: 35, 
    max: 42, 
    title: "Experimenter", 
    description: "You are a creative scientist. You aren't afraid of 'ugly' or 'weird'—you chase the thrill of the unknown and the joy of discovery.",
    bgImage: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1920&auto=format&fit=crop" // Abstract/Experimental
  },
  { 
    min: 43, 
    max: 50, 
    title: "Designer", 
    description: "You have an innate sense of harmony. You see the structure beneath the surface and strive to create order, elegance, and visual balance.",
    bgImage: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=1920&auto=format&fit=crop" // Design/Layout
  },
  { 
    min: 51, 
    max: 60, 
    title: "Creative Director", 
    description: "You see the big picture. You excel at synthesizing ideas and bringing people together to achieve a grand, collaborative vision.",
    bgImage: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?q=80&w=1920&auto=format&fit=crop" // Leadership/Moodboard
  }
];

export const SUBTYPES: Subtype[] = [
  {
    id: 1,
    title: "Observer",
    description: "You prefer careful observation. You find inspiration in the world around you by looking closer than anyone else.",
    artToTry: ["Drawing", "Photography", "Botanical Illustration"],
    archetype: "Georgia O'Keeffe",
    archetypeBio: "A pioneer of American Modernism, O'Keeffe is famous for her large-scale paintings of flowers and the landscapes of New Mexico, capturing the essence of her subjects through deep observation.",
    prompt: "Find a small, natural object (like a leaf or a stone). Spend 10 minutes just looking at it. Then, try to draw it, focusing only on the textures and shadows you never noticed before."
  },
  {
    id: 2,
    title: "Maker",
    description: "You enjoy working with materials. The tactile experience of creation is what drives your passion.",
    artToTry: ["Ceramics", "Woodworking", "Textile Art"],
    archetype: "Isamu Noguchi",
    archetypeBio: "A Japanese-American artist and landscape architect, Noguchi's work spans sculpture, furniture, and public spaces, always emphasizing the physical relationship between materials and the human body.",
    prompt: "Gather three different materials from your home (paper, string, foil, etc.). Without using glue, find a way to join them together into a 3D structure that stands on its own."
  },
  {
    id: 3,
    title: "Storyteller",
    description: "You communicate ideas through images. You are naturally drawn to narrative and character.",
    artToTry: ["Comics", "Illustration", "Animation"],
    archetype: "Hayao Miyazaki",
    archetypeBio: "The legendary co-founder of Studio Ghibli, Miyazaki is a master of hand-drawn animation, creating immersive worlds and complex characters that have redefined visual storytelling.",
    prompt: "Think of a simple emotion (like 'anticipation'). Draw a single character in a setting that conveys that emotion without using any words."
  },
  {
    id: 4,
    title: "Experimenter",
    description: "You enjoy trying unusual ideas. You thrive on the 'what if' and the process of trial and error.",
    artToTry: ["Mixed Media", "Abstract Art", "Digital Art"],
    archetype: "Yayoi Kusama",
    archetypeBio: "A contemporary Japanese artist known for her obsessive use of dots and pumpkins, Kusama's work explores infinity and self-obliteration through bold, experimental installations.",
    prompt: "Pick a tool you've never used for art (a fork, a sponge, an old credit card). Use it to apply paint or ink to a surface, focusing entirely on the patterns and marks it makes."
  },
  {
    id: 5,
    title: "Designer",
    description: "You notice visual harmony and layout. You are driven by the search for the perfect arrangement.",
    artToTry: ["Graphic Design", "Interior Design", "Fashion"],
    archetype: "Paula Scher",
    archetypeBio: "A partner at the design firm Pentagram, Scher is a graphic design icon known for her bold, architectural use of typography and her ability to create visual order in complex systems.",
    prompt: "Take five random objects from your desk. Arrange them in a way that feels perfectly balanced. Take a photo. Now, rearrange them to feel 'unbalanced' but still intentional."
  },
  {
    id: 6,
    title: "Connector",
    description: "You enjoy creative collaboration. You believe that art is at its best when it brings people together.",
    artToTry: ["Architecture", "Public Art", "Exhibition Design"],
    archetype: "Olafur Eliasson",
    archetypeBio: "An Icelandic-Danish artist whose large-scale installations use light, water, and air temperature to create immersive experiences that connect the viewer to their environment and each other.",
    prompt: "Think of a public space you visit often. Design a simple 'intervention' (like a colorful bench or a community mural) that would encourage strangers to talk to each other."
  }
];

export const SYNERGY_MAP: Record<string, Record<string, string>> = {
  "Observer": {
    "Designer": "Scientific Illustrator",
    "Storyteller": "Photojournalist",
    "Maker": "Master Craftsman",
    "Experimenter": "Visual Researcher",
    "Connector": "Documentary Filmmaker",
    "Observer": "Pure Artist"
  },
  "Maker": {
    "Designer": "Architect",
    "Experimenter": "Prototype Designer",
    "Storyteller": "Stop-Motion Animator",
    "Connector": "Community Builder",
    "Observer": "Restoration Artist",
    "Maker": "Artisan"
  },
  "Visual Storyteller": {
    "Storyteller": "Graphic Novelist",
    "Experimenter": "Concept Artist",
    "Designer": "Brand Storyteller",
    "Connector": "Creative Producer",
    "Observer": "Reportage Illustrator",
    "Maker": "Puppet Maker"
  },
  "Experimenter": {
    "Connector": "Installation Artist",
    "Storyteller": "Multimedia Artist",
    "Maker": "Material Innovator",
    "Designer": "UX Designer",
    "Observer": "Abstract Expressionist",
    "Experimenter": "Avant-Garde Creator"
  },
  "Designer": {
    "Connector": "Creative Director",
    "Observer": "Minimalist Designer",
    "Maker": "Industrial Designer",
    "Storyteller": "Editorial Designer",
    "Experimenter": "Generative Artist",
    "Designer": "Visual Architect"
  },
  "Creative Director": {
    "Connector": "Visionary Leader",
    "Designer": "Design Lead",
    "Storyteller": "Film Director",
    "Maker": "Production Designer",
    "Observer": "Art Curator",
    "Experimenter": "Innovation Consultant"
  }
};
