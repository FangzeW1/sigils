// Series II: emotions, disciplines and abstract forces.
// Each motif is drawn from its own original geometric paths, not image assets.
export const seriesTwo = [
  {
    id: "joy", name: "Joy", rarity: "Common", weight: 100,
    colors: ["#eea948", "#ffd579", "#fff1bb"],
    description: "A warmth that spills beyond its source, making even ordinary moments shine.",
    motif: [
      ...Array.from({length:8},(_,i)=>({p:"M100 40 L106 56 L100 63 L94 56Z",f:i%2,r:i*45})),
      {p:"M100 65 A35 35 0 1 1 99.99 65Z",f:0},
      {p:"M100 71 A29 29 0 1 1 99.99 71Z",f:1},
      {p:"M82 106 Q100 126 118 106",s:2,w:5},
      {p:"M81 92 Q85 87 89 92 M111 92 Q115 87 119 92",s:2,w:4}
    ]
  },
  {
    id: "anger", name: "Anger", rarity: "Common", weight: 100,
    colors: ["#ef644f", "#aa3044", "#ffd1a0"],
    description: "A storm born within, capable of breaking a cage or burning the hands that hold it.",
    motif: [
  {
    "p": "M100 39 L119 65 L145 58 L139 85 L161 100 L139 115 L145 142 L119 135 L100 161 L81 135 L55 142 L61 115 L39 100 L61 85 L55 58 L81 65Z",
    "f": 1,
    "s": 0,
    "w": 3
  },
  {
    "p": "M65 79 L94 96 L70 105Z M135 79 L106 96 L130 105Z",
    "f": 2
  },
  {
    "p": "M80 130 Q100 107 120 130",
    "s": 0,
    "w": 6
  },
  {
    "p": "M100 55 L100 76",
    "s": 0,
    "w": 3
  }
]
  },
  {
    id: "sorrow", name: "Sorrow", rarity: "Common", weight: 100,
    colors: ["#7286b7", "#b3c0e0", "#e7e9f7"],
    description: "The rain that falls when words fail, carrying what the heart cannot keep.",
    motif: [
      {p:"M45 83 Q100 36 155 83 Q100 119 45 83Z",s:1,w:4},
      {p:"M100 68 A15 15 0 1 1 99.99 68Z",f:0},
      {p:"M100 73 A10 10 0 1 1 99.99 73Z",f:2},
      {p:"M100 100 C94 116 83 127 83 139 A17 17 0 0 0 117 139 C117 127 106 116 100 100Z",f:0},
      {p:"M94 132 Q89 141 97 145",s:2,w:3},
      {p:"M65 63 L58 52 M135 63 L142 52",s:0,w:3}
    ]
  },
  {
    id: "magic", name: "Magic", rarity: "Epic", weight: 12,
    colors: ["#a98af1", "#f0b8ff", "#fff0d0"],
    description: "The impossible made briefly real, when wonder becomes a force of its own.",
    motif: [
      {p:"M55 147 L116 75 L125 84 L64 156Z",f:0},
      {p:"M60 147 L121 80",s:1,w:2},
      {p:"M126 42 L132 65 L154 71 L132 77 L126 100 L120 77 L98 71 L120 65Z",f:2},
      {p:"M126 57 L130 71 L126 85 L122 71Z",f:1},
      {p:"M67 52 L71 64 L83 68 L71 72 L67 84 L63 72 L51 68 L63 64Z M143 110 L147 119 L156 123 L147 127 L143 136 L139 127 L130 123 L139 119Z",f:1},
      {p:"M85 94 L91 100 L85 106 L79 100Z M109 128 L115 134 L109 140 L103 134Z",f:0}
    ]
  },
  {
    id: "science", name: "Science", rarity: "Uncommon", weight: 50,
    colors: ["#54bba9", "#ade7dd", "#f2fff1"],
    description: "A question asked of the universe, and the patience to listen to its answer.",
    motif: [
      ...Array.from({length:3},(_,i)=>({p:"M43 100 C43 65 157 65 157 100 C157 135 43 135 43 100Z",s:i===1?1:0,w:4,r:i*60})),
      {p:"M100 91 A9 9 0 1 1 99.99 91Z",f:2},
      ...Array.from({length:3},(_,i)=>({p:"M147 94 A6 6 0 1 1 146.99 94Z",f:2,r:i*120}))
    ]
  },
  {
    id: "alchemy", name: "Alchemy", rarity: "Rare", weight: 20,
    colors: ["#c6ae62", "#6bcf9a", "#f6e5aa"],
    description: "The art of transformation, seeking something extraordinary within the ordinary.",
    motif: [
      {p:"M82 47 H118 V59 H111 V84 L143 133 Q149 146 135 147 H65 Q51 146 57 133 L89 84 V59 H82Z",s:2,w:4},
      {p:"M76 114 Q87 103 100 114 T124 114 L140 139 H60Z",f:1},
      {p:"M100 76 L125 119 H75Z",s:0,w:3},
      {p:"M83 105 H117",s:0,w:3},
      {p:"M94 124 A4 4 0 1 1 93.99 124Z M112 130 A3 3 0 1 1 111.99 130Z M101 51 A4 4 0 1 1 100.99 51Z",f:2}
    ]
  },
  {
    id: "love", name: "Love", rarity: "Common", weight: 100,
    colors: ["#dd7798", "#f7b8c7", "#ffe9e0"],
    description: "Two paths that need not merge, but choose to walk beside one another.",
    motif: [
      {p:"M100 145 C87 129 47 104 47 78 C47 52 76 46 94 66 C113 42 151 55 153 80 C155 107 116 130 100 145Z",s:0,w:5},
      {p:"M99 129 C88 115 60 95 62 79 C64 62 82 62 95 79 C110 98 120 112 132 100 C145 87 135 66 119 72 C108 76 101 89 93 100 C82 116 70 111 62 100",s:1,w:6},
      {p:"M100 88 L105 96 L113 100 L105 104 L100 112 L95 104 L87 100 L95 96Z",f:2},
      {p:"M100 40 V49 M48 137 L57 130 M152 137 L143 130",s:1,w:3}
    ]
  },
  {
    id: "duality", name: "Duality", rarity: "Epic", weight: 12,
    colors: ["#ded6b6", "#7764a5", "#bdb0ed"],
    description: "Opposites held together, neither complete without the existence of the other.",
    motif: [
      {p:"M100 43 A57 57 0 1 1 99.99 43Z",f:1},
      {p:"M100 43 A57 57 0 0 0 100 157 A28.5 28.5 0 0 0 100 100 A28.5 28.5 0 0 1 100 43Z",f:0},
      {p:"M100 65 L109 71.5 L100 78 L91 71.5Z",f:0},
      {p:"M100 122 L109 128.5 L100 135 L91 128.5Z",f:1},
      {p:"M100 43 A57 57 0 1 1 99.99 43Z",s:2,w:2},
      {p:"M100 35 V42 M100 158 V165",s:2,w:2}
    ]
  },
  {
    id: "crystal", name: "Crystal", rarity: "Common", weight: 100,
    colors: ["#9a85d8", "#bde7ef", "#f3edff"],
    description: "Geometry born in darkness, gathering hidden light into a thousand facets.",
    motif: [
      // Two smaller prisms sit behind the tall, precisely faceted central crystal.
      {p:"M60 76 L78 91 L79 130 L66 148 L49 125 L49 91Z",f:0},
      {p:"M60 76 L78 91 L66 106 L49 91Z",f:1},
      {p:"M49 91 L66 106 V148 L49 125Z",f:1},
      {p:"M66 106 L78 91 L79 130 L66 148Z",f:0},
      {p:"M139 65 L154 86 L152 127 L132 149 L120 131 L123 88Z",f:0},
      {p:"M139 65 L154 86 L136 103 L123 88Z",f:2},
      {p:"M123 88 L136 103 L132 149 L120 131Z",f:0},
      {p:"M136 103 L154 86 L152 127 L132 149Z",f:1},
      {p:"M100 37 L123 62 L121 130 L100 158 L79 130 L77 62Z",f:0},
      {p:"M100 37 L77 62 L100 84Z",f:2},
      {p:"M100 37 L123 62 L100 84Z",f:1},
      {p:"M77 62 L100 84 V158 L79 130Z",f:0},
      {p:"M100 84 L123 62 L121 130 L100 158Z",f:1},
      {p:"M100 84 V158 M77 62 L100 84 L123 62",s:2,w:1.8},
      {p:"M88 89 V118",s:2,w:2.5}
    ]
  },
  {
    id: "blood", name: "Blood", rarity: "Common", weight: 100,
    colors: ["#d44b62", "#8f2943", "#f7a4a4"],
    description: "The red thread that binds the body to its beating heart.",
    motif: [
      {p:"M100 39 C85 70 53 91 53 118 C53 142 73 157 100 157 C127 157 147 142 147 118 C147 91 115 70 100 39Z",f:1},
      {p:"M100 47 C86 76 62 98 62 118 A38 38 0 1 0 138 118 C138 98 114 76 100 47Z",s:0,w:4},
      {p:"M64 118 H84 L95 94 L108 139 L117 118 H136",s:2,w:5},
      {p:"M81 84 Q71 98 68 109",s:0,w:3}
    ]
  },
  {
    id: "time", name: "Time", rarity: "Mythic", weight: 8,
    colors: ["#c8a76c", "#f3dfab", "#a4d8cb"],
    description: "The one river that never turns back, carrying all things toward their next form.",
    motif: [
      {p:"M62 48 H138 M62 152 H138",s:0,w:8},
      {p:"M70 55 C70 85 83 89 100 100 C117 89 130 85 130 55 M70 145 C70 115 83 111 100 100 C117 111 130 115 130 145",s:1,w:4},
      {p:"M78 68 H122 Q118 85 100 94 Q82 85 78 68Z",f:0},
      {p:"M77 143 L100 119 L123 143Z",f:0},
      {p:"M100 96 V117",s:1,w:3},
      {p:"M45 86 L51 100 L45 114 M155 86 L149 100 L155 114",s:2,w:3}
    ]
  },
  {
    id: "space", name: "Space", rarity: "Mythic", weight: 8,
    colors: ["#7c70dd", "#b7a7ff", "#d4efff"],
    description: "The vast distance between every star, holding room for everything yet unknown.",
    motif: [
      // Two tapered galactic arms flow in opposite directions without crossing.
      {p:"M100 100 C112 86 129 87 139 101 C157 130 121 157 86 155 C118 165 158 151 163 113 C165 82 135 65 112 75 C102 79 97 89 100 100Z",f:0},
      {p:"M100 100 C112 86 129 87 139 101 C157 130 121 157 86 155 C118 165 158 151 163 113 C165 82 135 65 112 75 C102 79 97 89 100 100Z",f:1,r:180},
      {p:"M117 81 C140 76 155 92 155 111 C156 135 139 149 120 154",s:1,w:2.5},
      {p:"M117 81 C140 76 155 92 155 111 C156 135 139 149 120 154",s:2,w:2.5,r:180},
      {p:"M100 89 L104 96 L112 100 L104 104 L100 111 L96 104 L88 100 L96 96Z",f:2},
      {p:"M57 61 L60 67 L67 70 L60 73 L57 79 L54 73 L47 70 L54 67Z M143 121 L146 127 L153 130 L146 133 L143 139 L140 133 L133 130 L140 127Z",f:2},
      {p:"M141 48 L145 52 L141 56 L137 52Z M59 144 L63 148 L59 152 L55 148Z",f:1}
    ]
  },
  {
    id: "dream", name: "Dream", rarity: "Common", weight: 100,
    colors: ["#ad82d0", "#e6c9ee", "#f8d6a1"],
    description: "A world woven behind closed eyes, where the impossible has no name.",
    motif: [
      {p:"M57 112 Q100 143 143 112",s:1,w:5},
      {p:"M69 121 L65 131 M85 128 L83 140 M100 131 V143 M115 128 L117 140 M131 121 L135 131",s:0,w:3},
      {p:"M100 40 L106 57 L123 63 L106 69 L100 86 L94 69 L77 63 L94 57Z",f:2},
      {p:"M66 67 L70 78 L81 82 L70 86 L66 97 L62 86 L51 82 L62 78Z M134 67 L138 78 L149 82 L138 86 L134 97 L130 86 L119 82 L130 78Z",f:1},
      {p:"M100 94 L106 100 L100 106 L94 100Z",f:0}
    ]
  },
  {
    id: "order", name: "Order", rarity: "Epic", weight: 12,
    colors: ["#839db2", "#c5dfec", "#e4f2ee"],
    description: "The pattern that holds a thousand separate pieces in perfect relation.",
    motif: [
      {p:"M100 43 L149 71 V129 L100 157 L51 129 V71Z",s:0,w:4},
      {p:"M100 56 L138 78 V122 L100 144 L62 122 V78Z M100 77 L120 89 V111 L100 123 L80 111 V89Z",s:1,w:3},
      {p:"M100 56 V77 M138 78 L120 89 M138 122 L120 111 M100 144 V123 M62 122 L80 111 M62 78 L80 89",s:0,w:4},
      {p:"M100 88 L112 100 L100 112 L88 100Z",f:2}
    ]
  },
  {
    id: "chaos", name: "Chaos", rarity: "Epic", weight: 12,
    colors: ["#e27eac", "#ea9c58", "#8848bc"],
    description: "The unruly space between patterns, where every certainty can become a new possibility.",
    motif: [
      // A fractured seal with deliberate gaps, displaced facets, and a turbulent core.
      {p:"M88 40 L113 56 L107 83 L93 77 L74 58Z",f:2},
      {p:"M88 40 L113 56 L93 77Z",f:0},
      {p:"M124 48 L155 70 L139 97 L116 91 L126 72Z",f:0},
      {p:"M124 48 L155 70 L126 72Z",f:1},
      {p:"M151 107 L159 133 L127 151 L114 128 L133 113Z",f:2},
      {p:"M151 107 L159 133 L127 151 L133 113Z",f:0},
      {p:"M103 159 L76 151 L65 126 L89 118 L106 132Z",f:0},
      {p:"M103 159 L76 151 L89 118Z",f:2},
      {p:"M42 118 L47 87 L67 69 L83 91 L66 108Z",f:2},
      {p:"M42 118 L47 87 L67 69 L66 108Z",f:0},
      {p:"M99 83 L117 99 L108 117 L91 113 L80 98Z",f:1},
      {p:"M99 83 L103 100 L91 113 L80 98Z",f:0},
      {p:"M49 62 L57 52 L62 65Z M144 47 L153 54 L141 59Z M58 144 L68 157 L51 153Z",f:1}
    ]
  },
  {
    id: "sound", name: "Sound", rarity: "Common", weight: 100,
    colors: ["#6ac9bf", "#b2e4d2", "#f2d08b"],
    description: "An invisible ripple that makes itself known only by moving through something else.",
    motif: [
      {p:"M48 100 H58 L67 79 L79 121 L91 61 L105 139 L119 74 L130 121 L140 100 H152",s:1,w:5},
      {p:"M58 65 Q100 35 142 65 M58 135 Q100 165 142 135",s:0,w:3},
      {p:"M75 52 L80 57 L75 62 L70 57Z M125 138 L130 143 L125 148 L120 143Z",f:2},
      {p:"M42 100 A3 3 0 1 1 41.99 100Z M158 97 A3 3 0 1 1 157.99 97Z",f:2}
    ]
  },
  {
    id: "shadow", name: "Shadow", rarity: "Uncommon", weight: 50,
    colors: ["#8c85ac", "#c2b7da", "#48405f"],
    description: "A faithful companion that vanishes when the light is gone.",
    motif: [
      {p:"M100 40 L155 79 L142 145 L100 160 L58 145 L45 79Z",f:2},
      {p:"M100 40 L100 160 L58 145 L45 79Z",f:0},
      {p:"M100 52 L145 84 L134 137 L100 149 L66 137 L55 84Z",s:1,w:2},
      {p:"M66 94 L92 102 L71 107Z M134 94 L108 102 L129 107Z",f:1},
      {p:"M100 113 L90 133 H110Z",f:2},
      {p:"M100 53 V85",s:1,w:2}
    ]
  },
  {
    id: "light", name: "Light", rarity: "Common", weight: 100,
    colors: ["#f1d18b", "#fff6dc", "#bce7eb"],
    description: "The first thing to reveal the world, yet a thing that cannot itself be held.",
    motif: [
      ...Array.from({length:8},(_,i)=>({p:"M100 39 L104 60 L100 67 L96 60Z",f:i%2?2:0,r:i*45})),
      {p:"M100 69 L131 100 L100 131 L69 100Z",f:1},
      {p:"M100 69 L100 100 L69 100Z M100 100 L131 100 L100 131Z",f:0},
      {p:"M100 69 L131 100 L100 131 L69 100Z",s:2,w:2},
      {p:"M100 82 L104 96 L118 100 L104 104 L100 118 L96 104 L82 100 L96 96Z",f:1}
    ]
  },
  {
    id: "memory", name: "Memory", rarity: "Rare", weight: 20,
    colors: ["#b58f6e", "#e8cfa9", "#a5d1cb"],
    description: "A fragment of a world that no longer exists, kept alive by the one who remembers.",
    motif: [
      {p:"M100 77 Q72 61 47 74 V133 Q75 123 100 140 Q125 123 153 133 V74 Q128 61 100 77Z",f:0},
      {p:"M100 80 Q73 66 54 79 V124 Q77 116 100 132 Q123 116 146 124 V79 Q127 66 100 80Z",f:1},
      {p:"M100 80 V132 M64 87 Q80 84 92 91 M64 97 Q80 94 92 101 M64 107 Q80 104 92 111 M108 91 Q120 84 136 87 M108 101 Q120 94 136 97",s:0,w:2},
      {p:"M126 72 V116 L118 110 L110 116 V73Z",f:2},
      {p:"M100 42 L105 53 L116 58 L105 63 L100 74 L95 63 L84 58 L95 53Z",f:2}
    ]
  },
  {
    id: "gravity", name: "Gravity", rarity: "Epic", weight: 12,
    colors: ["#818df2", "#b9c3ff", "#e5e5fa"],
    description: "The quiet pull that gathers distant things, bending even the paths they meant to take.",
    motif: [
      {p:"M44 67 Q100 105 156 67 M40 88 Q100 121 160 88 M40 112 Q100 145 160 112 M50 135 Q100 161 150 135",s:0,w:3},
      {p:"M58 50 Q95 100 58 150 M82 42 Q100 100 82 158 M118 42 Q100 100 118 158 M142 50 Q105 100 142 150",s:1,w:2},
      {p:"M100 77 A23 23 0 1 1 99.99 77Z",f:0},
      {p:"M100 77 A23 23 0 0 1 100 123 Q125 100 100 77Z",f:1},
      {p:"M92 87 Q83 94 86 104",s:2,w:3}
    ]
  },
  {
    id: "poison", name: "Poison", rarity: "Common", weight: 100,
    colors: ["#9edb58", "#76539f", "#e4ffad"],
    description: "A quiet corruption, turning what once sustained life into the very thing that unravels it.",
    motif: [
      {p:"M100 47 C91 70 65 94 65 116 A35 35 0 0 0 135 116 C135 94 109 70 100 47Z",f:1},
      {p:"M100 57 C91 80 73 99 73 116 A27 27 0 0 0 127 116 C127 99 109 80 100 57Z",f:0},
      {p:"M100 57 C91 80 73 99 73 116 A27 27 0 0 0 100 143 Q85 119 100 57Z",f:2},
      {p:"M80 112 Q100 98 120 112 Q100 126 80 112Z",f:1},
      {p:"M100 105 L105 112 L100 119 L95 112Z",f:2},
      {p:"M57 124 C40 113 47 99 56 90 S67 71 56 63 M143 124 C160 113 153 99 144 90 S133 71 144 63",s:0,w:3},
      {p:"M77 47 A4 4 0 1 1 76.99 47Z M123 47 A4 4 0 1 1 122.99 47Z M100 154 A4 4 0 1 1 99.99 154Z",f:2}
    ]
  },
  {
    id: "good", name: "Good", rarity: "Epic", weight: 12,
    colors: ["#e5c16f", "#fff5dc", "#a9d9ed"],
    description: "The choice to carry a little light into a world that owes you none.",
    motif: [
      {p:"M94 132 Q49 126 43 61 Q61 78 80 83 L67 63 Q91 78 96 104Z M106 132 Q151 126 157 61 Q139 78 120 83 L133 63 Q109 78 104 104Z",f:0},
      {p:"M94 121 Q63 113 53 80 Q72 96 89 98Z M106 121 Q137 113 147 80 Q128 96 111 98Z",f:2},
      {p:"M100 43 L112 85 L137 99 L112 111 L100 151 L88 111 L63 99 L88 85Z",f:0},
      {p:"M100 57 L106 91 L124 99 L106 107 L100 135 L94 107 L76 99 L94 91Z",f:1},
      {p:"M72 49 Q100 29 128 49 M77 151 Q100 165 123 151",s:2,w:2},
      {p:"M100 30 L104 36 L100 42 L96 36Z",f:1}
    ]
  },
  {
    id: "evil", name: "Evil", rarity: "Epic", weight: 12,
    colors: ["#dc4058", "#684078", "#211b2b"],
    description: "The will to extinguish another's light, simply because it can be done.",
    motif: [
      {p:"M43 48 L76 76 L100 53 L124 76 L157 48 L142 116 L100 159 L58 116Z",f:1},
      {p:"M43 48 L83 91 L100 65 L117 91 L157 48 L137 111 L100 159 L63 111Z",f:0},
      {p:"M56 65 L79 96 L100 78 L121 96 L144 65 L130 111 L100 144 L70 111Z",f:2},
      {p:"M66 103 Q100 74 134 103 Q100 132 66 103Z",f:0},
      {p:"M100 86 Q112 103 100 120 Q88 103 100 86Z",f:2},
      {p:"M100 94 L103 103 L100 112 L97 103Z",f:1},
      {p:"M50 125 L67 143 M150 125 L133 143 M100 151 V164",s:0,w:3}
    ]
  },
{
  "id": "hope",
  "name": "Hope",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#e9a55d",
    "#ffe5a1",
    "#759fa9"
  ],
  "description": "The promise of a dawn not yet seen.",
  "motif": [
    {
      "p": "M48 113 A52 52 0 0 1 152 113Z",
      "f": 0
    },
    {
      "p": "M63 113 A37 37 0 0 1 137 113Z",
      "f": 1
    },
    {
      "p": "M42 119 H158 M53 131 H147 M72 143 H128",
      "s": 2,
      "w": 4
    },
    {
      "p": "M100 40 V52 M55 58 L64 68 M145 58 L136 68 M38 88 L49 92 M162 88 L151 92",
      "s": 1,
      "w": 3
    }
  ]
},
{
  "id": "fear",
  "name": "Fear",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#798b9a",
    "#b8c7cf",
    "#34414f"
  ],
  "description": "The shape uncertainty takes when the familiar falls away.",
  "motif": [
    {
      "p": "M100 40 L144 66 L153 105 L132 143 L100 160 L68 143 L47 105 L56 66Z",
      "f": 2
    },
    {
      "p": "M100 48 L137 71 L143 102 L125 139 L100 151 L75 139 L57 102 L63 71Z",
      "s": 0,
      "w": 3
    },
    {
      "p": "M63 71 L91 88 L77 105 L57 102Z M137 71 L109 88 L123 105 L143 102Z",
      "f": 0
    },
    {
      "p": "M69 84 L90 94 L77 98Z M131 84 L110 94 L123 98Z",
      "f": 1
    },
    {
      "p": "M100 98 L88 124 L100 140 L112 124Z",
      "f": 0
    },
    {
      "p": "M100 108 L94 124 L100 132 L106 124Z",
      "f": 2
    },
    {
      "p": "M100 48 L91 65 L104 78 L97 90 M75 139 L82 123 M125 139 L118 123",
      "s": 1,
      "w": 2
    }
  ]
},
{
  "id": "fate",
  "name": "Fate",
  "rarity": "Mythic",
  "weight": 8,
  "colors": [
    "#cf9d68",
    "#eac8ef",
    "#fff0c5"
  ],
  "description": "Countless paths woven into a moment that cannot be undone.",
  "motif": [
    {
      "p": "M47 48 Q150 74 100 100 T153 152 M100 40 Q40 74 100 100 T100 160 M153 48 Q50 74 100 100 T47 152",
      "s": 0,
      "w": 4
    },
    {
      "p": "M47 48 Q45 130 153 152 M153 48 Q155 130 47 152",
      "s": 1,
      "w": 3
    },
    {
      "p": "M100 83 L117 100 L100 117 L83 100Z",
      "f": 2
    },
    {
      "p": "M100 35 L105 40 L100 45 L95 40Z",
      "f": 1,
      "r": 0
    },
    {
      "p": "M100 35 L105 40 L100 45 L95 40Z",
      "f": 1,
      "r": 60
    },
    {
      "p": "M100 35 L105 40 L100 45 L95 40Z",
      "f": 1,
      "r": 120
    },
    {
      "p": "M100 35 L105 40 L100 45 L95 40Z",
      "f": 1,
      "r": 180
    },
    {
      "p": "M100 35 L105 40 L100 45 L95 40Z",
      "f": 1,
      "r": 240
    },
    {
      "p": "M100 35 L105 40 L100 45 L95 40Z",
      "f": 1,
      "r": 300
    }
  ]
},
{
  "id": "truth",
  "name": "Truth",
  "rarity": "Epic",
  "weight": 12,
  "colors": [
    "#70b8ba",
    "#d6f4e9",
    "#f9e7bd"
  ],
  "description": "What remains when every comforting reflection is stripped away.",
  "motif": [
    {
      "p": "M100 40 L145 65 L145 135 L100 160 L55 135 L55 65Z",
      "f": 0
    },
    {
      "p": "M100 49 L136 70 L136 130 L100 151 L64 130 L64 70Z",
      "f": 1
    },
    {
      "p": "M100 49 L136 70 L64 130 L64 70Z",
      "f": 0
    },
    {
      "p": "M100 49 L100 151 M64 70 L136 130",
      "s": 2,
      "w": 2
    },
    {
      "p": "M100 81 L119 100 L100 119 L81 100Z",
      "f": 2
    },
    {
      "p": "M100 88 L112 100 L100 112 L88 100Z",
      "f": 1
    }
  ]
},
{
  "id": "illusion",
  "name": "Illusion",
  "rarity": "Epic",
  "weight": 12,
  "colors": [
    "#d78ab7",
    "#79c8cc",
    "#f3d5ee"
  ],
  "description": "A convincing shape built from contradictions.",
  "motif": [
    {
      "p": "M100 43 L157 143 H43 L100 43Z M100 75 L71 127 H129Z",
      "f": 0
    },
    {
      "p": "M100 43 L116 71 L71 143 H43Z",
      "f": 1
    },
    {
      "p": "M116 71 L157 143 H71 L87 127 H129 L100 75Z",
      "f": 2
    },
    {
      "p": "M100 43 L116 71 L100 75 L71 127 L87 127",
      "s": 0,
      "w": 2
    }
  ]
},
{
  "id": "nightmare",
  "name": "Nightmare",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#a35b91",
    "#553b78",
    "#e5a3bd"
  ],
  "description": "The dream that refuses to release its hold.",
  "motif": [
    {
      "p": "M124 43 C68 40 43 91 65 132 C90 175 145 150 154 111 C124 138 88 112 91 83 Q95 58 124 43Z",
      "f": 1
    },
    {
      "p": "M124 43 C68 40 43 91 65 132 Q80 145 100 147 Q60 115 79 77 Q92 52 124 43Z",
      "f": 0
    },
    {
      "p": "M65 72 L48 58 L57 86 M60 112 L40 119 L70 126 M99 150 L91 165 L116 151 M140 139 L157 146 L150 121",
      "f": 0
    },
    {
      "p": "M119 67 L123 80 L136 84 L123 88 L119 101 L115 88 L102 84 L115 80Z",
      "f": 2
    }
  ]
},
{
  "id": "creation",
  "name": "Creation",
  "rarity": "Mythic",
  "weight": 8,
  "colors": [
    "#e7b45e",
    "#80d7bc",
    "#fff4cb"
  ],
  "description": "The first spark from which a thousand forms unfold.",
  "motif": [
    {
      "p": "M100 59 L136 79 L100 100 L64 79Z",
      "f": 2
    },
    {
      "p": "M64 79 L100 100 V140 L64 119Z",
      "f": 0
    },
    {
      "p": "M100 100 L136 79 V119 L100 140Z",
      "f": 1
    },
    {
      "p": "M100 68 L120 79 L100 91 L80 79Z",
      "f": 0
    },
    {
      "p": "M100 100 V140 M64 79 L100 100 L136 79",
      "s": 2,
      "w": 2
    },
    {
      "p": "M100 29 L109 36 L100 43 L91 36Z",
      "f": 1,
      "r": 0
    },
    {
      "p": "M100 29 L100 36 L91 36Z",
      "f": 2,
      "r": 0
    },
    {
      "p": "M100 47 V54",
      "s": 2,
      "w": 1.5,
      "r": 0
    },
    {
      "p": "M100 29 L109 36 L100 43 L91 36Z",
      "f": 0,
      "r": 60
    },
    {
      "p": "M100 29 L100 36 L91 36Z",
      "f": 2,
      "r": 60
    },
    {
      "p": "M100 47 V54",
      "s": 2,
      "w": 1.5,
      "r": 60
    },
    {
      "p": "M100 29 L109 36 L100 43 L91 36Z",
      "f": 1,
      "r": 120
    },
    {
      "p": "M100 29 L100 36 L91 36Z",
      "f": 2,
      "r": 120
    },
    {
      "p": "M100 47 V54",
      "s": 2,
      "w": 1.5,
      "r": 120
    },
    {
      "p": "M100 29 L109 36 L100 43 L91 36Z",
      "f": 0,
      "r": 180
    },
    {
      "p": "M100 29 L100 36 L91 36Z",
      "f": 2,
      "r": 180
    },
    {
      "p": "M100 47 V54",
      "s": 2,
      "w": 1.5,
      "r": 180
    },
    {
      "p": "M100 29 L109 36 L100 43 L91 36Z",
      "f": 1,
      "r": 240
    },
    {
      "p": "M100 29 L100 36 L91 36Z",
      "f": 2,
      "r": 240
    },
    {
      "p": "M100 47 V54",
      "s": 2,
      "w": 1.5,
      "r": 240
    },
    {
      "p": "M100 29 L109 36 L100 43 L91 36Z",
      "f": 0,
      "r": 300
    },
    {
      "p": "M100 29 L100 36 L91 36Z",
      "f": 2,
      "r": 300
    },
    {
      "p": "M100 47 V54",
      "s": 2,
      "w": 1.5,
      "r": 300
    }
  ]
},
{
  "id": "destruction",
  "name": "Destruction",
  "rarity": "Mythic",
  "weight": 8,
  "colors": [
    "#e47a4c",
    "#8c4058",
    "#ffd4a1"
  ],
  "description": "The force that breaks a whole into things that can never fit again.",
  "motif": [
    {
      "p": "M96 43 A57 57 0 0 0 84 155 L96 125 L81 108 L105 84 L92 70Z",
      "f": 0
    },
    {
      "p": "M106 43 A57 57 0 0 1 112 155 L105 129 L122 108 L113 88 L126 67Z",
      "f": 1
    },
    {
      "p": "M96 43 L92 70 L105 84 L81 108 L96 125 L84 155 M106 43 L126 67 L113 88 L122 108 L105 129 L112 155",
      "s": 2,
      "w": 3
    },
    {
      "p": "M52 76 Q72 63 92 70 M126 67 Q144 73 150 85 M49 116 Q68 128 96 125 M105 129 Q133 129 151 115",
      "s": 2,
      "w": 2
    },
    {
      "p": "M100 87 L108 98 L100 109 L92 98Z M99 149 L105 160 L96 165Z M100 32 L106 37 L100 42 L94 37Z",
      "f": 2
    }
  ]
},
{
  "id": "ocean",
  "name": "Ocean",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#287f9f",
    "#65d4ce",
    "#d5f7ef"
  ],
  "description": "A restless expanse, carrying the pull of distant shores.",
  "motif": [
    {
      "p": "M40 126 C57 120 64 76 99 63 C126 53 151 69 151 91 C151 107 138 115 125 108 C139 100 135 86 122 85 C102 83 96 113 80 127 Q61 141 40 126Z",
      "f": 0
    },
    {
      "p": "M40 126 C65 121 70 85 99 70 C122 58 146 70 151 91 C139 75 120 72 107 83 C91 96 89 122 68 132Z",
      "f": 1
    },
    {
      "p": "M99 70 C122 58 146 70 151 91 Q139 77 127 79 Q117 73 107 83",
      "s": 2,
      "w": 3
    },
    {
      "p": "M43 139 Q62 130 81 140 T119 140 T157 139 M59 151 Q78 143 97 151 T140 151",
      "s": 1,
      "w": 4
    },
    {
      "p": "M125 108 Q138 115 145 104 M83 116 Q92 106 95 96",
      "s": 2,
      "w": 2
    }
  ]
},
{
  "id": "sand",
  "name": "Sand",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#c48b54",
    "#e7ba77",
    "#fff0bd"
  ],
  "description": "A landscape remade by every passing wind.",
  "motif": [
    {
      "p": "M42 121 Q79 62 119 105 Q139 125 158 122 L158 143 H42Z",
      "f": 0
    },
    {
      "p": "M42 132 Q85 101 109 114 Q139 131 158 91 V143 H42Z",
      "f": 1
    },
    {
      "p": "M42 132 Q85 101 109 114 Q139 131 158 91",
      "s": 2,
      "w": 3
    },
    {
      "p": "M53 143 Q91 127 123 143 M66 62 Q91 52 118 62 M87 75 Q110 69 139 76",
      "s": 0,
      "w": 3
    }
  ]
},
{
  "id": "storm",
  "name": "Storm",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#7386bd",
    "#b7c6dc",
    "#f5d879"
  ],
  "description": "The sky gathering its voice until silence can no longer hold.",
  "motif": [
    {
      "p": "M48 99 Q35 75 60 67 Q65 42 91 53 Q117 35 133 63 Q163 60 159 88 Q169 108 145 111 H60 Q43 110 48 99Z",
      "f": 0
    },
    {
      "p": "M58 88 Q72 69 91 85 Q110 101 132 78 Q146 72 153 86",
      "s": 1,
      "w": 5
    },
    {
      "p": "M98 104 L82 131 H100 L91 158 L126 119 H107 L117 104Z",
      "f": 2
    },
    {
      "p": "M60 120 L51 137 M142 120 L133 137 M72 139 L65 153",
      "s": 1,
      "w": 3
    }
  ]
},
{
  "id": "color",
  "name": "Color",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#ed83b2",
    "#72d8ce",
    "#f5d17c"
  ],
  "description": "A thousand ways for light to become something more than light.",
  "motif": [
    {
      "p": "M100 40 C125 48 135 70 119 91 L100 100 C111 73 90 63 100 40Z",
      "f": 0,
      "r": 0
    },
    {
      "p": "M100 40 C125 48 135 70 119 91 L100 100 C111 73 90 63 100 40Z",
      "f": 1,
      "r": 60
    },
    {
      "p": "M100 40 C125 48 135 70 119 91 L100 100 C111 73 90 63 100 40Z",
      "f": 2,
      "r": 120
    },
    {
      "p": "M100 40 C125 48 135 70 119 91 L100 100 C111 73 90 63 100 40Z",
      "f": 0,
      "r": 180
    },
    {
      "p": "M100 40 C125 48 135 70 119 91 L100 100 C111 73 90 63 100 40Z",
      "f": 1,
      "r": 240
    },
    {
      "p": "M100 40 C125 48 135 70 119 91 L100 100 C111 73 90 63 100 40Z",
      "f": 2,
      "r": 300
    },
    {
      "p": "M100 88 L112 100 L100 112 L88 100Z",
      "f": 2
    }
  ]
},
{
  "id": "hate",
  "name": "Hate",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#b83e59",
    "#e87a62",
    "#542d48"
  ],
  "description": "A fire that consumes the vessel in which it is kept.",
  "motif": [
    {
      "p": "M100 66 C75 36 43 54 46 83 C49 111 78 132 100 151 C122 132 151 111 154 83 C157 54 125 36 100 66Z",
      "f": 2
    },
    {
      "p": "M94 75 C74 49 54 63 55 84 Q59 109 91 137 L82 109 L103 90Z",
      "f": 0
    },
    {
      "p": "M106 75 C126 49 146 63 145 84 Q141 109 109 137 L118 109 L97 90Z",
      "f": 0
    },
    {
      "p": "M100 60 L109 83 L91 103 L109 116 L100 148",
      "s": 1,
      "w": 4
    },
    {
      "p": "M47 49 L58 58 M153 49 L142 58 M100 37 V48",
      "s": 1,
      "w": 3
    }
  ]
},
{
  "id": "glass",
  "name": "Glass",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#8bbecb",
    "#d8f5f1",
    "#7898b7"
  ],
  "description": "A fragile boundary between the world and its reflection.",
  "motif": [
    {
      "p": "M70 45 L146 64 L130 155 L54 136Z",
      "f": 2
    },
    {
      "p": "M76 53 L137 70 L124 146 L63 130Z",
      "f": 0
    },
    {
      "p": "M76 53 L137 70 L63 130Z",
      "f": 1
    },
    {
      "p": "M76 53 L137 70 L124 146 L63 130Z",
      "s": 1,
      "w": 3
    },
    {
      "p": "M72 105 L121 67 M68 119 L130 76 M105 138 L126 121",
      "s": 1,
      "w": 2
    },
    {
      "p": "M47 64 L50 73 L59 76 L50 79 L47 88 L44 79 L35 76 L44 73Z M151 117 L154 126 L163 129 L154 132 L151 141 L148 132 L139 129 L148 126Z",
      "f": 1
    }
  ]
},
{
  "id": "soul",
  "name": "Soul",
  "rarity": "Mythic",
  "weight": 8,
  "colors": [
    "#a6a0e9",
    "#83d8c5",
    "#fff2d8"
  ],
  "description": "The quiet essence that remains when every outward form is forgotten.",
  "motif": [
    {
      "p": "M100 38 C128 63 145 85 133 113 C123 138 100 151 100 163 C100 145 68 133 65 109 C60 84 83 66 100 38Z",
      "f": 0
    },
    {
      "p": "M100 55 C108 80 133 94 120 117 Q112 131 100 143 Q107 118 91 105 Q76 90 100 55Z",
      "f": 1
    },
    {
      "p": "M100 82 C95 99 111 108 100 125 C86 112 89 96 100 82Z",
      "f": 2
    },
    {
      "p": "M55 69 Q34 100 55 131 M145 69 Q166 100 145 131",
      "s": 1,
      "w": 3
    },
    {
      "p": "M100 29 L104 34 L100 39 L96 34Z M48 100 L53 105 L48 110 L43 105Z M152 100 L157 105 L152 110 L147 105Z",
      "f": 2
    }
  ]
},
{
  "id": "fiction",
  "name": "Fiction",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#bd8bc9",
    "#f0b28f",
    "#f9e6c9"
  ],
  "description": "A world that never was, yet lives wherever someone imagines it.",
  "motif": [
    {
      "p": "M100 104 Q70 83 45 94 V143 Q73 132 100 151 Q127 132 155 143 V94 Q130 83 100 104Z",
      "f": 0
    },
    {
      "p": "M100 109 Q72 91 53 100 V135 Q77 126 100 143 Q123 126 147 135 V100 Q128 91 100 109Z",
      "f": 2
    },
    {
      "p": "M100 109 V143 M64 110 Q78 107 91 115 M109 115 Q122 107 136 110",
      "s": 0,
      "w": 2
    },
    {
      "p": "M70 91 V65 L82 65 V51 L94 51 V65 H106 V51 H118 V65 H130 V91 L100 104Z",
      "f": 1
    },
    {
      "p": "M94 88 V76 Q100 67 106 76 V88Z",
      "f": 0
    },
    {
      "p": "M100 31 L104 39 L112 43 L104 47 L100 55 L96 47 L88 43 L96 39Z",
      "f": 2
    }
  ]
},
{
  "id": "reality",
  "name": "Reality",
  "rarity": "Mythic",
  "weight": 8,
  "colors": [
    "#739c9a",
    "#d4c9a5",
    "#eaf0df"
  ],
  "description": "The world that persists beyond the stories we tell about it.",
  "motif": [
    {
      "p": "M47 54 H153 V146 H47Z",
      "s": 1,
      "w": 4
    },
    {
      "p": "M54 61 H146 V139 H54Z",
      "f": 0
    },
    {
      "p": "M54 139 L84 92 L105 116 L127 83 L146 139Z",
      "f": 1
    },
    {
      "p": "M84 92 L96 107 L84 104 L73 109Z M127 83 L138 105 L127 99 L118 101Z",
      "f": 2
    },
    {
      "p": "M111 69 A10 10 0 1 1 110.99 69Z",
      "f": 2
    },
    {
      "p": "M39 73 V46 H66 M134 46 H161 V73 M39 127 V154 H66 M134 154 H161 V127",
      "s": 2,
      "w": 3
    }
  ]
},
{
  "id": "stone",
  "name": "Stone",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#777e89",
    "#b2aaa0",
    "#e3d8c5"
  ],
  "description": "A fragment of the world, weathered but enduring.",
  "motif": [
    {
      "p": "M43 113 L61 65 L106 47 L145 69 L159 118 L130 150 L65 145Z",
      "f": 0
    },
    {
      "p": "M61 65 L106 47 L145 69 L112 94 L78 88Z",
      "f": 1
    },
    {
      "p": "M43 113 L78 88 L112 94 L100 137 L65 145Z",
      "f": 1
    },
    {
      "p": "M61 65 L78 88 L112 94 L145 69 M78 88 L68 113 L100 137 L130 150 M112 94 L135 112 L159 118",
      "s": 2,
      "w": 2
    },
    {
      "p": "M51 116 L70 123 L82 119 L96 128 M116 57 L109 69 L122 76",
      "s": 2,
      "w": 3
    }
  ]
},
{
  "id": "despair",
  "name": "Despair",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#545578",
    "#9993b6",
    "#d8d5e5"
  ],
  "description": "When even the distant light seems beyond reach.",
  "motif": [
    {
      "p": "M61 61 A47 47 0 0 1 93 45 M107 45 A47 47 0 0 1 139 61 M54 72 L48 84 M146 72 L152 84",
      "s": 1,
      "w": 3
    },
    {
      "p": "M100 61 L87 85 L69 109 Q59 132 82 145 L96 127 L88 111 L109 91Z",
      "f": 0
    },
    {
      "p": "M110 97 L137 122 Q143 141 117 151 L105 133 L114 117 L100 109Z",
      "f": 1
    },
    {
      "p": "M100 70 L94 90 L105 99 L88 111 L96 127 L82 145",
      "s": 2,
      "w": 2
    },
    {
      "p": "M100 33 L105 39 L100 45 L95 39Z M99 143 L105 153 L97 159 L92 151Z M113 160 L117 166 L109 169Z",
      "f": 2
    },
    {
      "p": "M61 95 L56 106 M145 99 L150 110",
      "s": 1,
      "w": 2
    }
  ]
},
{
  "id": "logic",
  "name": "Logic",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#438e91",
    "#a0d6c4",
    "#f3e9cb"
  ],
  "description": "The quiet architecture of a conclusion that follows.",
  "motif": [
    {
      "p": "M100 43 L149 72 V128 L100 157 L51 128 V72Z M100 43 V77 M149 72 L120 89 M149 128 L120 111 M100 157 V123 M51 128 L80 111 M51 72 L80 89",
      "s": 0,
      "w": 3
    },
    {
      "p": "M100 77 L120 89 V111 L100 123 L80 111 V89Z M100 43 L51 128 L149 128Z M100 157 L51 72 L149 72Z",
      "s": 1,
      "w": 2
    },
    {
      "p": "M100 88 L112 100 L100 112 L88 100Z",
      "f": 2
    },
    {
      "p": "M100 35 L108 43 L100 51 L92 43Z",
      "f": 1
    },
    {
      "p": "M100 35 V43 H92Z",
      "f": 2
    },
    {
      "p": "M149 64 L157 72 L149 80 L141 72Z",
      "f": 1
    },
    {
      "p": "M149 64 V72 H141Z",
      "f": 2
    },
    {
      "p": "M149 120 L157 128 L149 136 L141 128Z",
      "f": 1
    },
    {
      "p": "M149 120 V128 H141Z",
      "f": 2
    },
    {
      "p": "M100 149 L108 157 L100 165 L92 157Z",
      "f": 1
    },
    {
      "p": "M100 149 V157 H92Z",
      "f": 2
    },
    {
      "p": "M51 120 L59 128 L51 136 L43 128Z",
      "f": 1
    },
    {
      "p": "M51 120 V128 H43Z",
      "f": 2
    },
    {
      "p": "M51 64 L59 72 L51 80 L43 72Z",
      "f": 1
    },
    {
      "p": "M51 64 V72 H43Z",
      "f": 2
    }
  ]
},
{
  "id": "wood",
  "name": "Wood",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#805035",
    "#c28b50",
    "#efd0a0"
  ],
  "description": "Years written in rings, each season held within the grain.",
  "motif": [
    {
      "p": "M100 42 C134 39 159 68 158 102 C157 137 132 159 97 157 C62 155 41 134 42 99 C43 65 68 45 100 42Z",
      "f": 0
    },
    {
      "p": "M100 50 C130 47 150 73 150 102 C149 130 128 150 97 149 C69 147 50 127 50 99 C51 72 72 53 100 50Z",
      "f": 1
    },
    {
      "p": "M100 61 C124 58 139 79 138 102 C137 125 121 139 98 137 C76 136 62 120 62 99 C63 78 80 64 100 61Z M99 75 C117 72 126 87 125 103 C124 119 112 126 98 124 C83 122 74 111 75 98 C76 85 86 77 99 75Z M99 89 Q114 86 113 103 Q110 116 98 111 Q86 108 88 99 Q90 91 99 89Z",
      "s": 0,
      "w": 3
    },
    {
      "p": "M100 50 L94 75 M150 102 L126 103 M65 139 L79 120",
      "s": 2,
      "w": 2
    }
  ]
},
{
  "id": "gold",
  "name": "Gold",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#b77a25",
    "#edbf58",
    "#fff0ad"
  ],
  "description": "The sun made tangible, treasured across the ages.",
  "motif": [
    {
      "p": "M78 64 L151 84 L157.2 105.6 L123.6 135.8 L41.8 113.4 L48 91Z",
      "f": 0
    },
    {
      "p": "M48 91 L121 111 L123.6 135.8 L41.8 113.4Z",
      "f": 1
    },
    {
      "p": "M121 111 L151 84 L157.2 105.6 L123.6 135.8Z",
      "f": 0
    },
    {
      "p": "M78 64 L151 84 L121 111 L123.6 135.8 L121.7 135.28 L119.3 112.24 L47.55 92.64 L48 91Z",
      "f": 2
    },
    {
      "p": "M53 100 L113 116.4",
      "s": 2,
      "w": 1.8
    },
    {
      "p": "M80 73 L137 88.6",
      "s": 1,
      "w": 1.8
    },
    {
      "p": "M147 43 L150 54 L161 57 L150 60 L147 71 L144 60 L133 57 L144 54Z M48 52 L51 60 L59 63 L51 66 L48 74 L45 66 L37 63 L45 60Z",
      "f": 2
    }
  ]
},
{
  "id": "nothing",
  "name": "Nothing",
  "rarity": "Transcendent",
  "weight": 2,
  "colors": [
    "#756782",
    "#a496bf",
    "#c5b6d9"
  ],
  "description": "The absence of even absence itself.",
  "motif": [
    {
      "p": "M100 52 A48 48 0 1 1 99.99 52Z",
      "s": 0,
      "w": 1.2
    },
    {
      "p": "M100 48 A52 52 0 1 1 99.99 48Z",
      "s": 0,
      "w": 0.5
    }
  ]
},
{
  "id": "everything",
  "name": "Everything",
  "rarity": "Transcendent",
  "weight": 2,
  "colors": [
    "#e8c58b",
    "#a2cbd9",
    "#d7a5db"
  ],
  "description": "All that is, was, and could ever be.",
  "motif": [
    {
      "p": "M100 38 A31 31 0 1 1 99.99 38Z",
      "s": 0,
      "w": 2,
      "r": 0
    },
    {
      "p": "M100 38 A31 31 0 1 1 99.99 38Z",
      "s": 1,
      "w": 2,
      "r": 60
    },
    {
      "p": "M100 38 A31 31 0 1 1 99.99 38Z",
      "s": 2,
      "w": 2,
      "r": 120
    },
    {
      "p": "M100 38 A31 31 0 1 1 99.99 38Z",
      "s": 0,
      "w": 2,
      "r": 180
    },
    {
      "p": "M100 38 A31 31 0 1 1 99.99 38Z",
      "s": 1,
      "w": 2,
      "r": 240
    },
    {
      "p": "M100 38 A31 31 0 1 1 99.99 38Z",
      "s": 2,
      "w": 2,
      "r": 300
    },
    {
      "p": "M100 27 L106 38 L100 49 L94 38Z",
      "f": 0,
      "r": 0
    },
    {
      "p": "M100 27 L106 38 L100 49 L94 38Z",
      "f": 1,
      "r": 60
    },
    {
      "p": "M100 27 L106 38 L100 49 L94 38Z",
      "f": 2,
      "r": 120
    },
    {
      "p": "M100 27 L106 38 L100 49 L94 38Z",
      "f": 0,
      "r": 180
    },
    {
      "p": "M100 27 L106 38 L100 49 L94 38Z",
      "f": 1,
      "r": 240
    },
    {
      "p": "M100 27 L106 38 L100 49 L94 38Z",
      "f": 2,
      "r": 300
    },
    {
      "p": "M100 80 L107 93 L120 100 L107 107 L100 120 L93 107 L80 100 L93 93Z",
      "f": 0
    },
    {
      "p": "M100 89 L111 100 L100 111 L89 100Z",
      "f": 1
    }
  ]
},
{
  "id": "slime",
  "name": "Slime",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#589c62",
    "#a3db79",
    "#e4f6b9"
  ],
  "description": "A yielding little form that never quite keeps its shape.",
  "motif": [
    {
      "p": "M42 126 C37 113 53 103 58 91 C65 75 62 61 84 56 C106 49 119 65 124 82 C130 98 153 94 159 115 C169 143 138 150 102 148 C74 151 47 145 42 126Z",
      "f": 0
    },
    {
      "p": "M50 124 C47 113 63 103 66 90 C71 72 73 64 87 64 C105 59 115 73 117 86 C124 105 149 101 152 119 C156 137 131 141 101 140 C76 144 55 138 50 124Z",
      "f": 1
    },
    {
      "p": "M53 126 Q76 137 99 131 T150 122 Q147 140 101 140 Q65 145 53 126Z",
      "f": 0
    },
    {
      "p": "M73 86 Q75 69 91 70 M98 71 L104 74",
      "s": 2,
      "w": 4
    },
    {
      "p": "M79 103 A7 7 0 1 1 78.99 103Z M121 109 A5 5 0 1 1 120.99 109Z M99 87 A4 4 0 1 1 98.99 87Z",
      "s": 0,
      "w": 2
    },
    {
      "p": "M76 106 L79 105 M119 111 L121 110 M62 130 Q78 136 90 134",
      "s": 2,
      "w": 2
    }
  ]
},
{
  "id": "matter",
  "name": "Matter",
  "rarity": "Mythic",
  "weight": 8,
  "colors": [
    "#b67d5c",
    "#79a9c9",
    "#e9e2cc"
  ],
  "description": "The substance from which every tangible thing is woven.",
  "motif": [
    {
      "p": "M100 45 L148 73 V127 L100 155 L52 127 V73Z M100 45 V100 L148 127 M52 127 L100 100 L148 73 M100 100 V155 M52 73 L100 100",
      "s": 1,
      "w": 3
    },
    {
      "p": "M100 35 A10 10 0 1 1 99.99 35Z",
      "f": 0
    },
    {
      "p": "M96 40 A3 3 0 1 1 95.99 40Z",
      "f": 2
    },
    {
      "p": "M148 63 A10 10 0 1 1 147.99 63Z",
      "f": 0
    },
    {
      "p": "M144 68 A3 3 0 1 1 143.99 68Z",
      "f": 2
    },
    {
      "p": "M148 117 A10 10 0 1 1 147.99 117Z",
      "f": 0
    },
    {
      "p": "M144 122 A3 3 0 1 1 143.99 122Z",
      "f": 2
    },
    {
      "p": "M100 145 A10 10 0 1 1 99.99 145Z",
      "f": 0
    },
    {
      "p": "M96 150 A3 3 0 1 1 95.99 150Z",
      "f": 2
    },
    {
      "p": "M52 117 A10 10 0 1 1 51.99 117Z",
      "f": 0
    },
    {
      "p": "M48 122 A3 3 0 1 1 47.99 122Z",
      "f": 2
    },
    {
      "p": "M52 63 A10 10 0 1 1 51.99 63Z",
      "f": 0
    },
    {
      "p": "M48 68 A3 3 0 1 1 47.99 68Z",
      "f": 2
    },
    {
      "p": "M100 90 A10 10 0 1 1 99.99 90Z",
      "f": 2
    },
    {
      "p": "M96 95 A3 3 0 1 1 95.99 95Z",
      "f": 2
    }
  ]
},
{
  "id": "magma",
  "name": "Magma",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#653c42",
    "#e85c37",
    "#ffcb68"
  ],
  "description": "The hidden heat beneath the world's hardened skin.",
  "motif": [
  {
    "p": "M43 88 Q48 67 72 57 L101 43 Q126 48 145 67 L158 98 Q160 125 137 144 L109 157 L76 149 Q47 140 41 116Z",
    "f": 1,
    "s": 2,
    "w": 2
  },
  {
    "p": "M47 87 Q53 69 74 61 L94 50 L86 76 L94 89 L75 102 L45 98Z M106 51 Q127 56 141 73 L151 91 L128 85 L112 94 L101 79Z M46 112 L75 111 L88 101 L98 119 L91 146 L76 142 Q53 134 46 112Z M107 148 L108 121 L126 98 L151 103 Q151 124 135 137Z",
    "f": 0
  },
  {
    "p": "M99 49 L93 76 L103 92 L94 110 L103 126 L100 149 M45 105 L76 106 L103 92 L126 92 L154 98 M103 126 L126 92",
    "s": 2,
    "w": 3
  }
]
},
{
  "id": "pride",
  "name": "Pride",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#7950a0",
    "#d7a657",
    "#f8e4ba"
  ],
  "description": "A crown that sees no kingdom beyond its own reflection.",
  "motif": [
    {
      "p": "M45 57 L72 73 L100 40 L128 73 L155 57 L142 106 H58Z",
      "f": 1
    },
    {
      "p": "M58 73 L75 85 L100 57 L125 85 L142 73 L135 97 H65Z",
      "f": 0
    },
    {
      "p": "M100 65 L111 81 L100 97 L89 81Z",
      "f": 2
    },
    {
      "p": "M58 106 H142 M54 114 H146 M66 98 H134",
      "s": 2,
      "w": 2.5
    },
    {
      "p": "M62 126 H138 L127 145 L100 160 L73 145Z",
      "f": 0
    },
    {
      "p": "M68 130 L100 150 L132 130 M82 132 L100 140 L118 132",
      "s": 1,
      "w": 2
    },
    {
      "p": "M45 52 L49 57 L45 62 L41 57Z M155 52 L159 57 L155 62 L151 57Z M100 30 L105 36 L100 42 L95 36Z",
      "f": 2
    }
  ]
},
{
  "id": "greed",
  "name": "Greed",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#477c64",
    "#d3ad58",
    "#e7f3c7"
  ],
  "description": "An appetite for riches that no treasure can satisfy.",
  "motif": [
    {
      "p": "M100 34 L140 62 L100 108 L60 62Z",
      "f": 1
    },
    {
      "p": "M100 34 L113 62 L87 62Z M60 62 L87 62 L100 108Z",
      "f": 2
    },
    {
      "p": "M100 34 L87 62 L100 108 L113 62Z M60 62 H140",
      "s": 0,
      "w": 1.6
    },
    {
      "p": "M57 88 L68 99 L57 110 L46 99Z M143 88 L154 99 L143 110 L132 99Z",
      "f": 1
    },
    {
      "p": "M57 88 L57 99 L46 99Z M143 88 L143 99 L132 99Z",
      "f": 2
    },
    {
      "p": "M42 105 Q49 140 68 151 Q100 174 132 151 Q151 140 158 105 L139 120 L126 116 L114 132 L100 123 L86 132 L74 116 L61 120Z",
      "f": 0
    },
    {
      "p": "M42 105 L61 120 L74 116 L68 134Z M74 116 L86 132 L100 123 L87 143Z M100 123 L114 132 L126 116 L113 143Z M126 116 L139 120 L158 105 L132 134Z",
      "f": 2
    },
    {
      "p": "M59 139 Q100 174 141 139",
      "s": 1,
      "w": 3
    }
  ]
},
{
  "id": "lust",
  "name": "Lust",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#a93d65",
    "#e47991",
    "#f5c4b0"
  ],
  "description": "A desire whose blossoms conceal their thorns.",
  "motif": [
    {
      "p": "M61 151 Q129 116 128 65 M139 151 Q71 116 72 65",
      "s": 1,
      "w": 4
    },
    {
      "p": "M82 139 L72 127 L92 132Z M108 116 L125 107 L115 108Z M120 99 L136 88 L124 88Z M118 139 L128 127 L108 132Z M92 116 L75 107 L85 108Z M80 99 L64 88 L76 88Z",
      "f": 0
    },
    {
      "p": "M72 39 Q85 32 95 50 Q108 63 91 79 Q72 95 53 79 Q36 63 49 50 Q59 32 72 39Z",
      "f": 0
    },
    {
      "p": "M53 53 Q72 38 91 53 Q99 70 72 82 Q45 70 53 53Z",
      "f": 1
    },
    {
      "p": "M57 58 Q90 46 84 72 Q60 80 65 62 Q80 57 77 68",
      "s": 0,
      "w": 3
    },
    {
      "p": "M58 48 Q72 42 84 48",
      "s": 2,
      "w": 1.5
    },
    {
      "p": "M128 39 Q141 32 151 50 Q164 63 147 79 Q128 95 109 79 Q92 63 105 50 Q115 32 128 39Z",
      "f": 0
    },
    {
      "p": "M109 53 Q128 38 147 53 Q155 70 128 82 Q101 70 109 53Z",
      "f": 1
    },
    {
      "p": "M113 58 Q146 46 140 72 Q116 80 121 62 Q136 57 133 68",
      "s": 0,
      "w": 3
    },
    {
      "p": "M114 48 Q128 42 140 48",
      "s": 2,
      "w": 1.5
    }
  ]
},
{
  "id": "envy",
  "name": "Envy",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#376b59",
    "#83bc79",
    "#dce8a3"
  ],
  "description": "An eye that measures its own worth in another's fortune.",
  "motif": [
    {
      "p": "M140 65 A53 53 0 1 1 117 50",
      "s": 0,
      "w": 15
    },
    {
      "p": "M140 65 A53 53 0 1 1 117 50",
      "s": 1,
      "w": 7
    },
    {
      "p": "M114 45 Q133 40 150 51 L155 64 L143 77 L128 69 L122 59Z",
      "f": 1
    },
    {
      "p": "M114 45 L134 49 L128 58 L122 59Z",
      "f": 0
    },
    {
      "p": "M140 52 L145 56 L140 60 L135 56Z",
      "f": 2
    },
    {
      "p": "M151 64 L160 67 L165 64 M160 67 L163 72",
      "s": 2,
      "w": 1.5
    },
    {
      "p": "M100 47 V55",
      "s": 0,
      "w": 2,
      "r": 80
    },
    {
      "p": "M100 47 V55",
      "s": 0,
      "w": 2,
      "r": 107
    },
    {
      "p": "M100 47 V55",
      "s": 0,
      "w": 2,
      "r": 134
    },
    {
      "p": "M100 47 V55",
      "s": 0,
      "w": 2,
      "r": 161
    },
    {
      "p": "M100 47 V55",
      "s": 0,
      "w": 2,
      "r": 188
    },
    {
      "p": "M100 47 V55",
      "s": 0,
      "w": 2,
      "r": 215
    },
    {
      "p": "M100 47 V55",
      "s": 0,
      "w": 2,
      "r": 242
    },
    {
      "p": "M100 47 V55",
      "s": 0,
      "w": 2,
      "r": 269
    },
    {
      "p": "M100 47 V55",
      "s": 0,
      "w": 2,
      "r": 296
    },
    {
      "p": "M57 101 Q100 61 143 101 Q100 141 57 101Z",
      "f": 2
    },
    {
      "p": "M100 79 L118 101 L100 123 L82 101Z",
      "f": 0
    },
    {
      "p": "M100 79 L100 101 L82 101Z M100 101 L118 101 L100 123Z",
      "f": 1
    },
    {
      "p": "M100 88 L105 101 L100 114 L95 101Z",
      "f": 0
    },
    {
      "p": "M57 101 Q100 61 143 101",
      "s": 1,
      "w": 2
    }
  ]
},
{
  "id": "gluttony",
  "name": "Gluttony",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#743b52",
    "#bd8055",
    "#f3c68b"
  ],
  "description": "An overflowing vessel that still longs to be filled.",
  "motif": [
    {
      "p": "M51 65 H149 Q146 110 110 122 V140 L137 151 H63 L90 140 V122 Q54 110 51 65Z",
      "f": 1
    },
    {
      "p": "M60 75 H140 Q134 107 100 115 Q66 107 60 75Z",
      "f": 0
    },
    {
      "p": "M51 65 Q61 47 76 57 Q92 37 108 55 Q132 43 149 65 L139 88 L129 68 L117 96 L106 69 L91 81 L78 67 L65 91Z",
      "f": 0
    },
    {
      "p": "M51 65 H149 M63 151 H137 M100 122 V140 M65 101 Q100 126 135 101",
      "s": 2,
      "w": 2
    },
    {
      "p": "M64 62 Q78 49 91 62 T119 62 T140 62",
      "s": 2,
      "w": 2
    },
    {
      "p": "M100 88 L109 98 L100 108 L91 98Z",
      "f": 2
    }
  ]
},
{
  "id": "wrath",
  "name": "Wrath",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#9d3940",
    "#e66a48",
    "#ffd0a0"
  ],
  "description": "Fury that strikes before reason can speak.",
  "motif": [
    {
      "p": "M100 31 L111 49 L139 39 L138 63 L165 73 L149 96 L166 121 L139 126 L137 155 L111 144 L91 169 L78 146 L49 154 L53 127 L32 113 L48 91 L34 66 L63 62 L65 39 L86 49Z",
      "f": 0
    },
    {
      "p": "M56 96 L57 77 Q58 68 68 68 L76 68 Q76 55 88 55 Q96 55 100 61 Q107 50 117 56 Q124 59 125 68 Q139 63 143 76 V99 C141 121 124 131 101 131 C73 131 57 119 56 96Z",
      "f": 1
    },
    {
      "p": "M76 68 V80 M100 61 V86 M125 68 V89 M106 94 Q125 99 139 89",
      "s": 2,
      "w": 2.5
    },
    {
      "p": "M58 88 Q66 80 77 86 L99 98 Q107 104 100 110 Q96 114 87 109 L76 103",
      "s": 2,
      "w": 2
    }
  ]
},
{
  "id": "sloth",
  "name": "Sloth",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#77738f",
    "#a4b78d",
    "#d9d5e8"
  ],
  "description": "The quiet weight of a moment left unfinished.",
  "motif": [
    {"p":"M85 49 C88 39 99 36 107 40 C116 44 117 57 117 70 M96 66 Q105 65 107 40","s":1,"w":3.6},
    {"p":"M117 43 A58 58 0 1 0 141 145 C105 151 78 126 78 96 C78 72 93 52 117 43Z","f":0,"s":2,"w":2.5},
    {"p":"M65 91 Q57 115 77 134 Q91 147 111 147","s":2,"w":2},
    {"p":"M94 39 C88 40 85 44 85 49 C83 55 87 62 96 66 Q103 66 105 54","s":1,"w":3.6},
    {"p":"M117 70 C117.5 76.5 116.75 82.5 115.125 88.125","s":1,"w":2.8},
    {"p":"M115.125 88.125 C113.5 93.75 111 98.5 108 103","s":1,"w":1.9},
    {"p":"M117 69 Q125 63 132 72 Q126 81 117 69Z M115 86 Q106 79 101 87 Q106 96 115 86Z","f":1},
    {"p":"M142 48 L146 58 L156 62 L146 66 L142 76 L138 66 L128 62 L138 58Z","f":2}
  ]
},
{
  "id": "humility",
  "name": "Humility",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#9b927d",
    "#b6c9a4",
    "#fff0d5"
  ],
  "description": "A crown laid down so that something gentler may grow.",
  "motif": [
    {
      "p": "M53 111 L76 125 L100 106 L124 125 L147 111 L138 148 H62Z",
      "f": 0
    },
    {
      "p": "M62 148 H138 M67 141 H133 M76 132 L100 119 L124 132",
      "s": 2,
      "w": 2
    },
    {
      "p": "M100 112 Q96 85 100 64",
      "s": 1,
      "w": 4
    },
    {
      "p": "M98 96 Q72 78 65 94 Q80 110 98 96Z M101 85 Q128 69 135 85 Q120 101 101 85Z",
      "f": 1
    },
    {
      "p": "M100 36 A11 11 0 1 1 99.99 36Z",
      "f": 2
    },
    {
      "p": "M116.16796077701761 47.74671109562589 A11 11 0 1 1 116.1579607770176 47.74671109562589Z",
      "f": 2
    },
    {
      "p": "M109.99234928897205 66.7532889043741 A11 11 0 1 1 109.98234928897205 66.7532889043741Z",
      "f": 2
    },
    {
      "p": "M90.00765071102796 66.7532889043741 A11 11 0 1 1 89.99765071102796 66.7532889043741Z",
      "f": 2
    },
    {
      "p": "M83.83203922298239 47.7467110956259 A11 11 0 1 1 83.82203922298238 47.7467110956259Z",
      "f": 2
    },
    {
      "p": "M100 57 A7 7 0 1 1 99.99 57Z",
      "f": 0
    }
  ]
},
{
  "id": "charity",
  "name": "Charity",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#709e91",
    "#d5b780",
    "#fff1cc"
  ],
  "description": "The treasure that becomes greater when freely given.",
  "motif": [
    {
      "p": "M100 40 L127 68 L100 96 L73 68Z",
      "f": 1
    },
    {
      "p": "M100 40 L100 68 L73 68Z M100 68 L127 68 L100 96Z",
      "f": 2
    },
    {
      "p": "M100 40 V96 M73 68 H127",
      "s": 0,
      "w": 1.5
    },
    {
      "p": "M40 111 Q47 98 57 101 L77 113 L86 111 Q95 108 98 115 Q100 121 92 125 L79 130 L96 140 L88 153 L65 143 Q49 134 40 111Z M160 111 Q153 98 143 101 L123 113 L114 111 Q105 108 102 115 Q100 121 108 125 L121 130 L104 140 L112 153 L135 143 Q151 134 160 111Z",
      "f": 0
    },
    {
      "p": "M47 112 Q61 133 79 130 M153 112 Q139 133 121 130 M57 106 L77 118 M143 106 L123 118",
      "s": 2,
      "w": 2
    },
    {
      "p": "M100 27 V34 M56 55 L64 61 M144 55 L136 61",
      "s": 1,
      "w": 3
    }
  ]
},
{
  "id": "chastity",
  "name": "Chastity",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#8499ae",
    "#d0dfd7",
    "#fff5e5"
  ],
  "description": "A flower whose beauty asks for nothing in return.",
  "motif": [
    {
      "p": "M100 153 V83",
      "s": 0,
      "w": 4
    },
    {
      "p": "M100 137 Q72 109 57 120 Q70 144 100 137Z M100 123 Q126 99 143 111 Q130 134 100 123Z",
      "f": 1
    },
    {
      "p": "M63 122 L100 137 M137 113 L100 123",
      "s": 0,
      "w": 2
    },
    {
      "p": "M100 101 Q63 94 54 56 Q87 54 100 85 Q113 54 146 56 Q137 94 100 101Z",
      "f": 1
    },
    {
      "p": "M100 99 Q77 71 100 39 Q123 71 100 99Z",
      "f": 2
    },
    {
      "p": "M100 101 Q70 90 54 56 Q85 69 100 101Z M100 101 Q130 90 146 56 Q115 69 100 101Z",
      "f": 2
    },
    {
      "p": "M100 88 V67 M87 85 L76 72 M113 85 L124 72",
      "s": 0,
      "w": 2
    },
    {
      "p": "M57 44 Q100 18 143 44",
      "s": 1,
      "w": 2
    },
    {
      "p": "M100 26 L104 31 L100 36 L96 31Z",
      "f": 2
    }
  ]
},
{
  "id": "kindness",
  "name": "Kindness",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#80b6ac",
    "#e6a76f",
    "#fff0bb"
  ],
  "description": "A little warmth kept safe for another.",
  "motif": [
    {
      "p": "M65 68 Q100 32 135 68",
      "s": 1,
      "w": 1.5
    },
    {
      "p": "M100 43 Q121 65 119 85 Q118 105 100 109 Q80 107 81 87 Q82 75 100 43Z",
      "f": 1
    },
    {
      "p": "M100 69 Q113 85 108 96 Q103 105 95 99 Q87 92 100 69Z",
      "f": 2
    },
    {
      "p": "M43 80 Q49 76 54 84 L64 105 Q68 113 76 117 L76 109 Q77 102 84 104 L96 120 Q102 130 95 138 L86 151 Q64 145 52 129 Q43 116 40 96 Q38 85 43 80Z M157 80 Q151 76 146 84 L136 105 Q132 113 124 117 L124 109 Q123 102 116 104 L104 120 Q98 130 105 138 L114 151 Q136 145 148 129 Q157 116 160 96 Q162 85 157 80Z",
      "f": 0
    },
    {
      "p": "M54 91 L64 113 Q70 123 81 129 L76 117 M146 91 L136 113 Q130 123 119 129 L124 117",
      "s": 2,
      "w": 2
    },
    {
      "p": "M100 28 V34 M60 55 L66 62 M140 55 L134 62",
      "s": 1,
      "w": 2
    }
  ]
},
{
  "id": "temperance",
  "name": "Temperance",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#739eae",
    "#c3aa83",
    "#e8f1df"
  ],
  "description": "The art of finding enough between too little and too much.",
  "motif": [
    {
      "p": "M49 48 L88 58 L95 51 L99 57 L91 68 L84 91 Q78 109 59 104 Q39 99 43 81Z",
      "f": 1
    },
    {
      "p": "M48 65 Q27 56 31 78 Q34 89 44 87",
      "s": 1,
      "w": 5
    },
    {
      "p": "M49 74 Q65 82 88 76 L81 91 Q75 104 60 98 Q46 94 49 74Z",
      "f": 0
    },
    {
      "p": "M49 48 L88 58 L95 51 M54 57 L49 69",
      "s": 2,
      "w": 2.5
    },
    {
      "p": "M109 108 L147 108 L151 101 L157 105 L150 117 V141 Q150 156 129 156 Q108 156 108 141Z",
      "f": 1
    },
    {
      "p": "M150 119 Q170 115 165 136 Q162 144 150 143",
      "s": 1,
      "w": 5
    },
    {
      "p": "M113 132 Q130 126 145 132 V141 Q145 151 129 151 Q113 151 113 141Z",
      "f": 0
    },
    {
      "p": "M109 108 H147 M116 116 V127",
      "s": 2,
      "w": 2.5
    },
    {
      "p": "M98 58 C133 65 99 87 125 111",
      "s": 0,
      "w": 6
    },
    {
      "p": "M98 58 C133 65 99 87 125 111",
      "s": 2,
      "w": 2
    },
    {
      "p": "M102 92 Q108 100 102 104 Q96 100 102 92Z",
      "f": 2
    }
  ]
},
{
  "id": "patience",
  "name": "Patience",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#7c987e",
    "#c5a475",
    "#f5e4b7"
  ],
  "description": "The faith of a seed that waits for its season.",
  "motif": [
    {
      "p": "M100 145 Q89 119 100 83 M49 113 Q75 106 100 113 T151 113 M57 126 Q79 120 100 126 T143 126 M73 140 Q87 135 100 140 T127 140",
      "s": 0,
      "w": 2.5
    },
    {
      "p": "M100 149 Q83 142 89 153 Q100 166 111 153 Q117 142 100 149Z",
      "f": 1
    },
    {
      "p": "M100 91 Q62 91 49 65 Q79 63 100 91 Q121 63 151 65 Q138 91 100 91Z",
      "f": 0
    },
    {
      "p": "M100 88 Q72 76 68 47 Q91 51 100 79 Q109 51 132 47 Q128 76 100 88Z",
      "f": 1
    },
    {
      "p": "M100 86 Q81 61 100 34 Q119 61 100 86Z",
      "f": 2
    },
    {
      "p": "M100 45 V76 M76 57 L91 78 M124 57 L109 78",
      "s": 2,
      "w": 2
    },
    {
      "p": "M48 94 L52 98 L48 102 L44 98Z M152 94 L156 98 L152 102 L148 98Z",
      "f": 2
    }
  ]
},
{
  "id": "diligence",
  "name": "Diligence",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#a66f39",
    "#e7bd64",
    "#fff0bd"
  ],
  "description": "Small efforts, repeated, become something remarkable.",
  "motif": [
    {
      "p": "M100 35 L117 45 V65 L100 75 L83 65 V45Z",
      "s": 0,
      "w": 2
    },
    {
      "p": "M61 58 L78 68 V88 L61 98 L44 88 V68Z",
      "s": 0,
      "w": 2
    },
    {
      "p": "M139 58 L156 68 V88 L139 98 L122 88 V68Z",
      "s": 0,
      "w": 2
    },
    {
      "p": "M61 102 L78 112 V132 L61 142 L44 132 V112Z",
      "s": 0,
      "w": 2
    },
    {
      "p": "M139 102 L156 112 V132 L139 142 L122 132 V112Z",
      "s": 0,
      "w": 2
    },
    {
      "p": "M100 125 L117 135 V155 L100 165 L83 155 V135Z",
      "s": 0,
      "w": 2
    },
    {
      "p": "M95 92 Q60 62 65 94 Q70 113 95 105Z M105 92 Q140 62 135 94 Q130 113 105 105Z",
      "f": 2
    },
    {
      "p": "M100 76 Q119 76 119 104 Q119 126 100 136 Q81 126 81 104 Q81 76 100 76Z",
      "f": 1
    },
    {
      "p": "M82 94 H118 V103 H82Z M84 114 H116 L111 122 H89Z",
      "f": 0
    },
    {
      "p": "M94 78 L87 66 M106 78 L113 66",
      "s": 2,
      "w": 2
    }
  ]
},
{
  "id": "wisdom",
  "name": "Wisdom",
  "rarity": "Epic",
  "weight": 12,
  "colors": [
    "#8c78b4",
    "#e1d5b7",
    "#d9b36d"
  ],
  "description": "Knowledge gathered, understanding earned.",
  "motif": [
    {
      "p": "M100 77 Q65 54 36 68 V140 Q69 130 100 151 Q131 130 164 140 V68 Q135 54 100 77Z",
      "f": 0
    },
    {
      "p": "M100 84 Q70 65 44 75 V130 Q70 122 100 140 Q130 122 156 130 V75 Q130 65 100 84Z",
      "f": 1
    },
    {
      "p": "M100 84 V140",
      "s": 0,
      "w": 2
    },
    {
      "p": "M67 101 Q100 68 133 101 Q100 134 67 101Z",
      "f": 0
    },
    {
      "p": "M100 89 A12 12 0 1 1 99.99 89Z",
      "f": 2
    },
    {
      "p": "M100 96 A5 5 0 1 1 99.99 96Z",
      "f": 0
    },
    {
      "p": "M100 28 L104 39 L115 43 L104 47 L100 58 L96 47 L85 43 L96 39Z",
      "f": 2
    },
    {
      "p": "M49 119 L64 117 M136 117 L151 119",
      "s": 0,
      "w": 2
    }
  ]
},
{
  "id": "infinity",
  "name": "Infinity",
  "rarity": "Mythic",
  "weight": 8,
  "colors": [
    "#6878c5",
    "#8ed8dc",
    "#c5b4f2"
  ],
  "description": "Neither beginning nor end, only the eternal between.",
  "motif": [
    {
      "p": "M29 100 C29 48 70 48 100 100 S171 152 171 100",
      "s": 0,
      "w": 19
    },
    {
      "p": "M29 100 C29 48 70 48 100 100 S171 152 171 100",
      "s": 2,
      "w": 10
    },
    {
      "p": "M29 100 C29 152 70 152 100 100 S171 48 171 100",
      "s": 0,
      "w": 19
    },
    {
      "p": "M29 100 C29 152 70 152 100 100 S171 48 171 100",
      "s": 1,
      "w": 10
    },
    {
      "p": "M100 34 L103 42 L111 45 L103 48 L100 56 L97 48 L89 45 L97 42Z M100 144 L103 152 L111 155 L103 158 L100 166 L97 158 L89 155 L97 152Z",
      "f": 2
    }
  ]
},
{
  "id": "freedom",
  "name": "Freedom",
  "rarity": "Rare",
  "weight": 20,
  "colors": [
    "#729eb4",
    "#9dd5dc",
    "#e5ece4"
  ],
  "description": "The sky belongs to those who leave the cage.",
  "motif": [
    {
      "p": "M48 151 V104 Q48 80 74 76 M100 94 V151 H48 M64 98 V151 M81 110 V151",
      "s": 0,
      "w": 4
    },
    {
      "p": "M100 94 L126 103 V144 L100 151 M113 100 V147",
      "s": 1,
      "w": 3
    },
    {
      "p": "M42 154 H104",
      "s": 0,
      "w": 5
    },
    {
      "p": "M94 83 Q65 68 54 37 Q83 43 107 65 Q135 31 158 33 Q149 65 130 79 Q142 78 150 87 L160 91 L147 96 Q134 112 111 108 L84 119 L91 106 L76 110 L82 99Z",
      "f": 2
    },
    {
      "p": "M107 65 Q135 31 158 33 Q142 63 119 81Z M54 37 Q78 55 94 83 Q69 70 54 37Z",
      "f": 1
    },
    {
      "p": "M141 87 A2.5 2.5 0 1 1 140.99 87Z",
      "f": 0
    }
  ]
},
{
  "id": "decay",
  "name": "Decay",
  "rarity": "Common",
  "weight": 100,
  "colors": [
    "#898f61",
    "#b59d6e",
    "#ded0a5"
  ],
  "description": "Even beauty must surrender to the passing years.",
  "motif": [
    {
      "p": "M97 157 Q78 118 101 82",
      "s": 0,
      "w": 6
    },
    {
      "p": "M88 132 Q51 132 49 103 Q79 106 88 132Z",
      "f": 0
    },
    {
      "p": "M99 76 C83 35 52 37 57 63 C31 57 29 89 56 92 C44 118 76 125 99 91Z",
      "f": 1
    },
    {
      "p": "M94 77 Q71 47 64 65 Q59 76 84 84 M86 86 Q55 80 55 94 Q65 108 91 94",
      "s": 2,
      "w": 3
    },
    {
      "p": "M99 65 A14 14 0 0 0 99 93Z",
      "f": 2
    },
    {
      "p": "M104 61 L119 48 L129 63 L116 78 L104 74Z M105 84 L126 83 L119 103 L105 96Z",
      "f": 1
    },
    {
      "p": "M135 47 L147 51 L140 62Z M139 83 L149 88 L141 97Z M129 116 L137 120 L131 127Z M157 72 L162 75 L158 80Z M151 108 L156 111 L152 116Z",
      "f": 0
    }
  ]
},
{
  "id": "harmony",
  "name": "Harmony",
  "rarity": "Epic",
  "weight": 12,
  "colors": [
    "#83b8b1",
    "#d6a6c5",
    "#d8d3a1"
  ],
  "description": "Different voices, one beautiful whole.",
  "motif": [
    {
      "p": "M100 37 C143 37 160 79 135 108 Q122 123 104 127 L100 112 Q120 106 125 88 C136 65 117 50 100 54 Q78 57 76 78 L60 73 Q66 40 100 37Z",
      "f": 0,
      "r": 0
    },
    {
      "p": "M100 37 C143 37 160 79 135 108 Q122 123 104 127 L100 112 Q120 106 125 88 C136 65 117 50 100 54 Q78 57 76 78 L60 73 Q66 40 100 37Z",
      "f": 1,
      "r": 120
    },
    {
      "p": "M100 37 C143 37 160 79 135 108 Q122 123 104 127 L100 112 Q120 106 125 88 C136 65 117 50 100 54 Q78 57 76 78 L60 73 Q66 40 100 37Z",
      "f": 2,
      "r": 240
    },
    {
      "p": "M102 44 Q132 44 140 70",
      "s": 2,
      "w": 2,
      "r": 0
    },
    {
      "p": "M102 44 Q132 44 140 70",
      "s": 0,
      "w": 2,
      "r": 120
    },
    {
      "p": "M102 44 Q132 44 140 70",
      "s": 1,
      "w": 2,
      "r": 240
    }
  ]
},
{
  "id": "sacrifice",
  "name": "Sacrifice",
  "rarity": "Epic",
  "weight": 12,
  "colors": [
    "#c49a50",
    "#b1c59c",
    "#f0d6ad"
  ],
  "description": "What is willingly lost may become something greater.",
  "motif": [
    {
      "p": "M99 142 Q87 93 104 53",
      "s": 1,
      "w": 5
    },
    {
      "p": "M96 99 Q64 99 64 72 Q91 72 96 99Z M100 79 Q129 80 135 56 Q110 54 100 79Z",
      "f": 1
    },
    {
      "p": "M104 55 C82 53 76 36 86 31 Q97 27 103 43 Q94 21 106 20 Q119 21 112 43 Q126 27 136 36 Q140 51 104 55Z",
      "f": 2
    },
    {
      "p": "M38 99 L64 120 L76 88 L93 126 L81 144 L91 162 H53Z M107 126 L126 88 L138 120 L162 99 L147 162 H106 L117 144Z",
      "f": 0
    },
    {
      "p": "M53 150 H82 M115 150 H147",
      "s": 2,
      "w": 4
    },
    {
      "p": "M38 99 L64 120 L76 88 M126 88 L138 120 L162 99",
      "s": 2,
      "w": 2
    }
  ]
},
{
  "id": "famine",
  "name": "Famine",
  "colors": [
    "#80775d",
    "#c7b77d",
    "#ded2ad"
  ],
  "description": "When even the earth has nothing left to give.",
  "motif": [
    {
      "p": "M100 139 Q94 91 100 40",
      "s": 1,
      "w": 4
    },
    {
      "p": "M100 52 Q75 49 73 32 Q94 34 100 52Z M100 74 Q68 70 70 51 Q93 53 100 74Z M100 98 Q70 94 72 76 Q94 79 100 98Z M100 62 Q126 55 127 39 Q106 43 100 62Z M100 86 Q130 79 130 61 Q106 65 100 86Z",
      "f": 1
    },
    {
      "p": "M47 130 Q100 145 153 130 L143 148 Q100 171 57 148Z",
      "f": 0
    },
    {
      "p": "M47 130 Q100 118 153 130 Q100 143 47 130Z",
      "s": 2,
      "w": 3
    },
    {
      "p": "M78 151 L86 141 L91 154",
      "s": 2,
      "w": 2
    }
  ],
  "rarity": "Rare",
  "weight": 20
},
{
  "id": "pestilence",
  "name": "Pestilence",
  "colors": [
    "#45674d",
    "#799b68",
    "#b8c995"
  ],
  "description": "An unseen traveler that leaves no kingdom untouched.",
  "motif": [
    {
      "p": "M100 58 V35 M92 35 Q100 29 108 35",
      "s": 1,
      "w": 6,
      "r": 0
    },
    {
      "p": "M100 58 V35 M92 35 Q100 29 108 35",
      "s": 1,
      "w": 6,
      "r": 45
    },
    {
      "p": "M100 58 V35 M92 35 Q100 29 108 35",
      "s": 1,
      "w": 6,
      "r": 90
    },
    {
      "p": "M100 58 V35 M92 35 Q100 29 108 35",
      "s": 1,
      "w": 6,
      "r": 135
    },
    {
      "p": "M100 58 V35 M92 35 Q100 29 108 35",
      "s": 1,
      "w": 6,
      "r": 180
    },
    {
      "p": "M100 58 V35 M92 35 Q100 29 108 35",
      "s": 1,
      "w": 6,
      "r": 225
    },
    {
      "p": "M100 58 V35 M92 35 Q100 29 108 35",
      "s": 1,
      "w": 6,
      "r": 270
    },
    {
      "p": "M100 58 V35 M92 35 Q100 29 108 35",
      "s": 1,
      "w": 6,
      "r": 315
    },
    {
      "p": "M100 57 A43 43 0 1 1 99.99 57Z",
      "f": 0,
      "s": 1,
      "w": 3
    },
    {
      "p": "M85 72 A11 11 0 1 1 84.99 72Z M115 91 A14 14 0 1 1 114.99 91Z M83 112 A7 7 0 1 1 82.99 112Z",
      "f": 1
    },
    {
      "p": "M82 75 A4 4 0 1 1 81.99 75Z M119 70 A5 5 0 1 1 118.99 70Z M110 125 A4 4 0 1 1 109.99 125Z",
      "f": 2
    }
  ],
  "rarity": "Rare",
  "weight": 20
},
{
  "id": "war",
  "name": "War",
  "colors": [
    "#873d45",
    "#c28566",
    "#e8dfcc"
  ],
  "description": "When reason falls silent, iron speaks.",
  "motif": [
    {
      "p": "M100 43 L149 69 L141 127 L100 160 L59 127 L51 69Z",
      "f": 0
    },
    {
      "p": "M100 52 L139 74 L132 121 L100 148 L68 121 L61 74Z",
      "s": 1,
      "w": 2
    },
    {
      "p": "M100 31 L111 55 L106 129 H94 L89 55Z",
      "f": 2,
      "r": -40
    },
    {
      "p": "M100 36 V125",
      "s": 1,
      "w": 2,
      "r": -40
    },
    {
      "p": "M80 130 H120 M100 135 V158",
      "s": 1,
      "w": 7,
      "r": -40
    },
    {
      "p": "M94 159 H106",
      "s": 2,
      "w": 4,
      "r": -40
    },
    {
      "p": "M100 31 L111 55 L106 129 H94 L89 55Z",
      "f": 2,
      "r": 40
    },
    {
      "p": "M100 36 V125",
      "s": 1,
      "w": 2,
      "r": 40
    },
    {
      "p": "M80 130 H120 M100 135 V158",
      "s": 1,
      "w": 7,
      "r": 40
    },
    {
      "p": "M94 159 H106",
      "s": 2,
      "w": 4,
      "r": 40
    }
  ],
  "rarity": "Rare",
  "weight": 20
},
{
  "id": "conquest",
  "name": "Conquest",
  "colors": [
    "#a59167",
    "#d2bb80",
    "#e5dfcb"
  ],
  "description": "Every horizon becomes another territory to claim.",
  "motif": [
    {
      "p": "M82 34 Q152 100 82 166",
      "s": 1,
      "w": 7
    },
    {
      "p": "M82 34 L42 100 L82 166",
      "s": 2,
      "w": 2
    },
    {
      "p": "M42 100 H157",
      "s": 2,
      "w": 4
    },
    {
      "p": "M163 100 L140 86 L145 100 L140 114Z",
      "f": 2
    },
    {
      "p": "M43 100 L32 89 H48 L61 100 L48 111 H32Z",
      "f": 0
    },
    {
      "p": "M121 57 L115 39 L129 47 L137 31 L145 47 L159 39 L153 57Z",
      "f": 1
    },
    {
      "p": "M121 62 H153",
      "s": 2,
      "w": 3
    }
  ],
  "rarity": "Rare",
  "weight": 20
},
{
  "id": "pollution",
  "name": "Pollution",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#657b58",
    "#a9b77a",
    "#b0a49a"
  ],
  "description": "The price of progress written upon the sky.",
  "motif": [
    {
      "p": "M40 151 V109 L77 90 V109 L111 90 V151Z M119 151 L124 65 H141 L148 151Z",
      "f": 0
    },
    {
      "p": "M124 65 H141 M40 151 H155",
      "s": 2,
      "w": 4
    },
    {
      "p": "M130 56 C108 56 110 36 91 42 C74 46 67 27 83 23 C99 18 111 29 121 28 C145 22 157 45 130 56Z",
      "f": 1
    },
    {
      "p": "M53 121 H64 V134 H53Z M81 121 H92 V134 H81Z",
      "f": 2
    }
  ]
},
{
  "id": "corruption",
  "name": "Corruption",
  "rarity": "Rare",
  "weight": 20,
  "colors": [
    "#574064",
    "#86b9b5",
    "#d7e8d6"
  ],
  "description": "What was once pure becomes a vessel for something darker.",
  "motif": [
    {
      "p": "M100 33 L145 72 L130 133 L100 163 L55 105 L65 62Z",
      "f": 1
    },
    {
      "p": "M100 33 L100 91 L65 62Z M100 91 L145 72 L130 133Z",
      "f": 2
    },
    {
      "p": "M100 163 L55 105 L65 62 L81 85 L75 106 L104 117 L92 137 L119 145Z",
      "f": 0
    },
    {
      "p": "M72 112 Q42 90 48 64 M92 137 Q130 111 117 88 Q110 76 126 62 M103 151 Q146 146 151 119",
      "s": 0,
      "w": 6
    },
    {
      "p": "M100 33 L100 91 L145 72",
      "s": 0,
      "w": 2
    }
  ]
},
{
  "id": "oppression",
  "name": "Oppression",
  "rarity": "Rare",
  "weight": 20,
  "colors": [
    "#716780",
    "#b6b0c7",
    "#d6b58c"
  ],
  "description": "The weight imposed upon wings that were born to rise.",
  "motif": [
    {
      "p": "M69 111 L55 130 L88 122 Q114 141 129 112 Q134 100 126 92 L140 88 L126 81 Q110 65 99 89 Q81 91 69 111Z",
      "f": 2
    },
    {
      "p": "M77 110 Q99 87 116 106 Q101 123 77 110Z",
      "f": 1
    },
    {
      "p": "M119 83 A2.5 2.5 0 1 1 118.99 83Z",
      "f": 0
    },
    {
      "p": "M102 128 V137 M112 127 V137 M65 138 H135",
      "s": 2,
      "w": 3
    },
    {
      "p": "M47 151 V83 A53 53 0 0 1 153 83 V151Z",
      "s": 0,
      "w": 7
    },
    {
      "p": "M73 38 V151 M100 30 V151 M127 38 V151",
      "s": 0,
      "w": 5
    },
    {
      "p": "M43 153 H157 M100 21 V30",
      "s": 1,
      "w": 5
    }
  ]
},
{
  "id": "extinction",
  "name": "Extinction",
  "rarity": "Epic",
  "weight": 12,
  "colors": [
    "#877b72",
    "#c5b49a",
    "#e6d9bc"
  ],
  "description": "The last echo of a voice the world will never hear again.",
  "motif": [
    {
      "p": "M105 57 C68 38 38 69 45 107 C51 146 94 160 121 133 C146 107 125 74 100 79 C77 83 73 112 92 120 C109 127 120 108 106 100",
      "s": 1,
      "w": 13
    },
    {
      "p": "M105 57 C68 38 38 69 45 107 C51 146 94 160 121 133",
      "s": 2,
      "w": 3
    },
    {
      "p": "M58 65 L68 78 M45 93 L62 95 M52 122 L67 114 M77 146 L81 129 M105 147 L100 132",
      "s": 0,
      "w": 3
    },
    {
      "p": "M119 54 L133 47 L143 60 L129 70Z M138 77 L150 71 L157 84 L145 91Z M136 109 L145 104 L151 114 L141 121Z M149 42 L156 39 L161 47 L154 51Z M163 65 L168 69 L164 75Z",
      "f": 1
    }
  ]
},
{
  "id": "civilization",
  "name": "Civilization",
  "rarity": "Epic",
  "weight": 12,
  "colors": [
    "#65858d",
    "#b8c9c4",
    "#e5ba77"
  ],
  "description": "Countless hands raising a world no single hand could build.",
  "motif": [
    {
      "p": "M100 34 A35 35 0 0 1 135 69 H65 A35 35 0 0 1 100 34Z",
      "f": 2
    },
    {
      "p": "M39 146 V94 H61 V146 M65 146 V74 H90 V146 M94 146 V52 H110 V146 M114 146 V88 H139 V146 M143 146 V108 H161 V146Z",
      "f": 0
    },
    {
      "p": "M100 44 V52 M39 151 H161",
      "s": 1,
      "w": 4
    },
    {
      "p": "M72 85 H82 M72 99 H82 M72 113 H82 M100 65 V130 M121 100 H132 M121 114 H132 M45 105 H55 M149 119 H155",
      "s": 1,
      "w": 3
    },
    {
      "p": "M39 158 H161",
      "s": 2,
      "w": 2
    }
  ]
},
{
  "id": "technology",
  "name": "Technology",
  "rarity": "Uncommon",
  "weight": 50,
  "colors": [
    "#397c88",
    "#7ac5c5",
    "#d2efda"
  ],
  "description": "Thought given form through the precision of invention.",
  "motif": [
    {
      "p": "M64 64 H136 V136 H64Z",
      "f": 0,
      "s": 1,
      "w": 3
    },
    {
      "p": "M78 78 H122 V122 H78Z",
      "s": 2,
      "w": 3
    },
    {
      "p": "M88 88 H112 V112 H88Z",
      "f": 1
    },
    {
      "p": "M76 64 V49 L62 35 M100 64 V30 M124 64 V49 L138 35",
      "s": 1,
      "w": 3,
      "r": 0
    },
    {
      "p": "M76 64 V49 L62 35 M100 64 V30 M124 64 V49 L138 35",
      "s": 1,
      "w": 3,
      "r": 90
    },
    {
      "p": "M76 64 V49 L62 35 M100 64 V30 M124 64 V49 L138 35",
      "s": 1,
      "w": 3,
      "r": 180
    },
    {
      "p": "M76 64 V49 L62 35 M100 64 V30 M124 64 V49 L138 35",
      "s": 1,
      "w": 3,
      "r": 270
    },
    {
      "p": "M62 31 A4 4 0 1 1 61.99 31Z M100 26 A4 4 0 1 1 99.99 26Z M138 31 A4 4 0 1 1 137.99 31Z",
      "f": 2,
      "r": 0
    },
    {
      "p": "M62 31 A4 4 0 1 1 61.99 31Z M100 26 A4 4 0 1 1 99.99 26Z M138 31 A4 4 0 1 1 137.99 31Z",
      "f": 2,
      "r": 90
    },
    {
      "p": "M62 31 A4 4 0 1 1 61.99 31Z M100 26 A4 4 0 1 1 99.99 26Z M138 31 A4 4 0 1 1 137.99 31Z",
      "f": 2,
      "r": 180
    },
    {
      "p": "M62 31 A4 4 0 1 1 61.99 31Z M100 26 A4 4 0 1 1 99.99 26Z M138 31 A4 4 0 1 1 137.99 31Z",
      "f": 2,
      "r": 270
    }
  ]
},
{
  "id": "radiation",
  "name": "Radiation",
  "rarity": "Rare",
  "weight": 20,
  "colors": [
    "#718b39",
    "#d2d66a",
    "#f0edb0"
  ],
  "description": "An invisible fire whose touch outlasts its light.",
  "motif": [
    {
      "p": "M89 77 L65 35 A73 73 0 0 1 135 35 L111 77 A25 25 0 0 0 89 77Z",
      "f": 1,
      "r": 0
    },
    {
      "p": "M89 77 L65 35 A73 73 0 0 1 135 35 L111 77 A25 25 0 0 0 89 77Z",
      "f": 1,
      "r": 120
    },
    {
      "p": "M89 77 L65 35 A73 73 0 0 1 135 35 L111 77 A25 25 0 0 0 89 77Z",
      "f": 1,
      "r": 240
    },
    {
      "p": "M74 40 Q100 28 126 40",
      "s": 2,
      "w": 3,
      "r": 0
    },
    {
      "p": "M74 40 Q100 28 126 40",
      "s": 2,
      "w": 3,
      "r": 120
    },
    {
      "p": "M74 40 Q100 28 126 40",
      "s": 2,
      "w": 3,
      "r": 240
    },
    {
      "p": "M100 85 A15 15 0 1 1 99.99 85Z",
      "f": 0,
      "s": 2,
      "w": 3
    },
    {
      "p": "M100 94 A6 6 0 1 1 99.99 94Z",
      "f": 2
    }
  ]
},
{
  "id": "entropy",
  "name": "Entropy",
  "rarity": "Mythic",
  "weight": 8,
  "colors": [
    "#64749e",
    "#a5a9d0",
    "#e4c6d9"
  ],
  "description": "All patterns surrender, and all things drift toward silence.",
  "motif": [
    {
      "p": "M55 70 L100 47 L145 70 L100 93Z M55 70 V121 L100 149 V93 M100 149 L124 134 M145 70 V91",
      "s": 1,
      "w": 4
    },
    {
      "p": "M70 79 L100 63 L130 79 M70 89 V113 L86 123 M100 93 L127 79",
      "s": 0,
      "w": 3
    },
    {
      "p": "M100 47 L100 63 M55 121 L70 113",
      "s": 2,
      "w": 3
    },
    {
      "p": "M137 96 L149 89 L158 103 L145 112Z M125 125 L138 117 L148 132 L134 140Z M156 73 L165 69 L171 78 L162 84Z M154 142 L162 137 L168 146 L160 152Z M171 113 L176 117 L171 122Z",
      "f": 2
    }
  ]
},
// The 150th emblem is reserved for a separate collaborative decision.
  {
    id: "language", name: "Language", rarity: "Uncommon", weight: 50,
    colors: ["#528c91", "#add3cc", "#f6e6ba"],
    description: "Through sounds and symbols, one mind reaches across the silence to another.",
    motif: [
      {p:"M92 78 H139 Q154 78 154 93 V121 Q154 135 139 135 H125 L134 153 L106 135 H92 Q77 135 77 120 V93 Q77 78 92 78Z",f:0,s:1,w:3},
      {p:"M104 104 H137 M111 115 H137",s:2,w:3},
      {p:"M57 47 H113 Q130 47 130 64 V89 Q130 106 113 106 H78 L55 124 L61 106 H57 Q42 106 42 89 V64 Q42 47 57 47Z",f:1,s:2,w:3},
      {p:"M59 89 L69 63 L79 89 M63 80 H75 M88 66 H110 M99 61 V91 M91 73 Q94 84 110 91 M107 73 Q103 84 88 91",s:0,w:3.5}
    ]
  },
  {
    id: "stardust", name: "Stardust", rarity: "Rare", weight: 20,
    colors: ["#c38a62", "#edbd8b", "#fff1c9"],
    description: "The scattered remnants of ancient stars, woven into all that lives.",
    motif: [
      {p:"M42 137 Q76 145 108 115 Q141 85 156 55 Q146 99 112 129 Q73 159 42 137Z",f:0},
      {p:"M42 137 Q81 139 113 110 Q139 87 156 55",s:1,w:2.5},
      {p:"M98 50 L103 70 L123 75 L103 80 L98 100 L93 80 L73 75 L93 70Z",f:2},
      {p:"M145 83 L149 94 L160 98 L149 102 L145 113 L141 102 L130 98 L141 94Z M64 112 L68 123 L79 127 L68 131 L64 142 L60 131 L49 127 L60 123Z",f:2},
      {p:"M57 77 L60 84 L67 87 L60 90 L57 97 L54 90 L47 87 L54 84Z M119 132 L123 140 L131 144 L123 148 L119 156 L115 148 L107 144 L115 140Z",f:1},
      {p:"M128 48 A3 3 0 1 1 127.99 48Z M42 109 A3 3 0 1 1 41.99 109Z M81 107 A3 3 0 1 1 80.99 107Z M120 91 A2.5 2.5 0 1 1 119.99 91Z M90 144 A3 3 0 1 1 89.99 144Z M150 124 A2.5 2.5 0 1 1 149.99 124Z M71 57 A2.5 2.5 0 1 1 70.99 57Z",f:1},
      {p:"M84 91 L88 95 L84 99 L80 95Z M134 68 L137 71 L134 74 L131 71Z M71 151 L74 154 L71 157 L68 154Z M104 119 L107 122 L104 125 L101 122Z",f:2}
    ]
  },
  {
    id: "faith", name: "Faith", rarity: "Epic", weight: 12,
    colors: ["#9b82ad", "#e1b989", "#fff1c8"],
    description: "To reach toward a light unseen, and trust that the darkness is not all there is.",
    motif: [
      {p:"M100 35 L106 57 L128 63 L106 69 L100 91 L94 69 L72 63 L94 57Z",f:2},
      {p:"M100 27 V19 M70 39 L64 33 M130 39 L136 33 M63 63 H54 M137 63 H146",s:1,w:3},
      {p:"M74 151 L59 135 Q47 123 49 110 L56 84 Q58 78 64 80 Q70 82 68 89 L64 110 L77 120 L73 104 Q72 98 78 97 Q83 97 86 105 L94 124 Q99 138 89 151Z",f:0,s:1,w:3},
      {p:"M126 151 L141 135 Q153 123 151 110 L144 84 Q142 78 136 80 Q130 82 132 89 L136 110 L123 120 L127 104 Q128 98 122 97 Q117 97 114 105 L106 124 Q101 138 111 151Z",f:0,s:1,w:3},
      {p:"M64 110 Q62 122 80 134 M136 110 Q138 122 120 134 M74 151 L89 151 M111 151 H126",s:2,w:3}
    ]
  },
  {
    id: "energy", name: "Energy", rarity: "Mythic", weight: 8,
    colors: ["#418eaa", "#83e0dc", "#fff4bd"],
    description: "The unseen capacity for change, pulsing through everything that moves and lives.",
    motif: [
      {p:"M50 61 Q80 35 112 46 Q147 57 153 93 M150 139 Q120 165 88 154 Q53 143 47 107",s:0,w:5},
      {p:"M64 73 Q85 53 109 60 Q135 68 141 91 M136 127 Q115 147 91 140 Q65 132 59 109",s:1,w:5},
      {p:"M39 100 H65 L80 76 L93 121 L108 83 L121 100 H161",s:2,w:4},
      {p:"M100 78 L107 93 L122 100 L107 107 L100 122 L93 107 L78 100 L93 93Z",f:0,s:1,w:3},
      {p:"M100 90 L103 97 L110 100 L103 103 L100 110 L97 103 L90 100 L97 97Z",f:2},
      {p:"M46 54 L42 44 M153 146 L158 156 M152 54 L158 45 M48 146 L42 155",s:1,w:3}
    ]
  },
  {
    id: "schadenfreude", name: "Schadenfreude", rarity: "Rare", weight: 20,
    colors: ["#825776", "#c1849b", "#f5d8ac"],
    description: "A smile born not of one's own good fortune, but of another's misfortune.",
    motif: [
  {"p":"M87.6 92.93 Q115.6 104.93 143.6 92.93 L142.6 121.93 Q140.6 146.93 115.6 159.93 Q90.6 146.93 88.6 121.93 Z","f":0,"s":1,"w":3,"r":-8},
  {"p":"M98.6 117.93 L108.6 122.93 M122.6 122.93 L132.6 117.93 M103.6 141.93 Q115.6 129.93 127.6 141.93","s":2,"w":3.5,"r":-8},
  {"p":"M130.6 125.93 Q124.6 133.93 126.6 136.93 A4 4 0 0 0 134.6 136.93 Q136.6 133.93 130.6 125.93 Z","f":2,"r":-8},
  {"p":"M47.64 61.31 Q75.64 73.31 103.64 61.31 L102.64 90.31 Q100.64 115.31 75.64 128.31 Q50.64 115.31 48.64 90.31 Z","f":1,"s":2,"w":3,"r":25},
  {"p":"M58.64 85.31 Q63.64 77.31 69.64 85.31 M81.64 85.31 Q87.64 77.31 92.64 85.31","s":0,"w":3.5,"r":25},
  {"p":"M59.64 95.31 Q75.64 105.31 91.64 95.31 Q87.64 113.31 75.64 115.31 Q63.64 113.31 59.64 95.31 Z","f":0,"r":25}
]
  },
  {
    id: "pareidolia", name: "Pareidolia", rarity: "Rare", weight: 20,
    colors: ["#797f85", "#afb6a5", "#e7d5b4"],
    description: "The familiar found in the accidental, as the mind gives meaning to things that have none.",
    motif: [
      {p:"M49 66 L59 50 L79 45 L91 59 L84 77 L62 82 L47 77Z",f:0,s:1,w:2},
      {p:"M112 54 L135 48 L152 62 L148 80 L126 83 L108 70Z",f:0,s:1,w:2},
      {p:"M57 62 L77 54 L84 61 L65 69Z M120 61 L135 55 L144 64 L126 71Z",f:2},
      {p:"M95 79 L107 91 L113 111 L91 116 L83 105Z",f:1},
      {p:"M95 79 L91 103 L83 105Z",f:2},
      {p:"M48 121 L68 126 L83 138 L77 147 L61 144 L46 135Z M87 141 L103 137 L120 140 L124 150 L105 155 L88 151Z M129 137 L143 125 L156 117 L160 132 L145 146 L130 148Z",f:0,s:1,w:2},
      {p:"M50 93 L58 89 L67 94 L63 102 L53 103Z M138 94 L149 89 L158 97 L150 105 L139 103Z M73 111 L79 114 L76 120 L69 117Z",f:1}
    ]
  },
  {
    id: "liminality", name: "Liminality", rarity: "Epic", weight: 12,
    colors: ["#818ab3", "#d9b7c7", "#f7e2c3"],
    description: "Neither here nor there, the quiet uncertainty of a threshold between what was and what will be.",
    motif: [
      {p:"M39 62 L77 75 V136 L39 151Z",f:0},
      {p:"M161 62 L123 75 V136 L161 151Z",f:1},
      {p:"M39 151 L77 136 H123 L161 151 L139 160 H61Z",f:0},
      {p:"M77 136 V47 H123 V136",s:2,w:5},
      {p:"M84 132 V54 H116 V132Z",f:0},
      {p:"M84 54 H116 V96 H84Z",f:1},
      {p:"M84 100 Q100 88 116 101 V113 H84Z",f:2},
      {p:"M84 113 H116 V132 H84Z",f:1},
      {p:"M77 136 L54 154 M123 136 L146 154 M89 136 L80 159 M111 136 L120 159",s:2,w:2},
      {p:"M39 62 L77 75 M123 75 L161 62",s:1,w:2}
    ]
  },
  {
    id: "meaning", name: "Meaning", rarity: "Transcendent", weight: 2,
    colors: ["#b49ac9", "#e3bd80", "#fff1ce"],
    description: "That which makes existence more than the simple fact of being.",
    motif: [
      {p:"M100 72 V53 M128 100 H147 M100 128 V147 M72 100 H53 M120 80 L134 66 M120 120 L134 134 M80 120 L66 134 M80 80 L66 66",s:0,w:2.5},
      {p:"M100 73 A27 27 0 1 1 99.99 73Z",s:1,w:2.5},
      {p:"M100 80 L105 95 L120 100 L105 105 L100 120 L95 105 L80 100 L95 95Z",f:1},
      {p:"M100 85 L103 97 L115 100 L103 103 L100 115 L97 103 L85 100 L97 97Z",f:2},
      {p:"M100 30 L109 41 L100 52 L91 41Z",s:1,w:3},
      {p:"M142 47 L152 66 H132Z",s:0,w:3},
      {p:"M159 91 A9 9 0 1 1 158.99 91Z",s:1,w:3},
      {p:"M142 131 L151 136 L151 147 L142 153 L133 147 L133 136Z",s:0,w:3},
      {p:"M90 150 H110 V168 H90Z",s:1,w:3},
      {p:"M51 138 Q58 143 65 138 M51 146 Q58 151 65 146",s:0,w:3},
      {p:"M39 90 V110 M30 100 H48",s:1,w:3},
      {p:"M56 48 A11 11 0 1 0 68 64 Q54 66 56 48Z",f:0},
      {p:"M100 66 L103 69 L100 72 L97 69Z M134 100 L131 103 L128 100 L131 97Z M100 134 L97 131 L100 128 L103 131Z M66 100 L69 97 L72 100 L69 103Z",f:2}
    ]
  },
  {
    id: "strength", name: "Strength", rarity: "Common", weight: 100,
    colors: ["#aa6e4c", "#e3ad78", "#ffe3b6"],
    description: "The power to endure what presses against us, and to rise against it.",
    motif: [
      {p:"M46 133 Q39 116 52 105 Q64 95 83 99 L99 107 Q110 88 105 72 L96 61 L82 61 Q74 61 74 54 L77 45 Q79 40 87 41 L110 44 Q118 45 122 54 L133 85 Q142 108 153 125 Q161 139 147 148 Q126 158 99 151 L76 143 Q58 146 46 133Z",f:0,s:1,w:3},
      {p:"M53 128 Q49 113 65 107 Q83 102 100 118 Q109 112 115 98 Q121 83 116 66 L128 86 Q137 110 147 127 Q153 136 144 141 Q120 149 97 144 L76 136 Q62 140 53 128Z",f:1},
      {p:"M64 115 Q82 108 100 123 M112 52 L103 52 M109 69 Q118 84 114 94 M112 134 Q131 141 141 132",s:2,w:3}
    ]
  },
  {
    id: "plastic", name: "Plastic", rarity: "Common", weight: 100,
    colors: ["#7199a4", "#abd1cf", "#e0f2e3"],
    description: "A material shaped by invention, whose traces long outlast its purpose.",
    motif: [
      {p:"M87 39 H113 V53 H87Z",f:0,s:1,w:3},
      {p:"M91 53 V66 Q91 70 81 77 Q72 84 72 96 V143 Q72 157 86 157 H114 Q128 157 128 143 V96 Q128 84 119 77 Q109 70 109 66 V53Z",f:0,s:2,w:3},
      {p:"M79 95 Q79 87 88 81 L96 70 V59 H104 V70 L112 81 Q121 87 121 95 V142 Q121 150 112 150 H88 Q79 150 79 142Z",f:1},
      {p:"M78 106 Q100 98 122 106 M78 119 Q100 111 122 119 M78 132 Q100 124 122 132",s:0,w:3.5},
      {p:"M82 91 Q85 83 91 80 M82 142 V146 M93 43 V49 M100 43 V49 M107 43 V49",s:2,w:2.5}
    ]
  },
  {
    id: "justice", name: "Justice", rarity: "Rare", weight: 20,
    colors: ["#9a8151", "#e1ba79", "#fff0c8"],
    description: "The measure of what is due, held in balance without favor.",
    motif: [
      {p:"M100 44 V151 M66 151 H134 M79 143 H121",s:1,w:6},
      {p:"M48 70 H152",s:2,w:4},
      {p:"M100 35 L110 53 L100 63 L90 53Z",f:1,s:2,w:2},
      {p:"M58 70 L41 110 M58 70 L75 110 M142 70 L125 110 M142 70 L159 110",s:1,w:3},
      {p:"M39 110 H77 Q74 130 58 132 Q42 130 39 110Z M123 110 H161 Q158 130 142 132 Q126 130 123 110Z",f:0,s:2,w:3},
      {p:"M44 115 H72 M128 115 H156 M100 75 V138",s:1,w:2}
    ]
  },
  {
    id: "beauty", name: "Beauty", rarity: "Uncommon", weight: 50,
    colors: ["#bd7795", "#edb5c0", "#fff0d6"],
    description: "The harmony that arrests the eye, and the wonder that lingers beyond it.",
    motif: [
      {p:"M100 99 Q76 55 48 56 Q38 77 65 101 Q46 104 55 128 Q65 145 92 124 L100 112 Q83 96 100 99Z",f:0,s:1,w:3},
      {p:"M100 99 Q124 55 152 56 Q162 77 135 101 Q154 104 145 128 Q135 145 108 124 L100 112 Q117 96 100 99Z",f:0,s:1,w:3},
      {p:"M91 97 Q72 71 57 65 Q54 83 75 98Z M109 97 Q128 71 143 65 Q146 83 125 98Z M88 111 Q67 104 63 121 Q66 136 88 121Z M112 111 Q133 104 137 121 Q134 136 112 121Z",f:1},
      {p:"M100 85 Q95 99 100 123 Q105 99 100 85Z",f:2},
      {p:"M100 86 Q94 76 87 74 M100 86 Q106 76 113 74 M75 89 L79 92 M125 89 L121 92",s:2,w:2.5},
      {p:"M100 39 L103 45 L109 48 L103 51 L100 57 L97 51 L91 48 L97 45Z M100 139 L103 145 L109 148 L103 151 L100 157 L97 151 L91 148 L97 145Z",f:2}
    ]
  },
  {
    id: "paradox", name: "Paradox", rarity: "Transcendent", weight: 2,
    colors: ["#8778b5", "#a5ced9", "#dfb9e4"],
    description: "A contradiction that stands where the rules of understanding fall apart.",
    // Ten alternating outlines, deliberately intersecting and compressing toward the center.
    motif: [
      {p:"M49.5 49.5 H150.5 V150.5 H49.5Z",s:2,w:3.05,r:45},
      {p:"M60.1 60.1 H139.9 V139.9 H60.1Z",s:1,w:2.68,r:0},
      {p:"M68.48 68.48 H131.52 V131.52 H68.48Z",s:2,w:2.36,r:45},
      {p:"M75.1 75.1 H124.9 V124.9 H75.1Z",s:1,w:2.08,r:0},
      {p:"M80.33 80.33 H119.67 V119.67 H80.33Z",s:2,w:1.83,r:45},
      {p:"M84.46 84.46 H115.54 V115.54 H84.46Z",s:1,w:1.61,r:0},
      {p:"M87.72 87.72 H112.28 V112.28 H87.72Z",s:2,w:1.42,r:45},
      {p:"M90.79 90.79 H109.21 V109.21 H90.79Z",s:1,w:1.25,r:0},
      {p:"M93.28 93.28 H106.72 V106.72 H93.28Z",s:2,w:1.25,r:45},
      {p:"M95.23 95.23 H104.77 V104.77 H95.23Z",s:1,w:1.25,r:0}
    ]
  },
  {
    id: "consciousness", name: "Consciousness", rarity: "Mythic", weight: 8,
    colors: ["#746aaa", "#a8c0e0", "#f1e5c9"],
    description: "The silent witness through which the universe becomes aware of itself.",
    motif: [
      {p:"M72 153 V127 Q52 113 52 90 Q52 48 95 44 Q132 41 145 76 L153 94 L144 101 V116 Q144 125 132 126 H116 V153Z",f:0,s:1,w:3.5},
      {p:"M93 58 A31 31 0 1 1 92.99 58Z",s:1,w:3},
      {p:"M70 89 Q93 66 116 89 Q93 112 70 89Z",s:2,w:3},
      {p:"M93 78 A11 11 0 1 1 92.99 78Z",f:1},
      {p:"M93 81 L95 87 L101 89 L95 91 L93 97 L91 91 L85 89 L91 87Z",f:2},
      {p:"M93 51 V43 M65 61 L59 54 M121 61 L127 54 M57 89 H49 M129 89 H137 M93 132 V139",s:2,w:2.5}
    ]
  },
  {
    id: "possibility", name: "Possibility", rarity: "Mythic", weight: 8,
    colors: ["#729fba", "#b2d8cd", "#f8dfa8"],
    description: "All the paths not yet taken, waiting at the edge of what could be.",
    motif: [
      // One origin grows into progressively finer choices; every path leads upward.
      {p:"M100 151 V45 M100 132 C81 129 62 118 49 105 Q39 94 38 84 M100 118 C125 116 149 104 162 84 M100 101 Q79 85 78 61 L78 48 M100 83 Q117 77 122 61 L125 45",s:0,w:7},
      {p:"M58 114 Q65 95 57 68 M138 107 Q146 94 139 80 M122 61 Q136 64 145 53",s:0,w:4.5},
      {p:"M100 151 V45 M100 132 C81 129 62 118 49 105 Q39 94 38 84 M100 118 C125 116 149 104 162 84 M100 101 Q79 85 78 61 L78 48 M100 83 Q117 77 122 61 L125 45",s:1,w:2.8},
      {p:"M58 114 Q65 95 57 68 M138 107 Q146 94 139 80 M122 61 Q136 64 145 53",s:1,w:2},
      {p:"M38 77 L45 84 L38 91 L31 84Z M162 77 L169 84 L162 91 L155 84Z M57 62 L63 68 L57 74 L51 68Z M139 74 L145 80 L139 86 L133 80Z",f:1},
      {p:"M78 42 L84 48 L78 54 L72 48Z M125 39 L131 45 L125 51 L119 45Z M145 47 L151 53 L145 59 L139 53Z",f:2},
      {p:"M100 31 L104 41 L114 45 L104 49 L100 59 L96 49 L86 45 L96 41Z",f:2},
      {p:"M100 139 L112 151 L100 163 L88 151Z",f:2}
    ]
  },
  {
    id: "existence", name: "Existence", rarity: "Mythic", weight: 8,
    colors: ["#6c929e", "#acd0d2", "#e5f1d9"],
    description: "The quiet miracle that there is something, rather than nothing.",
    motif: [
      {p:"M100 52 A48 48 0 1 1 99.99 52Z",s:1,w:2},
      {p:"M100 72 A28 28 0 1 1 99.99 72Z",f:0},
      {p:"M100 82 A18 18 0 1 1 99.99 82Z",f:2},
      {p:"M100 35 V43 M100 157 V165 M35 100 H43 M157 100 H165",s:1,w:3}
    ]
  },
  {
    id: "luck", name: "Luck", rarity: "Uncommon", weight: 50,
    colors: ["#438d68", "#92c978", "#f5e7ad"],
    description: "An unexpected turn of fortune, owed neither to effort nor design.",
    motif: [
      {p:"M101 100 Q115 135 91 161",s:0,w:7},
      {p:"M101 100 Q115 135 91 161",s:1,w:3},
      ...Array.from({length:4},(_,i)=>({p:"M102 98 C101 83 99 67 111 57 C122 47 135 53 137 64 C149 64 151 79 141 88 C131 97 114 100 102 98Z",f:0,s:1,w:3,r:i*90})),
      ...Array.from({length:4},(_,i)=>({p:"M106 94 Q106 73 115 64 Q125 56 130 68 Q143 68 139 78 Q132 88 106 94Z",f:1,r:i*90})),
      ...Array.from({length:4},(_,i)=>({p:"M105 95 Q117 83 130 72",s:2,w:2,r:i*90})),
      {p:"M100 95 L105 100 L100 105 L95 100Z",f:2},
      {p:"M100 31 L103 38 L110 41 L103 44 L100 51 L97 44 L90 41 L97 38Z",f:2}
    ]
  },
  {
    id: "paranormal", name: "Paranormal", rarity: "Rare", weight: 20,
    colors: ["#7185a7", "#b4c8de", "#edf3e9"],
    description: "An echo beyond the ordinary, lingering at the edge of what can be explained.",
    motif: [
      {p:"M100 42 C80 42 65 57 65 81 Q65 100 46 113 Q62 123 77 112 Q70 134 62 147 Q84 137 99 148 Q123 159 143 131 Q127 139 122 120 Q140 126 154 108 Q133 108 135 83 C136 59 120 42 100 42Z",f:0,s:1,w:3},
      {p:"M100 48 C82 48 72 64 73 82 Q74 98 57 111 Q77 112 86 102 Q84 128 76 137 Q91 135 105 142 Q121 148 132 139 Q113 132 115 109 Q130 119 143 110 Q128 103 128 80 C129 60 116 48 100 48Z",f:1},
      {p:"M85 72 Q100 63 115 72 Q116 96 100 100 Q84 96 85 72Z",f:0},
      {p:"M91 77 A4 5 0 1 1 90.99 77Z M109 77 A4 5 0 1 1 108.99 77Z",f:2},
      {p:"M51 70 Q39 80 46 93 M149 58 Q163 68 156 81 M88 158 Q101 166 114 159",s:1,w:2.5},
      {p:"M50 53 L53 60 L60 63 L53 66 L50 73 L47 66 L40 63 L47 60Z M148 128 L151 133 L156 136 L151 139 L148 144 L145 139 L140 136 L145 133Z",f:2}
    ]
  },
  {
    id: "day", name: "Day", rarity: "Common", weight: 100,
    colors: ["#dfa94b", "#ffe1a1", "#b7deeb"],
    description: "The open hours in which the world unfolds beneath the sun.",
    motif: [
      ...Array.from({length:8},(_,i)=>({p:"M100 34 L104 48 L100 56 L96 48Z",f:0,r:i*45})),
      {p:"M100 62 A38 38 0 1 1 99.99 62Z",f:0},
      {p:"M100 68 A32 32 0 1 1 99.99 68Z",f:1},
      {p:"M51 126 Q50 114 62 111 Q66 96 82 99 Q93 83 110 92 Q120 96 123 109 Q143 105 149 119 Q154 135 137 137 H64 Q51 137 51 126Z",f:2},
      {p:"M64 130 H137",s:1,w:2.5}
    ]
  },
  {
    id: "night", name: "Night", rarity: "Common", weight: 100,
    colors: ["#56668e", "#a9b8da", "#e8e8ef"],
    description: "The quieter half of the world's turning, when distant lights become visible.",
    motif: [
      {p:"M108 43 C69 48 48 80 60 115 C74 155 125 159 149 123 Q111 139 89 104 Q69 70 108 43Z",f:0,s:1,w:3},
      {p:"M92 53 C64 71 64 103 83 125 Q102 145 128 139 Q92 149 73 123 Q48 83 92 53Z",f:1},
      {p:"M132 47 L136 59 L148 63 L136 67 L132 79 L128 67 L116 63 L128 59Z M148 90 L151 97 L158 100 L151 103 L148 110 L145 103 L138 100 L145 97Z M112 88 L115 94 L121 97 L115 100 L112 106 L109 100 L103 97 L109 94Z",f:2},
      {p:"M124 117 A2.5 2.5 0 1 1 123.99 117Z M151 48 A2.5 2.5 0 1 1 150.99 48Z",f:1}
    ]
  },
  {
    id: "twilight", name: "Twilight", rarity: "Uncommon", weight: 50,
    colors: ["#776f9e", "#dc9a9c", "#f5ce93"],
    description: "The brief hour when the departing day meets the approaching night.",
    motif: [
      {p:"M100 39 A61 61 0 0 1 161 100 H39 A61 61 0 0 1 100 39Z",f:0},
      {p:"M45 83 Q100 69 155 83 L161 100 H39Z",f:1},
      {p:"M77 100 A23 23 0 0 1 123 100Z",f:2},
      {p:"M39 105 H161 M48 116 H152 M65 127 H135",s:1,w:3},
      {p:"M100 109 L113 119 L137 119 L156 139 H44 L66 119 L81 122Z",f:0},
      {p:"M69 50 L72 56 L78 59 L72 62 L69 68 L66 62 L60 59 L66 56Z M133 57 L136 63 L142 66 L136 69 L133 75 L130 69 L124 66 L130 63Z",f:2}
    ]
  },
  {
    id: "eclipse", name: "Eclipse", rarity: "Rare", weight: 20,
    colors: ["#36304c", "#da926a", "#ffe2b1"],
    description: "A momentary alignment in which one celestial body hides the radiance of another.",
    motif: [
      ...Array.from({length:12},(_,i)=>({p:"M100 33 L106 53 L100 60 L94 53Z",f:i%3===0?2:1,r:i*30})),
      {p:"M100 49 A51 51 0 1 1 99.99 49Z",f:1},
      {p:"M100 55 A45 45 0 1 1 99.99 55Z",f:2},
      {p:"M100 59 A41 41 0 1 1 99.99 59Z",f:0},
      {p:"M131 56 L135 65 L144 69 L135 73 L131 82 L127 73 L118 69 L127 65Z",f:2},
      {p:"M55 95 A45 45 0 0 1 82 59 M145 105 A45 45 0 0 1 118 141",s:2,w:2}
    ]
  },
  {
    id: "aurora", name: "Aurora", rarity: "Rare", weight: 20,
    colors: ["#7066aa", "#72d8c0", "#dbf1bb"],
    description: "A luminous curtain drawn across the night by the restless sky.",
    motif: [
      {p:"M38 76 C66 34 87 116 116 59 Q134 29 161 53 L155 90 Q136 65 119 105 C88 163 67 78 46 109Z",f:0},
      {p:"M38 76 C66 34 87 116 116 59 Q134 29 161 53 L158 64 Q138 45 118 77 C89 135 67 58 41 89Z",f:1},
      {p:"M41 79 C67 44 87 121 117 65 Q137 36 159 57",s:2,w:3},
      {p:"M51 83 L56 104 M70 87 L75 120 M89 109 L91 133 M107 94 L110 116 M126 66 L129 88 M145 62 L149 83",s:1,w:2},
      {p:"M49 143 L73 117 L94 141 L121 114 L151 143Z",f:0},
      {p:"M49 143 H151",s:2,w:2.5}
    ]
  },
  {
    id: "rainbow", name: "Rainbow", rarity: "Uncommon", weight: 50,
    colors: ["#eb92a0", "#f2d78c", "#8ad4d1"],
    description: "A spectrum born where sunlight passes through falling rain.",
    motif: [
      {p:"M42 126 A58 58 0 0 1 158 126",s:0,w:11},
      {p:"M54 126 A46 46 0 0 1 146 126",s:1,w:11},
      {p:"M66 126 A34 34 0 0 1 134 126",s:2,w:11},
      {p:"M78 126 A22 22 0 0 1 122 126",s:2,w:3},
      {p:"M36 133 Q36 125 45 125 Q50 115 61 121 Q68 123 70 133Z M130 133 Q130 125 139 125 Q144 115 155 121 Q162 123 164 133Z",f:2},
      {p:"M100 40 L103 47 L110 50 L103 53 L100 60 L97 53 L90 50 L97 47Z",f:1}
    ]
  },
  {
    id: "oil", name: "Oil", rarity: "Common", weight: 100,
    colors: ["#66556b", "#c5a66d", "#a0cabe"],
    description: "A slick and ancient substance, buried beneath the world and drawn into its works.",
    motif: [
      {p:"M100 35 C91 62 63 87 63 111 A37 37 0 0 0 137 111 C137 87 109 62 100 35Z",f:0,s:1,w:3},
      {p:"M95 52 Q81 84 80 108 Q80 126 94 132 Q73 130 70 111 Q69 95 95 52Z",f:1},
      {p:"M77 115 Q90 98 109 96 Q125 95 132 102",s:2,w:4},
      {p:"M82 124 Q104 109 130 112",s:1,w:3.5},
      {p:"M86 132 Q103 123 122 124",s:2,w:2},
      {p:"M62 146 C81 138 118 138 138 146 Q150 151 138 156 Q100 166 62 156 Q50 151 62 146Z",f:0,s:1,w:2},
      {p:"M66 149 Q98 142 132 150 M78 154 Q100 159 122 153",s:2,w:2.5}
    ]
  },
  {
    id: "acid", name: "Acid", rarity: "Uncommon", weight: 50,
    colors: ["#7b9c43", "#cded83", "#b3c4a4"],
    description: "A reactive substance that can change or dissolve the materials it meets.",
    motif: [
      {p:"M61 43 L74 35 L118 102 Q124 113 114 120 Q104 126 97 115Z",s:2,w:4},
      {p:"M76 63 L91 64 L113 100 Q120 113 111 116 Q104 120 99 110Z",f:0},
      {p:"M56 46 L78 32",s:2,w:5},
      {p:"M111 121 Q106 130 106 136 A6 6 0 0 0 118 136 Q118 130 111 121Z",f:1},
      {p:"M43 151 L50 146 L74 145 L89 142 L96 147 L101 145 L106 153 L113 151 L120 144 L127 147 L134 143 L149 145 L157 150 L153 157 L137 159 L114 158 L94 160 L72 158 L49 158Z",f:2},
      {p:"M80 140 L84 134 M130 140 L135 131 M119 124 L124 117 M101 120 L96 114",s:1,w:3},
      {p:"M81 77 L101 107",s:1,w:3}
    ]
  },
  {
    id: "chemical", name: "Chemical", rarity: "Common", weight: 100,
    colors: ["#768abf", "#b7bcf0", "#e3e7e8"],
    description: "The substance of matter, defined by the atoms and bonds that give it character.",
    motif: [
      {p:"M100 100 L100 48 M100 100 L145 74 M100 100 L145 126 M100 100 L55 126 M100 100 L55 74 M100 100 L100 152",s:0,w:7},
      {p:"M100 81 A19 19 0 1 1 99.99 81Z",f:0,s:1,w:3},
      ...Array.from({length:6},(_,i)=>({p:["M100 35 A13 13 0 1 1 99.99 35Z","M100 39 A9 9 0 1 1 99.99 39Z","M100 37 A11 11 0 1 1 99.99 37Z"][i%3],f:i%2===0?1:2,s:0,w:2,r:i*60})),
      {p:"M100 90 L110 100 L100 110 L90 100Z",f:2}
    ]
  },
  {
    id: "growth", name: "Growth", rarity: "Common", weight: 100,
    colors: ["#679f69", "#c2df8b", "#d9b892"],
    description: "The patient unfolding of what was once too small to be seen.",
    motif: [
      {p:"M100 135 Q94 99 105 59",s:0,w:7},
      {p:"M100 98 Q71 59 48 62 Q44 94 75 105 Q91 108 100 98Z M102 80 Q113 43 146 43 Q149 74 126 87 Q112 92 102 80Z",f:0,s:1,w:3},
      {p:"M53 68 Q78 79 94 99 M141 49 Q122 63 106 81",s:1,w:2.5},
      {p:"M47 130 Q73 116 100 130 Q127 116 153 130 V139 H47Z",f:2},
      {p:"M100 139 L91 153 M100 139 L111 153 M91 153 L83 157 M111 153 L119 157",s:2,w:3},
      {p:"M100 135 V140",s:1,w:3}
    ]
  },
  {
    id: "nostalgia", name: "Nostalgia", rarity: "Uncommon", weight: 50,
    colors: ["#9c786f", "#d7ad91", "#f7e1b8"],
    description: "A tenderness for the past, mingled with the ache of knowing it cannot return.",
    motif: [
      {p:"M47 51 L132 43 L141 137 L56 145Z",f:0,s:1,w:3},
      {p:"M64 57 H149 V155 H64Z",f:1,s:2,w:3},
      {p:"M73 67 H140 V131 H73Z",f:0},
      {p:"M78 122 Q106 113 135 122 V131 H78Z",f:2},
      {p:"M82 120 V81 H130 V120 M87 81 L106 71 L125 81",s:2,w:3},
      {p:"M100 82 V105 M117 82 V105 M97 105 H120",s:1,w:3},
      {p:"M83 142 H130",s:0,w:2.5},
      {p:"M52 36 L55 42 L61 45 L55 48 L52 54 L49 48 L43 45 L49 42Z",f:2}
    ]
  },
  {
    id: "judgement", name: "Judgement", rarity: "Rare", weight: 20,
    colors: ["#8573a4", "#c2adcf", "#e9cb93"],
    description: "The moment a choice is weighed and a conclusion is pronounced.",
    motif: [
      {p:"M100 89 H111 V153 Q111 160 105.5 160 Q100 160 100 153Z",f:2,r:-45},
      {p:"M75 51 H136 V90 H75Z",f:0,s:1,w:3,r:-45},
      {p:"M70 46 H82 V95 H70Z M129 46 H141 V95 H129Z",f:1,s:2,w:2.5,r:-45},
      {p:"M87 59 H124 M87 82 H124",s:2,w:2,r:-45},
      {p:"M48 143 Q100 130 152 143 V153 H48Z",f:0,s:1,w:3},
      {p:"M43 156 H157",s:2,w:4},
      {p:"M60 122 L51 114 M71 116 L68 105 M44 133 L34 130",s:2,w:3}
    ]
  },
  {
    id: "rain", name: "Rain", rarity: "Common", weight: 100,
    colors: ["#5687ac", "#99cde1", "#e2f4f6"],
    description: "Water returning from the sky, renewing the earth one drop at a time.",
    motif: [
      {p:"M44 85 Q49 48 100 48 Q151 48 156 85 Q137 74 118 85 Q100 74 82 85 Q63 74 44 85Z",f:0,s:1,w:3},
      {p:"M100 48 V39 M100 79 V139 Q100 151 112 151 Q124 151 124 139",s:2,w:4},
      {p:"M100 48 Q78 53 82 85 M100 48 Q122 53 118 85",s:1,w:2.5},
      {p:"M59 103 L51 117 M80 101 L72 115 M145 103 L137 117 M61 130 L53 144 M143 130 L135 144",s:1,w:5},
      {p:"M46 155 H77 M125 155 H154",s:0,w:3}
    ]
  },
  {
    id: "snow", name: "Snow", rarity: "Common", weight: 100,
    colors: ["#789bb8", "#c7dce8", "#f4faf7"],
    description: "Countless frozen flakes falling softly, redrawing the world beneath a quiet white blanket.",
    motif: [
      {p:"M42 133 Q68 109 97 129 Q129 107 158 129 L150 146 H50Z",f:0},
      {p:"M42 133 Q68 109 97 129 Q129 107 158 129 L153 138 Q130 121 98 140 Q69 122 47 140Z",f:2},
      {p:"M100 43 V71 M88 50 L112 64 M88 64 L112 50 M100 48 L96 44 M100 48 L104 44 M100 66 L96 70 M100 66 L104 70",s:2,w:2.5},
      {p:"M65 78 V98 M56 83 L74 93 M56 93 L74 83 M136 75 V95 M127 80 L145 90 M127 90 L145 80",s:1,w:2.5},
      {p:"M80 43 A3 3 0 1 1 79.99 43Z M122 44 A3 3 0 1 1 121.99 44Z M96 105 A3 3 0 1 1 95.99 105Z M151 107 A2.5 2.5 0 1 1 150.99 107Z M49 105 A2.5 2.5 0 1 1 48.99 105Z",f:2}
    ]
  },
  {
    id: "fog", name: "Fog", rarity: "Common", weight: 100,
    colors: ["#72888a", "#b3cbca", "#e0e7dc"],
    description: "A veil of suspended droplets, softening the distance between what is seen and what is hidden.",
    motif: [
      {p:"M63 48 L41 93 H56 L37 116 H89 L70 93 H85Z M127 46 L105 97 H119 L101 119 H153 L135 97 H149Z",f:0},
      {p:"M48 81 Q73 73 101 82 T152 82 M40 103 Q72 112 100 103 T160 103 M44 126 Q75 117 103 126 T156 126 M62 144 Q99 135 138 144",s:1,w:7},
      {p:"M49 79 Q73 71 101 80 T150 80 M45 101 Q72 110 100 101 T155 101 M67 142 Q99 133 133 142",s:2,w:2}
    ]
  },
  {
    id: "smoke", name: "Smoke", rarity: "Common", weight: 100,
    colors: ["#686a79", "#a5a7b2", "#ded9d6"],
    description: "The drifting trace of burning, carrying the remnants of what was changed.",
    motif: [
      {p:"M86 157 C48 138 68 113 102 102 C136 89 127 76 97 72 C55 67 63 43 91 36 C76 56 117 51 138 70 C160 96 119 113 100 126 C79 139 92 149 106 155Z",f:0},
      {p:"M89 150 C67 132 86 118 112 106 C150 89 145 70 114 62 Q85 56 91 36 C74 56 100 64 112 67 C140 74 142 92 109 104 C75 117 68 139 89 150Z",f:1},
      {p:"M98 152 Q79 137 109 124 C141 111 153 100 151 82 M65 73 Q44 58 59 42",s:2,w:2.5},
      {p:"M75 162 H117",s:1,w:2}
    ]
  },
  {
    id: "cloud", name: "Cloud", rarity: "Common", weight: 100,
    colors: ["#829ebd", "#c1d9e7", "#eff5f3"],
    description: "A wandering mass of droplets, holding a piece of the sky in temporary form.",
    motif: [
      {p:"M61 119 Q42 119 43 100 Q43 84 60 80 Q61 58 83 58 Q98 39 118 52 Q132 60 133 78 Q157 80 156 101 Q156 121 137 122 H61Z",f:0,s:1,w:3},
      {p:"M61 111 Q50 110 50 100 Q50 88 66 87 Q66 65 86 65 Q98 47 115 59 Q129 66 127 85 Q149 85 149 100 Q149 112 136 114 H61Z",f:1},
      {p:"M74 86 Q74 72 89 70 M97 61 Q110 55 118 67",s:2,w:4},
      {p:"M58 136 H142 M78 146 H122",s:0,w:3}
    ]
  },
  {
    id: "salt", name: "Salt", rarity: "Common", weight: 100,
    colors: ["#899ca4", "#dce6dc", "#f8efd8"],
    description: "A mineral of sea and earth, preserving and seasoning with the sharpness of tiny grains.",
    motif: [
      {p:"M82 40 H118 Q126 40 128 51 L130 61 H70 L72 51 Q74 40 82 40Z",f:0,s:1,w:3},
      {p:"M74 61 H126 L137 137 Q139 151 125 151 H75 Q61 151 63 137Z",f:0,s:1,w:3},
      {p:"M75 111 Q100 103 125 111 L130 139 Q131 145 124 145 H76 Q69 145 70 139Z",f:1},
      {p:"M84 49 H86 M99 49 H101 M114 49 H116",s:2,w:4},
      {p:"M80 75 L75 101 M84 121 L88 125 M114 118 L119 123 M102 132 L106 136",s:2,w:2.5},
      {p:"M49 144 L55 150 L49 156 L43 150Z M151 144 L157 150 L151 156 L145 150Z",f:2}
    ]
  },
  {
    id: "ink", name: "Ink", rarity: "Common", weight: 100,
    colors: ["#69617f", "#aca2c4", "#ead9bd"],
    description: "A lasting trace of thought, flowing from a point into words, marks, and forms.",
    motif: [
      {p:"M78 43 H122 L130 76 Q119 110 100 137 Q81 110 70 76Z",f:0,s:1,w:3},
      {p:"M78 43 H100 V137 Q81 110 70 76Z",f:1},
      {p:"M78 43 H122 L125 56 H75Z",f:0,s:1,w:2},
      {p:"M100 79 A7 7 0 1 1 99.99 79Z",f:2},
      {p:"M100 86 V136",s:2,w:3},
      {p:"M100 139 Q89 150 92 154 A8 8 0 0 0 108 154 Q111 150 100 139Z",f:1},
      {p:"M67 160 Q100 151 133 160 Q100 171 67 160Z",f:0,s:1,w:2}
    ]
  },
  {
    id: "paper", name: "Paper", rarity: "Common", weight: 100,
    colors: ["#b4a78a", "#eee1c1", "#a0b1ae"],
    description: "A thin, quiet surface upon which thoughts and histories can take form.",
    motif: [
      {p:"M49 57 H118 L132 71 V158 H49Z",f:2,s:0,w:2.5},
      {p:"M62 43 H121 L143 65 V150 H62Z",f:1,s:0,w:3.5},
      {p:"M121 43 V65 H143Z",f:0},
      {p:"M121 43 V65 H143",s:2,w:2},
      {p:"M76 80 H129 M76 93 H129 M76 106 H116",s:0,w:3}
    ]
  },
  {
    id: "steam", name: "Steam", rarity: "Uncommon", weight: 50,
    colors: ["#8dabb2", "#d0e4e3", "#d6b99d"],
    description: "Water escaping into vapor as warmth loosens its hold on liquid form.",
    motif: [
      {p:"M51 109 H137 V126 Q137 151 94 151 Q51 151 51 126Z",f:0,s:1,w:3},
      {p:"M137 113 Q158 111 158 126 Q158 140 136 139",s:1,w:5},
      {p:"M46 155 H145",s:2,w:4},
      {p:"M78 97 C55 78 101 69 78 48 M102 97 C79 78 125 69 102 43 M126 97 C103 78 149 69 126 48",s:1,w:5},
      {p:"M60 114 H128",s:2,w:2}
    ]
  },
  {
    id: "rust", name: "Rust", rarity: "Uncommon", weight: 50,
    colors: ["#825449", "#c5845c", "#e3bea0"],
    description: "The slow transformation of iron as air and moisture leave their mark upon it.",
    motif: [
      ...Array.from({length:8},(_,i)=>({p:i===1?"M91 38 L100 38 L103 45 L109 42 L113 54 H87Z":i===5?"M91 38 H100 L98 46 L109 45 L113 54 H87Z":"M91 38 H109 L113 54 H87Z",f:0,r:i*45})),
      {p:"M100 49 A51 51 0 0 1 137 65 L133 72 L145 74 A51 51 0 0 1 150 109 L143 112 L145 119 A51 51 0 0 1 100 151 L94 143 L85 149 A51 51 0 0 1 51 116 L58 112 L50 105 A51 51 0 0 1 65 63 L75 65 L73 56 A51 51 0 0 1 100 49Z",f:0,s:1,w:3},
      {p:"M100 64 A36 36 0 1 1 99.99 64Z",s:1,w:4},
      {p:"M100 81 A19 19 0 1 1 99.99 81Z",s:2,w:3.5},
      {p:"M73 57 L89 62 L83 75 L64 83 L56 73Z M125 87 L139 83 L149 98 L140 112 L126 105Z M75 121 L90 118 L94 132 L84 145 L68 136Z",f:1},
      {p:"M72 64 L83 68 M135 94 L140 99 M78 133 L85 128 M114 53 L119 58 M115 143 L121 138",s:2,w:2.5},
      {p:"M62 100 L67 96 L71 100 L67 106Z M120 72 L124 68 L130 72 L125 77Z M114 122 L118 118 L124 122 L120 127Z",f:1}
    ]
  },
  {
    id: "magnetism", name: "Magnetism", rarity: "Epic", weight: 12,
    colors: ["#717fab", "#b0dce1", "#e8a5a4"],
    description: "An unseen field that draws opposing poles together and turns like poles apart.",
    motif: [
      {p:"M64 77 V113 A36 36 0 0 0 136 113 V77",s:0,w:24},
      {p:"M64 77 V113 A36 36 0 0 0 136 113 V77",s:1,w:13},
      {p:"M52 67 H76 V90 H52Z",f:2,s:1,w:2},
      {p:"M124 67 H148 V90 H124Z",f:1,s:0,w:2},
      {p:"M58 78 H70 M64 72 V84 M130 78 H142",s:0,w:2.5},
      {p:"M64 61 C64 27 136 27 136 61",s:2,w:2.5},
      {p:"M72 61 C76 42 124 42 128 61",s:1,w:2.5},
      {p:"M83 61 Q100 49 117 61",s:1,w:2.5}
    ]
  },
  {
    id: "trust", name: "Trust", rarity: "Uncommon", weight: 50,
    colors: ["#6f9896", "#b1d6c7", "#edddad"],
    description: "The willingness to place something precious in the care of another.",
    motif: [
      {p:"M62 82 L82 62 Q98 46 114 62 Q130 78 114 94 L94 114 Q78 130 62 114 Q46 98 62 82Z",s:0,w:13},
      {p:"M86 106 L106 86 Q122 70 138 86 Q154 102 138 118 L118 138 Q102 154 86 138 Q70 122 86 106Z",s:1,w:13},
      {p:"M62 82 L82 62 Q98 46 114 62 Q130 78 114 94 L102 106",s:0,w:13},
      {p:"M65 79 L84 65 Q98 51 111 65 M89 141 Q102 151 116 137 L135 118",s:2,w:2.5},
      {p:"M100 34 L104 41 L111 45 L104 49 L100 56 L96 49 L89 45 L96 41Z M100 144 L104 151 L111 155 L104 159 L100 166 L96 159 L89 155 L96 151Z",f:2}
    ]
  },
  {
    id: "doubt", name: "Doubt", rarity: "Uncommon", weight: 50,
    colors: ["#5e536e", "#c7b7d1", "#eadbc2"],
    description: "The hesitation that arises when certainty no longer feels secure.",
    motif: [
      // Mirrored, counter-winding spirals balance the uncertainty behind the question.
      ...[-1,1].map(direction=>({p:Array.from({length:281},(_,i)=>{const t=i/280,a=-Math.PI*.68+t*Math.PI*7,r=65-55*t;return (i?"L":"M")+(100+direction*r*Math.cos(a)).toFixed(2)+" "+(100+r*Math.sin(a)).toFixed(2)}).join(" "),s:0,w:2.7,alpha:.52})),
      {p:"M73 80 C71 60 86 53 102 54 C121 54 133 66 133 80 C133 95 121 104 109 111 Q100 117 100 125",s:0,w:14},
      {p:"M73 80 C71 60 86 53 102 54 C121 54 133 66 133 80 C133 95 121 104 109 111 Q100 117 100 125",s:1,w:7},
      {p:"M100 136 A8 8 0 1 1 99.99 136Z",f:0},
      {p:"M100 140 A4 4 0 1 1 99.99 140Z",f:1}
    ]
  },
  {
    id: "courage", name: "Courage", rarity: "Uncommon", weight: 50,
    colors: ["#a55b55", "#e5a477", "#f9e5b2"],
    description: "The resolve to move forward even while fear remains.",
    motif: [
      {p:"M100 37 L148 55 V94 Q148 134 100 160 Q52 134 52 94 V55Z",f:0,s:1,w:4},
      {p:"M100 47 L138 62 V95 Q138 128 100 149 Q62 128 62 95 V62Z",s:2,w:2.5},
      {p:"M100 60 C103 81 125 88 125 110 Q125 131 100 139 Q75 131 75 110 Q75 93 91 80 Q88 99 100 101 Q108 83 100 60Z",f:1},
      {p:"M101 101 Q116 116 100 130 Q84 120 101 101Z",f:2}
    ]
  },
  {
    id: "curiosity", name: "Curiosity", rarity: "Uncommon", weight: 50,
    colors: ["#628ea7", "#a5cddc", "#f2d4a4"],
    description: "The impulse to look a little closer, to ask what lies beyond the familiar.",
    motif: [
      {p:"M118 119 L145 146",s:0,w:17},
      {p:"M118 119 L145 146",s:2,w:8},
      {p:"M88 43 A45 45 0 1 1 87.99 43Z",f:0,s:1,w:4},
      {p:"M88 52 A36 36 0 1 1 87.99 52Z",s:1,w:3},
      {p:"M88 67 L93 82 L108 88 L93 94 L88 109 L83 94 L68 88 L83 82Z",f:2},
      {p:"M63 70 Q67 61 77 57",s:2,w:3},
      {p:"M138 51 L141 58 L148 61 L141 64 L138 71 L135 64 L128 61 L135 58Z",f:1}
    ]
  },
  {
    id: "loneliness", name: "Loneliness", rarity: "Common", weight: 100,
    colors: ["#646f8a", "#a1adc6", "#e0d9ce"],
    description: "The ache of distance when companionship is wanted but absent.",
    motif: [
      {p:"M40 139 Q100 116 160 139",s:0,w:3},
      {p:"M100 90 A10 10 0 1 1 99.99 90Z",f:1},
      {p:"M100 111 Q88 111 87 124 L86 140 H114 L113 124 Q112 111 100 111Z",f:1},
      {p:"M94 139 L91 154 M106 139 L109 154",s:1,w:4},
      {p:"M100 47 L104 58 L115 62 L104 66 L100 77 L96 66 L85 62 L96 58Z",f:2},
      {p:"M59 69 A2 2 0 1 1 58.99 69Z M144 83 A2 2 0 1 1 143.99 83Z",f:0}
    ]
  },
  {
    id: "regret", name: "Regret", rarity: "Uncommon", weight: 50,
    colors: ["#986d78", "#d1a3a1", "#e8cbb3"],
    description: "The wish to return to a moment that can no longer be changed.",
    motif: [
      {p:"M120 55 A13 13 0 1 1 119.99 55Z",f:1},
      {p:"M128 82 Q141 82 146 98 L147 126 Q147 137 135 138 L119 134 L110 145 H98 L109 118 Q112 112 121 116 L130 121 L126 105 Q122 94 128 82Z",f:0,s:1,w:2.5},
      {p:"M136 94 Q129 108 120 111 Q113 114 112 105 L112 86 Q112 82 116 79",s:1,w:6},
      {p:"M45 68 Q44 62 49 59 Q54 57 57 63 L59 70 L53 74Z M54 77 L59 74 L62 80 L57 83Z",f:0},
      {p:"M62 96 Q62 89 69 87 Q74 88 75 95 L74 104 L67 106Z M67 112 L74 109 L75 116 L68 119Z",f:1},
      {p:"M79 122 Q79 115 86 113 Q92 114 93 122 L91 133 L83 134Z M83 139 L91 136 L92 143 L84 146Z",f:2}
    ]
  },
  {
    id: "hunger", name: "Hunger", rarity: "Common", weight: 100,
    colors: ["#a38472", "#d7c2a6", "#f0e3c8"],
    description: "The body's quiet call for nourishment, asking for what it needs to continue.",
    motif: [
      {p:"M100 59 A41 41 0 1 1 99.99 59Z",f:0,s:1,w:3},
      {p:"M100 67 A33 33 0 1 1 99.99 67Z",s:2,w:2.5},
      {p:"M77 82 A29 29 0 0 0 120 121",s:1,w:3},
      {p:"M42 65 V91 Q42 100 49 100 Q56 100 56 91 V65 M49 65 V139",s:2,w:3.5},
      {p:"M156 64 Q146 69 144 88 V108 H156Z",f:2},
      {p:"M150 104 H156 V140 Q156 144 153 144 Q150 144 150 140Z",f:2},
      {p:"M89 150 H111",s:0,w:3}
    ]
  },
  {
    id: "comfort", name: "Comfort", rarity: "Common", weight: 100,
    colors: ["#af836b", "#e8bc8f", "#f7e4bb"],
    description: "The small warmth that makes the world feel safe enough to rest in.",
    motif: [
      {p:"M49 92 L100 49 L151 92 V146 H49Z",f:0,s:1,w:3},
      {p:"M39 93 L100 41 L161 93",s:2,w:5},
      {p:"M83 146 V112 Q83 98 100 98 Q117 98 117 112 V146Z",f:1},
      {p:"M60 99 H76 V115 H60Z M124 99 H140 V115 H124Z",f:2},
      {p:"M100 116 L103 123 L110 126 L103 129 L100 136 L97 129 L90 126 L97 123Z",f:2},
      {p:"M43 151 H157",s:1,w:3}
    ]
  },
  {
    id: "wonder", name: "Wonder", rarity: "Uncommon", weight: 50,
    colors: ["#7c88b4", "#c0bce6", "#ffe0ad"],
    description: "The astonishment of encountering something greater or stranger than expected.",
    motif: [
      {p:"M61 108 L117 64 L129 80 L73 124Z",f:0,s:1,w:3},
      {p:"M113 64 L123 56 L139 76 L129 84Z",f:1,s:2,w:2},
      {p:"M63 111 L71 121 L60 130 L52 120Z",f:1},
      {p:"M99 104 V128 M99 128 L71 155 M99 128 L127 155 M99 128 V155",s:1,w:4},
      {p:"M142 33 L146 44 L157 48 L146 52 L142 63 L138 52 L127 48 L138 44Z M104 36 L107 43 L114 46 L107 49 L104 56 L101 49 L94 46 L101 43Z",f:2},
      {p:"M155 76 L158 81 L163 84 L158 87 L155 92 L152 87 L147 84 L152 81Z",f:1}
    ]
  },
  {
    id: "silence", name: "Silence", rarity: "Common", weight: 100,
    colors: ["#788b9a", "#b8c9cf", "#e5dfd7"],
    description: "The stillness left when sound recedes and no voice fills the space.",
    motif: [
      {p:"M39 100 H47 L56 78 L65 119 L73 90 L81 108 L89 97 L97 103 L104 100 H161",s:1,w:4},
      {p:"M104 100 H161",s:2,w:4},
      {p:"M39 96 A4 4 0 1 1 38.99 96Z M161 96 A4 4 0 1 1 160.99 96Z",f:2}
    ]
  },
  {
    id: "echo", name: "Echo", rarity: "Uncommon", weight: 50,
    colors: ["#6f8ea3", "#a6cad5", "#e1e9d6"],
    description: "A sound returned by its surroundings, a fading repetition of what came before.",
    motif: [
      {p:"M50 92 L58 100 L50 108 L42 100Z",f:2},
      {p:"M63 65 Q100 100 63 135",s:2,w:5},
      {p:"M88 72 Q119 100 88 128",s:1,w:4.5},
      {p:"M112 79 Q134 100 112 121",s:0,w:4},
      {p:"M132 87 Q145 100 132 113",s:0,w:3},
      {p:"M153 61 V139",s:1,w:2.5}
    ]
  },
  {
    id: "melody", name: "Melody", rarity: "Uncommon", weight: 50,
    colors: ["#9380b6", "#d7b8df", "#f3dcaa"],
    description: "Notes arranged in succession, giving sound a shape the heart can remember.",
    motif: [
      {p:"M40 78 Q100 57 160 78 M40 91 Q100 70 160 91 M40 104 Q100 83 160 104 M40 117 Q100 96 160 117 M40 130 Q100 109 160 130",s:0,w:2.2},
      {p:"M75 120 V67 M129 106 V54",s:1,w:4},
      {p:"M75 67 L129 54 V65 L75 78Z",f:1},
      {p:"M76.1 118.5 A12 8 -22 1 1 53.9 127.5 A12 8 -22 1 1 76.1 118.5Z M130.1 104.5 A12 8 -22 1 1 107.9 113.5 A12 8 -22 1 1 130.1 104.5Z",f:2},
      {p:"M77 69 L127 57",s:2,w:1.8}
    ]
  },
  {
    id: "sleep", name: "Sleep", rarity: "Common", weight: 100,
    colors: ["#7588ab", "#b7c6da", "#ece0ca"],
    description: "The recurring rest in which the body grows quiet and restores itself.",
    motif: [
      {p:"M45 79 V142 M155 106 V142 M45 131 H155",s:1,w:5},
      {p:"M48 98 Q48 88 59 88 H78 Q91 88 91 102 V113 H48Z",f:2,s:0,w:2},
      {p:"M90 102 Q118 91 145 108 Q155 115 155 131 H48 V113 H90Z",f:0,s:1,w:3},
      {p:"M99 111 Q126 104 145 115",s:1,w:2.5},
      {p:"M111 42 H137 L111 66 H137 M78 55 H94 L78 71 H94",s:2,w:3.5}
    ]
  },
  {
    id: "rhythm", name: "Rhythm", rarity: "Uncommon", weight: 50,
    colors: ["#b4836c", "#e4bc91", "#f1e1bb"],
    description: "A pattern of recurring beats, carrying movement and sound through time.",
    motif: [
      {p:"M59 84 Q100 67 141 84 V132 Q100 151 59 132Z",f:0,s:1,w:3},
      {p:"M59 84 A41 15 0 1 0 141 84 A41 15 0 1 0 59 84Z",f:2,s:1,w:3},
      {p:"M61 97 L74 137 L87 98 L100 139 L113 98 L126 137 L139 97",s:1,w:3},
      {p:"M52 39 L91 78 M148 39 L109 78",s:0,w:6},
      {p:"M98 40 V54 M47 67 L38 61 M153 67 L162 61",s:1,w:3}
    ]
  },
  {
    id: "identity", name: "Identity", rarity: "Rare", weight: 20,
    colors: ["#8678b6", "#b8b2da", "#e6d9ef"],
    description: "The qualities by which a self remains distinct, even as it changes.",
    motif: [
      {p:"M48 94 C48 27 151 29 152 94 Q153 123 143 147",s:0,w:4},
      {p:"M58 110 C45 42 143 31 143 94 Q143 122 133 152",s:1,w:4},
      {p:"M68 123 C59 99 62 54 100 54 C137 54 137 102 123 151",s:2,w:4},
      {p:"M78 135 C73 110 65 65 100 66 C129 67 127 109 112 151",s:1,w:4},
      {p:"M88 145 C82 121 75 77 100 77 C123 77 117 111 102 146",s:0,w:4},
      {p:"M97 132 Q85 87 100 88 Q113 89 100 119",s:2,w:4}
    ]
  },
  {
    id: "imagination", name: "Imagination", rarity: "Rare", weight: 20,
    colors: ["#a581bd", "#d9b4dc", "#f4d9a5"],
    description: "The mind's power to shape what is absent, impossible, or not yet conceived.",
    motif: [
      {p:"M42 122 L89 93 L103 104 L85 146 L77 124Z",f:0,s:1,w:3},
      {p:"M42 122 L77 124 L103 104 M77 124 L85 146",s:2,w:2},
      {p:"M89 93 Q76 64 57 55 Q94 55 112 81 Q131 55 153 60 Q141 82 131 95 L148 100 L128 107 Q109 132 85 146 L103 104Z",f:1,s:2,w:3},
      {p:"M112 81 L103 104 L128 91 M67 61 Q93 72 103 104",s:0,w:2.5},
      {p:"M146 39 L149 46 L156 49 L149 52 L146 59 L143 52 L136 49 L143 46Z M58 142 L61 148 L67 151 L61 154 L58 160 L55 154 L49 151 L55 148Z",f:2}
    ]
  }

];
