<template>
  <!-- Illustration d'un arbre Filiayla (dessin, pas une capture) -->
  <svg viewBox="0 0 640 400" role="img" aria-label="Illustration d’un arbre généalogique dans Filiayla" class="h-full w-full">
    <rect width="640" height="400" fill="#eef5f2" />
    <rect x="0" y="0" width="640" height="44" fill="#ffffff" />
    <rect x="20" y="14" width="16" height="16" rx="4" fill="#2f6f5e" />
    <text x="46" y="27" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#1f3d35">Filiayla</text>
    <rect x="430" y="12" width="190" height="20" rx="10" fill="#eef2f1" />
    <text x="444" y="26" font-family="system-ui, sans-serif" font-size="11" fill="#7a8b86">Rechercher une personne…</text>

    <g stroke="#2f6f5e" stroke-width="2" fill="none" opacity="0.55">
      <path d="M320 128 V160 H170 V196" /><path d="M320 160 H470 V196" />
      <path d="M170 248 V280 H100 V312" /><path d="M170 280 H240 V312" />
      <path d="M470 248 V280 H400 V312" /><path d="M470 280 H540 V312" />
    </g>

    <g font-family="system-ui, sans-serif" text-anchor="middle">
      <g v-for="n in nodes" :key="n.x + '-' + n.y">
        <rect :x="n.x - 62" :y="n.y" width="124" height="52" rx="10" fill="#ffffff" stroke="#cfe2db" />
        <rect :x="n.x - 62" :y="n.y" width="6" height="52" rx="3" :fill="n.c" />
        <text :x="n.x + 3" :y="n.y + 22" font-size="13" font-weight="600" fill="#1f3d35">{{ n.name }}</text>
        <text :x="n.x + 3" :y="n.y + 39" font-size="11" fill="#6b7f79">{{ n.alt }}</text>
      </g>
    </g>
  </svg>
</template>

<script setup>
const nodes = [
  { x: 320, y: 76, name: 'Youssef', alt: 'يوسف · 1931', c: '#2f6f5e' },
  { x: 170, y: 196, name: 'Amina', alt: 'آمنة · 1958', c: '#c58b2b' },
  { x: 470, y: 196, name: 'Karim', alt: 'كريم · 1961', c: '#2f6f5e' },
  { x: 100, y: 312, name: 'Sara', alt: 'سارة · 1986', c: '#c58b2b' },
  { x: 240, y: 312, name: 'Nadir', alt: 'نذير · 1989', c: '#c58b2b' },
  { x: 400, y: 312, name: 'Lina', alt: 'لينا · 1992', c: '#2f6f5e' },
  { x: 540, y: 312, name: 'Adam', alt: 'آدم · 1995', c: '#2f6f5e' },
]
</script>
