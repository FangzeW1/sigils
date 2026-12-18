// Each entry owns its stable ID, relative draw weight, 1–3 colors, description
// and distinctive motif. Add entries (or import more catalog modules) without
// changing the game UI or sampling algorithm. Coordinates use a 200 × 200 field.
// Motif paths use the browser's Path2D syntax; f = fill palette index, s = stroke.
import { seriesTwo } from "./catalog-series-02.js?v=polish-16";
import { seriesThree } from "./catalog-series-03.js?v=160-1";

export const emblems = [
  {
    id: "fire", name: "Fire", rarity: "Common", weight: 100,
    colors: ["#e95735", "#ffab4c", "#fff0ad"],
    description: "The spark that refuses to die, and the flame that changes everything it touches.",
    motif: [
      {p:"M102 38 C109 62 135 70 135 99 C135 125 120 145 99 148 C74 148 59 131 59 108 C59 88 78 76 78 59 C88 65 93 78 91 85 C105 73 108 57 102 38Z",f:0},
      {p:"M99 72 C107 92 122 103 118 121 C114 137 99 142 89 134 C73 123 79 110 87 101 C87 111 92 113 96 111 C101 101 101 87 99 72Z",f:1},
      {p:"M101 106 C103 117 110 123 105 131 C100 138 89 132 91 125 C93 119 97 117 101 106Z",f:2}
    ]
  },
  {
    id: "water", name: "Water", rarity: "Common", weight: 100,
    colors: ["#3478c2", "#67c9e4", "#d6f6ff"],
    description: "An endless current, yielding to every obstacle yet wearing even stone away.",
    motif: [
      {p:"M100 38 C91 64 57 91 57 115 A43 43 0 0 0 143 115 C143 91 109 64 100 38Z",f:0},
      {p:"M65 118 Q81 101 99 118 T135 118 Q130 135 116 142 Q82 157 65 118Z",f:1},
      {p:"M72 103 Q81 85 91 75",s:2,w:4},
      {p:"M67 120 Q83 107 100 120 T134 120",s:2,w:3}
    ]
  },
  {
    id: "earth", name: "Earth", rarity: "Common", weight: 100,
    colors: ["#997348", "#d4ac6e", "#efe0b6"],
    description: "The silent foundation beneath all things; enduring, patient, and unmoved.",
    motif: [
      {p:"M43 133 L84 68 L101 92 L119 57 L157 133 Z",f:0},
      {p:"M84 68 L100 93 L89 90 L80 99 L70 91 Z M119 57 L139 93 L124 86 L115 97 L105 85 Z",f:2},
      {p:"M43 133 H157 L145 143 H55Z",f:1},
      {p:"M55 121 L84 108 L103 125 L119 108 L145 121",s:1,w:3}
    ]
  },
  {
    id: "air", name: "Air", rarity: "Common", weight: 100,
    colors: ["#8daeb8", "#d8efee"],
    description: "The invisible traveler, forever passing through places it can never possess.",
    motif: [
      {p:"M48 80 H117 C141 80 142 50 120 50 C111 50 106 56 106 62",s:1,w:8},
      {p:"M40 100 H145 C161 100 163 122 148 125 C140 128 134 122 134 116",s:0,w:8},
      {p:"M58 121 H103 C125 121 125 150 103 150 C95 150 89 145 89 139",s:1,w:8},
      {p:"M49 65 H85 M53 137 H74",s:0,w:3}
    ]
  },
  {
    id: "electric", name: "Electric", rarity: "Uncommon", weight: 50,
    colors: ["#d9a62e", "#ffe25b", "#fdf8d2"],
    description: "A sudden connection between distant things, as brilliant as it is fleeting.",
    motif: [
      {p:"M116 37 L58 108 H96 L80 161 L144 86 H106 Z",f:0},
      {p:"M116 37 L75 101 H105 L92 135 L144 86 H106Z",f:1},
      {p:"M111 52 L81 96 H114",s:2,w:3},
      {p:"M54 63 L61 79 L46 82 M150 117 L138 128 L151 139",s:1,w:3}
    ]
  },
  {
    id: "ice", name: "Ice", rarity: "Uncommon", weight: 50,
    colors: ["#8fcbe8", "#d3f2ff", "#6b8bc5"],
    description: "A moment held in stillness, preserving its beauty until the thaw.",
    motif: Array.from({length:6},(_,i)=>[
      {p:"M100 99 L100 45 M100 71 L84 58 M100 71 L116 58 M100 85 L89 77 M100 85 L111 77",s:0,w:5,r:i*60},
      {p:"M100 43 L96 51 L100 57 L104 51Z",f:1,r:i*60}
    ]).flat().concat([{p:"M100 85 L113 92 L113 108 L100 115 L87 108 L87 92Z",f:2},{p:"M100 91 L108 100 L100 109 L92 100Z",f:1}])
  },
  {
    id: "nature", name: "Nature", rarity: "Uncommon", weight: 50,
    colors: ["#4c9a65", "#9ad47b", "#d5eb9a"],
    description: "A root finding its way through a crack, the quiet insistence of growth.",
    motif: [
      {p:"M99 143 Q82 115 66 82 Q91 79 100 112 Q112 88 139 62 Q143 99 116 118 Q105 130 99 143Z",f:0},
      {p:"M100 117 Q94 82 107 53 Q130 72 119 94 Q112 110 100 117Z",f:1},
      {p:"M100 143 Q102 112 111 87 M102 129 Q88 109 74 95 M104 130 Q118 112 132 84",s:2,w:3},
      {p:"M80 143 Q100 132 120 143",s:0,w:4}
    ]
  },
  {
    id: "metal", name: "Metal", rarity: "Uncommon", weight: 50,
    colors: ["#939ca9", "#dce1e6", "#646e80"],
    description: "Strength tempered by pressure, shaped by the hands that dare to bend it.",
    motif: [
      {p:"M100 39 L145 65 L145 135 L100 161 L55 135 L55 65Z",f:2},
      {p:"M100 45 L140 68 L100 92 L60 68Z",f:1},
      {p:"M60 74 L96 96 L96 152 L60 131Z",f:0},
      {p:"M104 96 L140 74 L140 131 L104 152Z",f:2},
      {p:"M100 65 L122 78 L122 122 L100 135 L78 122 L78 78Z",s:1,w:3},
      {p:"M100 65 V91 M100 109 V135",s:1,w:2}
    ]
  },
  {
    id: "life", name: "Life", rarity: "Mythic", weight: 8,
    colors: ["#dfb85b", "#b9e8a1", "#fff3c7"],
    description: "The first breath, the pulse of possibility, the beginning hidden in every ending.",
    motif: [
      {p:"M100 146 C100 125 58 108 58 78 C58 54 86 48 100 74 C114 48 142 54 142 78 C142 108 100 125 100 146Z",f:0},
      {p:"M100 129 C87 114 69 97 69 80 C69 65 89 64 100 86 C111 64 131 65 131 80 C131 97 113 114 100 129Z",f:1},
      {p:"M100 94 L104 101 L112 105 L104 109 L100 117 L96 109 L88 105 L96 101Z",f:2},
      {p:"M100 35 V48 M60 44 L68 55 M140 44 L132 55 M46 102 L59 101 M154 102 L141 101",s:2,w:3}
    ]
  },
  {
    id: "death", name: "Death", rarity: "Mythic", weight: 8,
    colors: ["#8c76b0", "#ded2ee", "#594467"],
    description: "The last door, the final silence, and the space left for something new.",
    motif: [
      {p:"M100 39 L146 100 L100 161 L54 100Z",f:2},
      {p:"M100 49 L135 100 L100 151 L65 100Z",s:0,w:2},
      {p:"M85 61 C64 86 83 118 112 115 C124 113 133 104 137 95 C136 122 119 140 100 138 C71 135 60 112 68 91 C73 76 80 67 85 61Z",f:1},
      {p:"M113 70 L118 81 L129 86 L118 91 L113 102 L108 91 L97 86 L108 81Z",f:0},
      {p:"M100 36 V46 M100 154 V164",s:1,w:3}
    ]
  },
  ...seriesTwo,
  { id: "unclassified", name: "", rarity: "Unclassified", weight: 2,
    colors: ["#a9a3c6", "#b8d9cf", "#ead5b9"],
    description: "Every attempt to describe it describes something else.",
    motif: [], animated: true },
  ...seriesThree
];
