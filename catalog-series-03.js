// Series III: sensations, bonds, discovery, and living processes.
// The motifs use the same original 200 × 200 vector field as the earlier series.
function fractalTriangles(a,b,c,depth){
  if(!depth)return [{p:`M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${c[0]} ${c[1]}Z`,f:1,s:2,w:1.4}];
  const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
  const ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);
  return [...fractalTriangles(a,ab,ca,depth-1),...fractalTriangles(ab,b,bc,depth-1),...fractalTriangles(ca,bc,c,depth-1)];
}

export const seriesThree = [
  {
    id: "humor", name: "Humor", rarity: "Uncommon", weight: 50, family: "Emotional",
    colors: ["#a85b87", "#e6b66c", "#fff0bb"],
    description: "The playful recognition of the unexpected, finding laughter where solemnity might have stood.",
    motif: [
      {p:"M62 111 C44 91 40 70 49 57 Q61 40 79 58 L100 83 Q98 49 115 40 Q131 31 142 53 Q151 72 144 94 Q161 77 163 94 Q165 112 143 127 L133 140 H67Z",f:0,s:1,w:3},
      {p:"M100 83 Q98 49 115 40 Q131 31 142 53 Q151 72 144 94 L117 121 H87Z",f:1},
      {p:"M62 111 Q79 122 100 113 Q121 122 143 111 L133 136 Q100 148 67 136Z",f:1,s:2,w:2},
      {p:"M68 127 Q100 137 132 127",s:0,w:3},
      {p:"M49 49 A8 8 0 1 1 48.99 49Z M123 31 A8 8 0 1 1 122.99 31Z M161 85 A7 7 0 1 1 160.99 85Z",f:2,s:1,w:2},
      {p:"M85 152 Q100 162 115 152",s:2,w:3}
    ]
  },
  {
    id: "loyalty", name: "Loyalty", rarity: "Uncommon", weight: 50, family: "Emotional",
    colors: ["#64869d", "#b7cbd2", "#e7c58a"],
    description: "A bond kept not merely because it is easy, but because one has chosen to stand by it.",
    motif: [
      {p:"M100 40 A13 13 0 1 1 99.99 40Z",s:2,w:6},
      {p:"M100 65 V146 M72 82 H128",s:0,w:12},
      {p:"M100 65 V146 M72 82 H128",s:1,w:6},
      {p:"M49 111 Q48 144 100 154 Q152 144 151 111",s:0,w:12},
      {p:"M49 111 Q48 144 100 154 Q152 144 151 111",s:1,w:6},
      {p:"M49 103 L33 124 L49 119 L62 125Z M151 103 L167 124 L151 119 L138 125Z",f:2},
      {p:"M100 124 L105 134 L115 139 L105 144 L100 154 L95 144 L85 139 L95 134Z",f:2}
    ]
  },
  {
    id: "unknown", name: "Unknown", rarity: "Mythic", weight: 8, family: "Ethereal",
    colors: ["#626487", "#9b92ce", "#f5dfae"],
    description: "What lies beyond our present knowledge, hidden for now but still waiting to be discovered.",
    motif: [
      {p:"M57 153 V84 A43 43 0 0 1 143 84 V153Z",f:0,s:1,w:4},
      {p:"M66 147 V84 A34 34 0 0 1 134 84 V147Z",f:2},
      {p:"M66 147 V84 Q66 59 100 50 L112 133Z",f:0,s:1,w:2.5},
      {p:"M72 84 Q72 66 91 59 L100 133 L72 143Z",s:1,w:2.5},
      {p:"M134 84 V147 H112 L112 133Z",f:1},
      {p:"M108 133 L134 147 L154 160 H46 L66 147Z",f:2},
      {p:"M57 153 H43 M143 153 H157",s:1,w:3},
      {p:"M121 87 L125 98 L136 102 L125 106 L121 117 L117 106 L106 102 L117 98Z",f:2,s:1,w:1.5},
      {p:"M100 31 V39 M47 52 L53 58 M153 52 L147 58",s:2,w:2.5}
    ]
  },
  {
    id: "fractal", name: "Fractal", rarity: "Epic", weight: 12, family: "Conceptual",
    colors: ["#427e9a", "#85c7cb", "#e9e7b5"],
    description: "A pattern whose smaller parts echo its larger form, unfolding through repeated scales.",
    motif: [
      {p:"M100 36 L162 143 H38Z",f:0,s:2,w:2.5},
      ...fractalTriangles([100,41],[156,138],[44,138],3),
      {p:"M100 89.5 L128 138 M100 89.5 L72 138 M72 89.5 H128",s:0,w:1.8},
      {p:"M100 24 L104 30 L100 36 L96 30Z M32 143 L38 147 L32 151 L26 147Z M168 143 L174 147 L168 151 L162 147Z",f:2}
    ]
  },
  {
    id: "sweet", name: "Sweet", rarity: "Common", weight: 100, family: "Living",
    colors: ["#bd648f", "#efa1bd", "#fff1c6"],
    description: "The gentle pleasure sensed in sugar and ripe fruit, a taste that draws us toward delight.",
    motif: [
      {p:"M66 89 L40 70 L39 130 L66 111Z M134 89 L160 70 L161 130 L134 111Z",f:0,s:1,w:3},
      {p:"M43 89 L62 100 L43 112 M157 89 L138 100 L157 112",s:2,w:2.5},
      {p:"M100 61 A39 39 0 1 1 99.99 61Z",f:0,s:2,w:3},
      {p:"M100 66 A34 34 0 1 1 99.99 66Z",f:1},
      {p:"M100 79 C119 72 130 94 119 108 C106 126 77 116 78 96 C79 77 100 72 111 85 C120 97 109 109 98 104 C90 100 92 91 100 91",s:2,w:5},
      {p:"M74 53 L80 45 M126 147 L120 155",s:1,w:3}
    ]
  },
  {
    id: "sour", name: "Sour", rarity: "Common", weight: 100, family: "Living",
    colors: ["#b2a136", "#f1d75c", "#fff2b1"],
    description: "The sharp, puckering taste that wakes the senses in a single bright instant.",
    motif: [
      {p:"M100 48 A52 52 0 1 1 99.99 48Z",f:0,s:1,w:3},
      {p:"M100 56 A44 44 0 1 1 99.99 56Z",f:2},
      ...Array.from({length:8},(_,i)=>({p:"M100 94 L86 64 Q100 58 114 64Z",f:1,s:0,w:1.5,r:i*45})),
      {p:"M100 94 A6 6 0 1 1 99.99 94Z",f:2},
      {p:"M45 55 L38 47 M155 55 L162 47 M45 145 L38 153 M155 145 L162 153",s:2,w:3}
    ]
  },
  {
    id: "bitter", name: "Bitter", rarity: "Common", weight: 100, family: "Living",
    colors: ["#785346", "#b17f5e", "#e4c4a1"],
    description: "The dry, lingering taste of dark coffee and herbs, sometimes unpleasant and sometimes worth savoring.",
    motif: [
      {p:"M63 48 C43 65 43 105 62 116 C82 128 105 112 110 86 C115 61 88 31 63 48Z",f:0,s:1,w:3,r:-20},
      {p:"M75 49 C98 61 67 77 83 92 Q92 102 81 115",s:2,w:3,r:-20},
      {p:"M64 58 Q49 84 65 101",s:1,w:3,r:-20},
      {p:"M109 87 C89 102 88 139 111 152 C134 165 157 145 157 117 C157 92 132 72 109 87Z",f:0,s:1,w:3,r:18},
      {p:"M126 86 C143 102 113 118 132 137 Q140 144 131 152",s:2,w:3,r:18},
      {p:"M112 96 Q96 120 113 138",s:1,w:3,r:18}
    ]
  },
  {
    id: "spice", name: "Spice", rarity: "Common", weight: 100, family: "Living",
    colors: ["#c74e42", "#f28c53", "#efda87"],
    description: "The warming, tingling bite of pungency, a sensation that lingers long after the first taste.",
    motif: [
      {p:"M125 59 Q144 62 145 83 C147 119 117 149 49 153 Q74 133 85 103 C94 77 105 59 125 59Z",f:0,s:1,w:3},
      {p:"M111 67 Q126 65 133 78 Q135 106 110 127 Q96 138 73 145 Q98 124 103 98Z",f:1},
      {p:"M124 61 Q119 42 139 35",s:2,w:6},
      {p:"M114 63 Q121 52 132 59 L140 65 Q126 73 114 63Z",f:2},
      {p:"M109 79 Q103 87 100 99",s:2,w:3},
      {p:"M55 61 L60 48 M67 73 L78 65 M43 82 L35 70",s:1,w:3}
    ]
  },
  {
    id: "breath", name: "Breath", rarity: "Common", weight: 100, family: "Living",
    colors: ["#799eab", "#b5d9d9", "#e9f5e8"],
    description: "The quiet exchange of air that sustains living bodies, each inhalation followed by a release.",
    motif: [
      {p:"M90 64 C82 52 70 57 55 83 C37 115 38 144 61 151 Q83 157 91 140Z",f:0,s:1,w:3},
      {p:"M110 64 C118 52 130 57 145 83 C163 115 162 144 139 151 Q117 157 109 140Z",f:0,s:1,w:3},
      {p:"M100 38 V85 M100 85 Q85 90 74 110 M100 85 Q115 90 126 110",s:1,w:7},
      {p:"M74 110 L60 121 M74 110 L75 133 M126 110 L140 121 M126 110 L125 133",s:2,w:3},
      {p:"M54 115 Q48 136 61 142 M146 115 Q152 136 139 142",s:1,w:3},
      {p:"M100 35 V47 M93 49 H107 M93 61 H107 M93 73 H107",s:2,w:2.5}
    ]
  },
  {
    id: "healing", name: "Healing", rarity: "Rare", weight: 20, family: "Living",
    colors: ["#729b79", "#c5d9a2", "#fff0c4"],
    description: "The gradual mending of what has been wounded, restoring what damage once took away.",
    motif: [
      {p:"M87 42 Q87 34 96 34 H104 Q113 34 113 42 V158 Q113 166 104 166 H96 Q87 166 87 158Z",f:0,s:1,w:3,r:45},
      {p:"M87 42 Q87 34 96 34 H104 Q113 34 113 42 V158 Q113 166 104 166 H96 Q87 166 87 158Z",f:1,s:2,w:3,r:-45},
      {p:"M87 81 H113 V119 H87Z",f:2,s:0,w:1.5,r:-45},
      {p:"M95 48 H105 M95 59 H105 M95 70 H105 M95 130 H105 M95 141 H105 M95 152 H105",s:0,w:2.8,r:-45},
      {p:"M100 87 L104 96 L113 100 L104 104 L100 113 L96 104 L87 100 L96 96Z",f:0},
      {p:"M100 36 V48 M94 42 H106 M100 152 V164 M94 158 H106 M36 100 H48 M42 94 V106 M152 100 H164 M158 94 V106",s:2,w:2.5}
    ]
  }
];
