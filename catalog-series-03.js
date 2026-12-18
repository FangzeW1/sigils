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
      {p:"M51 85 Q64 77 76 90 M149 85 Q136 77 124 90",s:1,w:2.5},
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
      {p:"M100 36 L162 143 H38Z",f:0},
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
      {p:"M71.35 45.35 C51.35 62.35 51.35 102.35 70.35 113.35 C90.35 125.35 113.35 109.35 118.35 83.35 C123.35 58.35 96.35 28.35 71.35 45.35Z",f:0,s:1,w:3,r:-20},
      {p:"M83.35 46.35 C106.35 58.35 75.35 74.35 91.35 89.35 Q100.35 99.35 89.35 112.35",s:2,w:3,r:-20},
      {p:"M72.35 55.35 Q57.35 81.35 73.35 98.35",s:1,w:3,r:-20},
      {p:"M107.16 77.39 C87.16 92.39 86.16 129.39 109.16 142.39 C132.16 155.39 155.16 135.39 155.16 107.39 C155.16 82.39 130.16 62.39 107.16 77.39Z",f:0,s:1,w:3,r:18},
      {p:"M124.16 76.39 C141.16 92.39 111.16 108.39 130.16 127.39 Q138.16 134.39 129.16 142.39",s:2,w:3,r:18},
      {p:"M110.16 86.39 Q94.16 110.39 111.16 128.39",s:1,w:3,r:18},
      {p:"M129 48 A3 3 0 1 1 128.99 48Z M141 60 A2.5 2.5 0 1 1 140.99 60Z M149 74 A1.75 1.75 0 1 1 148.99 74Z",f:1},
      {p:"M71 146 A3 3 0 1 1 70.99 146Z M59 135 A2.5 2.5 0 1 1 58.99 135Z M51 121 A1.75 1.75 0 1 1 50.99 121Z",f:1}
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
      {p:"M71 57 L74 64 L81 67 L74 70 L71 77 L68 70 L61 67 L68 64Z M143 128 L146 134 L152 137 L146 140 L143 146 L140 140 L134 137 L140 134Z",f:1},
      {p:"M85 48 A2.5 2.5 0 1 1 84.99 48Z M55 83 A2.5 2.5 0 1 1 54.99 83Z M155 120 A2.5 2.5 0 1 1 154.99 120Z M127 151 A2.5 2.5 0 1 1 126.99 151Z",f:2}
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
  },
  {
    id: "bone", name: "Bone", rarity: "Common", weight: 100, family: "Living",
    colors: ["#a89d88", "#dfd4b9", "#faf0d8"],
    description: "The rigid framework beneath living flesh, giving the body its shape, support, and protection.",
    motif: [
      {p:"M60 86 C53 72 38 73 34 84 Q29 96 39 100 Q29 104 34 116 C38 127 53 128 60 114 Q65 110 75 110 H125 Q135 110 140 114 C147 128 162 127 166 116 Q171 104 161 100 Q171 96 166 84 C162 73 147 72 140 86 Q135 90 125 90 H75 Q65 90 60 86Z",f:1,s:0,w:3,r:45},
      {p:"M39 100 Q31 108 37 116 Q45 124 54 116 Q62 105 75 104 H125 Q138 105 146 116 Q155 124 163 116 Q169 108 161 100 Q169 104 166 116 C162 127 147 128 140 114 Q135 110 125 110 H75 Q65 110 60 114 C53 128 38 127 34 116 Q29 104 39 100Z",f:0,r:45},
      {p:"M42 86 Q49 79 55 88 M66 95 Q71 94 78 94 H122 Q129 94 134 95 M145 88 Q151 79 158 86",s:2,w:3,r:45}
    ]
  },
  {
    id: "purity", name: "Purity", rarity: "Rare", weight: 20, family: "Conceptual",
    colors: ["#88a9b1", "#dce9e3", "#fff7df"],
    description: "The state of remaining free from contamination or alteration, untouched by what would taint its nature.",
    motif: [
      {p:"M52 150 Q64 99 104 64 Q129 42 152 37 Q151 63 132 95 L113 98 L123 103 Q106 126 80 134 L84 123 L71 141Z",f:1,s:0,w:3},
      {p:"M60 142 Q90 89 152 37 Q143 65 111 99 Q90 121 71 141Z",f:2},
      {p:"M50 156 Q85 103 137 52",s:0,w:3.2},
      {p:"M83 111 L69 112 M96 95 L81 95 M110 80 L97 80 M115 98 L108 112 M128 82 L124 93",s:0,w:2.2},
      {p:"M55 45 L59 57 L71 61 L59 65 L55 77 L51 65 L39 61 L51 57Z M143 118 L146 127 L155 130 L146 133 L143 142 L140 133 L131 130 L140 127Z",f:2}
    ]
  },
  {
    id: "normalcy", name: "Normalcy", rarity: "Common", weight: 100, family: "Conceptual",
    colors: ["#80908e", "#adbbb0", "#e3dcca"],
    description: "The familiar baseline of everyday life, where things fall within the range of what is ordinarily expected.",
    motif: [
      {p:"M42 137 H158",s:0,w:3},
      {p:"M42 130 C59 130 66 127 76 109 C86 91 87 62 100 62 C113 62 114 91 124 109 C134 127 141 130 158 130",s:1,w:4},
      {p:"M81 137 V97 C88 80 90 62 100 62 C110 62 112 80 119 97 V137Z",f:0},
      {p:"M42 130 C59 130 66 127 76 109 C86 91 87 62 100 62 C113 62 114 91 124 109 C134 127 141 130 158 130",s:2,w:3},
      {p:"M81 137 V145 M100 137 V148 M119 137 V145",s:1,w:2.5},
      {p:"M100 82 V88 M100 94 V100 M100 106 V112 M100 118 V124",s:2,w:2}
    ]
  },
  {
    id: "force", name: "Force", rarity: "Epic", weight: 12, family: "Cosmic",
    colors: ["#698fae", "#b4d1df", "#f3d7a0"],
    description: "An interaction that changes or seeks to change the motion or shape of what it acts upon.",
    motif: [
      // A faceted directional sigil, trailed by two curved pressure fronts.
      {p:"M49 112 Q66 139 100 143 Q134 139 151 112",s:0,w:5},
      {p:"M49 112 Q66 139 100 143 Q134 139 151 112",s:1,w:2.2},
      {p:"M70 148 Q100 167 130 148",s:0,w:3},
      {p:"M100 36 L139 91 L115 82 L115 112 L100 130 L85 112 V82 L61 91Z",f:0,s:1,w:2.8},
      {p:"M100 36 L139 91 L115 82 L100 65 L85 82 L61 91Z",f:2,s:1,w:2},
      {p:"M100 65 L115 82 V112 L100 130Z",f:1},
      {p:"M100 65 V124",s:2,w:2.3},
      {p:"M48 89 L56 98 M152 89 L144 98",s:2,w:3}
    ]
  },
  {
    id: "information", name: "Information", rarity: "Epic", weight: 12, family: "Conceptual",
    colors: ["#538f89", "#9ad8bf", "#f0eac7"],
    description: "The distinctions and patterns that can be encoded, transmitted, and used to reduce uncertainty.",
    motif: [
      {p:"M57 43 H143 V157 H57Z",f:0,s:1,w:3},
      {p:"M65 51 H135 V149 H65Z",s:1,w:2},
      ...[0,1,2,3,4].flatMap((row)=>[0,1,2].map((col)=>{
        const x=80+20*col,y=64+18*row;
        return [[1,0,1],[0,1,0],[1,1,0],[0,0,1],[1,0,1]][row][col]?{p:`M${x-3} ${y} H${x+3}`,s:2,w:4}:{p:`M${x} ${y-4} A4 4 0 1 1 ${x-.01} ${y-4}Z`,s:1,w:2};
      })),
      {p:"M42 60 V140 M158 60 V140",s:0,w:2.5},
      {p:"M42 71 V78 M42 96 V103 M42 121 V128 M158 71 V78 M158 96 V103 M158 121 V128",s:2,w:3}
    ]
  },
  {
    id: "plasma", name: "Plasma", rarity: "Rare", weight: 20, family: "Material",
    colors: ["#8b57ac", "#cf8ee5", "#f9d6ef"],
    description: "Matter energized into a state of free electrons and ions, alive with collective electric motion.",
    motif: [
      {p:"M43 119 C56 105 49 88 68 74 C87 60 105 77 117 58 Q128 40 154 48 Q136 59 142 75 C150 96 126 102 124 119 C122 137 98 142 83 136 Q62 128 43 144 Q53 129 43 119Z",f:0,s:1,w:2.5},
      {p:"M52 120 C72 117 67 92 84 83 C99 75 114 91 126 72 Q133 62 132 56 Q149 68 138 83 C123 104 107 98 103 115 Q99 135 72 131 Q62 131 52 139 Q59 128 52 120Z",f:1},
      {p:"M64 119 C82 111 75 98 93 94 C109 90 123 94 131 78",s:2,w:4},
      {p:"M71 73 Q81 56 105 57 M110 145 Q130 143 140 126",s:1,w:3},
      {p:"M52 54 V66 M46 60 H58 M146 119 H160 M87 151 V161 M82 156 H92",s:2,w:2.5},
      {p:"M45 94 A3 3 0 1 1 44.99 94Z M148 97 A3 3 0 1 1 147.99 97Z M111 41 A2.5 2.5 0 1 1 110.99 41Z",f:2}
    ]
  },
  {
    id: "singularity", name: "Singularity", rarity: "Mythic", weight: 8, family: "Cosmic",
    colors: ["#58638f", "#a6a4e0", "#f1d8aa"],
    description: "A limit where familiar mathematical descriptions break down, as if an entire geometry were drawn into a point.",
    motif: [
      {p:"M42 59 C49 96 73 123 94 149 L100 158 L106 149 C127 123 151 96 158 59",f:0,s:1,w:3},
      {p:"M42 59 A58 20 0 1 0 158 59 A58 20 0 1 0 42 59Z",f:0,s:1,w:3},
      {p:"M50 80 Q100 107 150 80 M62 100 Q100 121 138 100 M76 119 Q100 132 124 119 M89 139 Q100 146 111 139",s:1,w:2.5},
      {p:"M67 76 Q75 105 100 154 M133 76 Q125 105 100 154 M100 79 V154",s:1,w:2},
      {p:"M75 58 A25 8 0 1 0 125 58 A25 8 0 1 0 75 58Z",s:2,w:2},
      {p:"M100 145 L104 154 L113 158 L104 162 L100 171 L96 162 L87 158 L96 154Z",f:2}
    ]
  },
  {
    id: "metamorphosis", name: "Metamorphosis", rarity: "Epic", weight: 12, family: "Living",
    colors: ["#7f9e69", "#edb878", "#f8e6b4"],
    description: "A transformation through which a living being abandons one bodily form and emerges in another.",
    motif: [
      {p:"M96 89 C85 62 58 47 44 57 C36 66 44 85 56 99 Q69 111 88 105 C71 109 60 119 65 132 Q72 145 89 132 L98 112Z M104 89 C115 62 142 47 156 57 C164 66 156 85 144 99 Q131 111 112 105 C129 109 140 119 135 132 Q128 145 111 132 L102 112Z",f:0,s:1,w:3},
      {p:"M91 88 Q72 57 51 63 Q46 67 52 81 Q63 101 88 99Z M109 88 Q128 57 149 63 Q154 67 148 81 Q137 101 112 99Z",f:1},
      {p:"M91 111 Q71 116 73 127 Q77 138 91 119Z M109 111 Q129 116 127 127 Q123 138 109 119Z",f:1},
      {p:"M55 70 Q70 77 88 96 M145 70 Q130 77 112 96",s:2,w:2},
      {p:"M100 84 V121 M100 81 Q95 71 87 68 M100 81 Q105 71 113 68",s:2,w:3},
      {p:"M100 130 Q92 138 94 148 Q96 157 100 161 Q104 157 106 148 Q108 138 100 130Z",f:1,s:0,w:2},
      {p:"M96 145 Q100 141 104 145 M96 151 Q100 147 104 151",s:2,w:1.8},
      {p:"M100 42 L103 49 L110 52 L103 55 L100 62 L97 55 L90 52 L97 49Z",f:2}
    ]
  },
  {
    id: "symbiosis", name: "Symbiosis", rarity: "Uncommon", weight: 50, family: "Living",
    colors: ["#659b78", "#deb264", "#f5e6b2"],
    description: "A close and enduring association between different living organisms, shaping the lives of both.",
    motif: [
      {p:"M71 151 V98 Q71 91 70 85",s:0,w:5},
      {p:"M70 131 Q52 114 43 124 Q49 137 70 131Z M72 119 Q86 106 97 115 Q90 129 72 119Z",f:0,s:2,w:1.5},
      {p:Array.from({length:121},(_,i)=>{const a=-Math.PI/2+i*Math.PI/60,r=23+5*Math.cos(5*(a+Math.PI/2));return (i?"L":"M")+(70+r*Math.cos(a)).toFixed(2)+" "+(75+r*Math.sin(a)).toFixed(2)}).join(" ")+"Z",f:1,s:2,w:2.5},
      {p:"M70 63 A12 12 0 1 1 69.99 63Z",f:0,s:2,w:2},
      {p:"M126 82 Q105 65 113 54 Q121 42 132 60 Q135 68 135 80 M135 80 Q137 56 150 56 Q161 58 154 70 Q149 80 141 83",f:2,s:0,w:2},
      {p:"M117 81 Q132 72 147 80 Q154 84 159 95 Q153 106 142 108 Q128 113 117 102Z",f:1,s:2,w:2.5},
      {p:"M132 77 Q125 94 131 109 M145 79 Q139 95 144 107",s:0,w:5},
      {p:"M113 82 A12 12 0 1 1 112.99 82Z",f:0,s:2,w:2},
      {p:"M108 92 A2.5 2.5 0 1 1 107.99 92Z",f:2},
      {p:"M106 84 Q102 79 99 82 M113 83 Q112 76 109 74",s:0,w:2},
      {p:"M129 129 A2.3 2.3 0 1 1 128.99 129Z M138 124 A1.8 1.8 0 1 1 137.99 124Z",f:1}
    ]
  },
  {
    id: "instinct", name: "Instinct", rarity: "Uncommon", weight: 50, family: "Living",
    colors: ["#987b65", "#d8b68a", "#f5e5c6"],
    description: "An innate impulse that guides living creatures before learned knowledge or conscious reasoning.",
    motif: [
      {p:"M56 121 Q58 107 73 100 Q85 91 90 83 Q100 75 110 83 Q115 91 127 100 Q142 107 144 121 Q149 140 137 147 Q128 153 115 145 Q107 140 100 145 Q93 140 85 145 Q72 153 63 147 Q51 140 56 121Z",f:0,s:1,w:3},
      {p:"M55 75 C45 73 41 84 46 94 Q51 107 60 102 Q70 97 65 86 Q62 78 55 75Z  M76 54 C66 54 64 64 68 75 Q72 87 81 83 Q90 79 87 67 Q84 56 76 54Z  M100 41 C88 41 88 54 91 64 Q94 72 100 72 Q106 72 109 64 C112 54 112 41 100 41Z  M124 54 C134 54 136 64 132 75 Q128 87 119 83 Q110 79 113 67 Q116 56 124 54Z  M145 75 C155 73 159 84 154 94 Q149 107 140 102 Q130 97 135 86 Q138 78 145 75Z",f:0,s:1,w:3},
      {p:"M100 96 L118 123 L100 115 L82 123Z",f:2},
      {p:"M100 115 V133",s:2,w:3},
      {p:"M61 125 Q62 136 72 140 M139 125 Q138 136 128 140",s:1,w:2}
    ]
  }
];
