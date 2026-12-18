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
      {p:"M62 124 C61 103 49 89 35 96 Q43 63 65 62 Q87 60 100 96 Q113 60 135 62 Q157 63 165 96 C151 89 139 103 138 124Z",f:0,s:1,w:3},
      {p:"M79 124 Q82 79 100 40 Q119 79 121 124Z",f:1,s:2,w:2},
      {p:"M51 85 Q69 77 82 100 M149 85 Q131 77 118 100",s:1,w:2.5},
      {p:"M62 121 Q100 130 138 121 L134 141 Q100 151 66 141Z",f:0,s:2,w:3},
      {p:"M67 132 Q100 141 133 132",s:1,w:3},
      {p:"M35 90 A7 7 0 1 1 34.99 90Z M100 33 A7 7 0 1 1 99.99 33Z M165 90 A7 7 0 1 1 164.99 90Z",f:2,s:1,w:2}
    ]
  },
  {
    id: "loyalty", name: "Loyalty", rarity: "Uncommon", weight: 50, family: "Emotional",
    colors: ["#64869d", "#b7cbd2", "#e7c58a"],
    description: "A bond kept not merely because it is easy, but because one has chosen to stand by it.",
    motif: [
      {p:"M100 37 A12 12 0 1 1 99.99 37Z",s:2,w:6},
      {p:"M94 61 H106 V78 H126 Q130 78 130 84 Q130 90 126 90 H106 V143 Q138 137 144 120 L134 123 L151 103 L165 126 L155 123 Q150 151 100 159 Q50 151 45 123 L35 126 L49 103 L66 123 L56 120 Q62 137 94 143 V90 H74 Q70 90 70 84 Q70 78 74 78 H94Z",f:0,s:1,w:3},
      {p:"M100 64 V151 M76 84 H124 M53 121 Q59 144 100 151 Q141 144 147 121",s:1,w:3},
      {p:"M49 103 L35 126 L45 123 L53 116 L66 123Z M151 103 L134 123 L147 116 L155 123 L165 126Z",f:2},
      {p:"M100 134 L104 142 L112 146 L104 150 L100 158 L96 150 L88 146 L96 142Z",f:2}
    ]
  },
  {
    id: "unknown", name: "Unknown", rarity: "Mythic", weight: 8, family: "Ethereal",
    colors: ["#626487", "#9b92ce", "#f5dfae"],
    description: "What lies beyond our present knowledge, hidden for now but still waiting to be discovered.",
    motif: [
      {p:"M59 46 H141 V147 H59Z",f:0,s:1,w:4},
      {p:"M68 55 H132 V142 H68Z",f:2},
      {p:"M68 55 H73 V142 H68Z M127 55 H132 V142 H127Z",f:1},
      {p:"M104 142 H132 L151 158 H103Z",f:2},
      {p:"M68 55 L104 70 V159 L68 142Z",f:0,s:1,w:3},
      {p:"M75 66 L96 75 V109 L75 101Z M75 109 L96 117 V148 L75 138Z",s:1,w:2.4},
      {p:"M97 113 A3 3 0 1 1 96.99 113Z",f:2},
      {p:"M117 83 L120 94 L129 97 L120 100 L117 111 L114 100 L105 97 L114 94Z",f:1},
      {p:"M59 147 H49 M141 147 H151 M59 46 H141",s:1,w:3},
      {p:"M115 35 V28 M143 39 L149 33 M151 64 H159",s:2,w:2.5}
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
      {p:Array.from({length:121},(_,i)=>{const t=i/120,a=-Math.PI/2+t*Math.PI*4,r=27-25*t;return (i?"L":"M")+(100+r*Math.cos(a)).toFixed(2)+" "+(100+r*Math.sin(a)).toFixed(2)}).join(" "),s:2,w:4.5},
      {p:"M74 53 L80 45 M126 147 L120 155",s:1,w:3}
    ]
  },
  {
    id: "sour", name: "Sour", rarity: "Common", weight: 100, family: "Living",
    colors: ["#b2a136", "#f1d75c", "#fff2b1"],
    description: "The sharp, puckering taste that wakes the senses in a single bright instant.",
    motif: [
      {p:"M40 100 Q38 91 46 85 C48 59 76 43 101 55 Q108 52 115 56 L119 65 C133 84 119 113 95 125 Q71 137 51 113 Q43 111 40 100Z",f:1,s:0,w:3},
      {p:"M53 84 Q65 62 87 63",s:2,w:4},
      {p:"M107 56 Q112 40 134 39 Q128 56 107 56Z",f:0,s:1,w:2},
      {p:"M116 70 A43 43 0 1 1 115.99 70Z",f:0,s:1,w:3},
      {p:"M116 75 A38 38 0 1 1 115.99 75Z",f:2},
      ...Array.from({length:8},(_,i)=>{const a=i*Math.PI/4-Math.PI/2,pt=(r,t)=>[+(116+r*Math.cos(t)).toFixed(2),+(113+r*Math.sin(t)).toFixed(2)].join(" ");return {p:"M"+pt(5,a)+" L"+pt(33,a-.33)+" A33 33 0 0 1 "+pt(33,a+.33)+"Z",f:1,s:0,w:1.2}}),
      {p:"M116 109 A4 4 0 1 1 115.99 109Z",f:2}
    ]
  },
  {
    id: "bitter", name: "Bitter", rarity: "Common", weight: 100, family: "Living",
    colors: ["#785346", "#b17f5e", "#e4c4a1"],
    description: "The dry, lingering taste of dark coffee and herbs, sometimes unpleasant and sometimes worth savoring.",
    motif: [
      {p:"M64 48 C44 65 44 105 63 116 C83 128 106 112 111 86 C116 61 89 31 64 48Z",f:0,s:1,w:3,r:-20},
      {p:"M76 49 C99 61 68 77 84 92 Q93 102 82 115",s:2,w:3,r:-20},
      {p:"M65 58 Q50 84 66 101",s:1,w:3,r:-20},
      {p:"M103 84 C83 99 82 136 105 149 C128 162 151 142 151 114 C151 89 126 69 103 84Z",f:0,s:1,w:3,r:18},
      {p:"M120 83 C137 99 107 115 126 134 Q134 141 125 149",s:2,w:3,r:18},
      {p:"M106 93 Q90 117 107 135",s:1,w:3,r:18}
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
      {p:"M68 66 L73 53 M80 79 L91 71 M56 87 L48 75",s:1,w:3}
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
