<template>
  <a href="#contenu" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:px-3 focus:py-2 focus:rounded">
    Aller au contenu
  </a>

  <!-- Barre de navigation -->
  <header class="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
      <a href="#top" class="text-lg font-extrabold tracking-tight text-white">Naval<span class="text-accent">North</span></a>

      <nav aria-label="Navigation principale" class="hidden md:block">
        <ul class="flex items-center gap-8 text-sm font-medium text-slate-300">
          <li v-for="l in nav" :key="l.href"><a :href="l.href" class="hover:text-white">{{ l.label }}</a></li>
          <li><a href="#contact" class="rounded-full bg-accent px-4 py-2 font-semibold text-ink hover:bg-accent/90">Me contacter</a></li>
        </ul>
      </nav>

      <button class="md:hidden text-white" :aria-expanded="menu" aria-controls="menu-mobile" @click="menu = !menu">
        <span class="sr-only">Menu</span>
        <svg v-if="!menu" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <svg v-else width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <nav v-if="menu" id="menu-mobile" aria-label="Navigation mobile" class="border-t border-white/10 md:hidden">
      <ul class="flex flex-col px-5 py-3 text-slate-200">
        <li v-for="l in [...nav, { href: '#contact', label: 'Contact' }]" :key="l.href">
          <a :href="l.href" class="block py-3" @click="menu = false">{{ l.label }}</a>
        </li>
      </ul>
    </nav>
  </header>

  <main id="contenu">
    <!-- Accroche -->
    <section id="top" class="relative overflow-hidden bg-ink pt-32 pb-24 text-white md:pt-40 md:pb-32">
      <div class="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-blue-600/30 blur-3xl"></div>
      <div class="relative mx-auto max-w-6xl px-5">
        <p class="mb-5 text-sm font-semibold uppercase tracking-widest text-accent">Développeur web &amp; mobile full-stack</p>
        <h1 class="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
          Je conçois des applis web et mobiles, et je les fais tourner en production.
        </h1>
        <p class="mt-6 max-w-2xl text-lg text-slate-300">
          Vue.js, Node.js, Flutter, WordPress : du code jusqu’au serveur qui l’héberge.
          J’ai créé et je maintiens seul une appli de généalogie et une boutique en ligne.
        </p>
        <div class="mt-10 flex flex-wrap gap-4">
          <a href="#projets" class="rounded-full bg-accent px-6 py-3 font-semibold text-ink hover:bg-accent/90">Voir mes projets</a>
          <a href="#contact" class="rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10">Me contacter</a>
        </div>

        <dl class="mt-16 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
          <div v-for="s in stats" :key="s.label" class="border-l-2 border-accent pl-4">
            <dt class="text-sm text-slate-400">{{ s.label }}</dt>
            <dd class="text-2xl font-bold">{{ s.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Projets phares -->
    <section id="projets" class="bg-white py-24">
      <div class="mx-auto max-w-6xl px-5">
        <h2 class="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">Projets phares</h2>
        <p class="mt-3 max-w-2xl text-slate-600">Ce que j’ai construit et que l’on peut utiliser aujourd’hui.</p>

        <div class="mt-16 space-y-24">
          <article v-for="(p, i) in featured" :key="p.id" class="grid items-center gap-10 md:grid-cols-2">
            <div :class="i % 2 ? 'md:order-2' : ''">
              <div v-if="p.visual === 'filiayla'" class="aspect-[16/10] overflow-hidden rounded-2xl bg-[#eef5f2] shadow-xl ring-1 ring-black/5">
                <FiliaylaVisual />
              </div>
              <img v-else :src="img(p.image)" :alt="`Capture d’écran de ${p.name}`" loading="lazy" width="900" height="540"
                   class="aspect-[16/10] w-full rounded-2xl object-cover object-top shadow-xl ring-1 ring-black/5" />
            </div>
            <div>
              <p class="text-sm font-semibold uppercase tracking-wider text-blue-700">{{ p.kind }}</p>
              <h3 class="mt-2 text-3xl font-bold text-ink">{{ p.name }}</h3>
              <p class="mt-4 text-lg text-slate-700">{{ p.pitch }}</p>
              <ul class="mt-6 space-y-3">
                <li v-for="pt in p.points" :key="pt" class="flex gap-3 text-slate-700">
                  <svg class="mt-1 h-4 w-4 flex-none text-blue-700" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z"/></svg>
                  <span>{{ pt }}</span>
                </li>
              </ul>
              <ul class="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                <li v-for="t in p.stack" :key="t" class="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{{ t }}</li>
              </ul>
              <div class="mt-8 flex flex-wrap gap-3">
                <a v-for="l in p.links" :key="l.href" :href="l.href" target="_blank" rel="noopener"
                   class="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-white hover:bg-blue-900">
                  {{ l.label }} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Autres projets -->
    <section id="autres" class="bg-slate-50 py-24">
      <div class="mx-auto max-w-6xl px-5">
        <h2 class="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">Autres projets</h2>
        <p class="mt-3 max-w-2xl text-slate-600">Applis web, applis mobiles et sites vitrines, avec la démo et le code.</p>

        <ul class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="p in projects" :key="p.name" class="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <img :src="img(p.image)" :alt="`Capture d’écran de ${p.name}`" loading="lazy" width="600" height="360"
                 class="aspect-[5/3] w-full object-cover object-top" />
            <div class="flex flex-1 flex-col p-6">
              <h3 class="text-lg font-bold text-ink">{{ p.name }}</h3>
              <p class="mt-2 flex-1 text-slate-600">{{ p.desc }}</p>
              <p class="mt-4 text-sm text-slate-500">{{ p.stack.join(' · ') }}</p>
              <div class="mt-5 flex gap-4 text-sm font-semibold">
                <a v-if="p.demo" :href="p.demo" target="_blank" rel="noopener" class="text-blue-700 hover:underline">{{ p.demoLabel || 'Démo' }} ↗</a>
                <a v-if="p.code" :href="p.code" target="_blank" rel="noopener" class="text-slate-700 hover:underline">Code ↗</a>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- Services -->
    <section id="services" class="bg-white py-24">
      <div class="mx-auto max-w-6xl px-5">
        <h2 class="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">Ce que je peux faire pour vous</h2>
        <ul class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(s, i) in services" :key="s.title" class="rounded-2xl border border-slate-200 p-6">
            <p class="text-sm font-bold text-blue-700">0{{ i + 1 }}</p>
            <h3 class="mt-3 text-lg font-bold text-ink">{{ s.title }}</h3>
            <p class="mt-2 text-slate-600">{{ s.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Parcours et compétences -->
    <section id="parcours" class="bg-slate-50 py-24">
      <div class="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[280px_1fr]">
        <img :src="moi" alt="Portrait de NavalNorth" width="280" height="250" loading="lazy"
             class="h-auto w-56 rounded-2xl object-cover shadow-lg md:w-full" />
        <div>
          <h2 class="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">Parcours</h2>
          <p class="mt-5 text-lg text-slate-700">
            Chimiste de formation, je suis passé des expériences de laboratoire aux expériences de code.
            J’ai gardé la méthode : tester, mesurer, recommencer jusqu’à ce que ça marche vraiment.
          </p>
          <p class="mt-4 text-slate-700">
            Je travaille sur toute la chaîne : maquette, interface, API, base de données, mise en ligne et suivi.
            Je continue d’apprendre en lançant mes propres produits.
          </p>

          <div class="mt-10 grid gap-6 sm:grid-cols-2">
            <div v-for="g in skills" :key="g.group">
              <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500">{{ g.group }}</h3>
              <ul class="mt-3 flex flex-wrap gap-2">
                <li v-for="s in g.items" :key="s" class="rounded-full bg-white px-3 py-1 text-sm text-slate-700 ring-1 ring-slate-200">{{ s }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="bg-ink py-24 text-white">
      <div class="mx-auto max-w-3xl px-5 text-center">
        <h2 class="text-3xl font-extrabold tracking-tight md:text-4xl">Un projet en tête ?</h2>
        <p class="mt-4 text-lg text-slate-300">Site, boutique, appli web ou mobile : parlons-en.</p>
        <a :href="`mailto:${contact.email}`" class="mt-10 inline-block rounded-full bg-accent px-8 py-4 text-lg font-semibold text-ink hover:bg-accent/90">
          {{ contact.email }}
        </a>
        <ul class="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-slate-300">
          <li><a :href="contact.phoneHref" class="hover:text-white">{{ contact.phone }}</a></li>
          <li><a :href="contact.linkedin" target="_blank" rel="noopener" class="hover:text-white">LinkedIn ↗</a></li>
          <li><a :href="contact.github" target="_blank" rel="noopener" class="hover:text-white">GitHub ↗</a></li>
        </ul>
      </div>
    </section>
  </main>

  <footer class="bg-ink border-t border-white/10 py-8 text-center text-sm text-slate-400">
    © {{ year }} NavalNorth
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import FiliaylaVisual from './FiliaylaVisual.vue'
import moi from './assets/moi.jpg'
import { contact, featured, projects, services, skills } from './data.js'

const images = import.meta.glob('./assets/projets/*.webp', { eager: true, import: 'default' })
const img = (name) => images[`./assets/projets/${name}.webp`]

const menu = ref(false)
const year = new Date().getFullYear()

const nav = [
  { href: '#projets', label: 'Projets' },
  { href: '#services', label: 'Services' },
  { href: '#parcours', label: 'Parcours' },
]

const stats = [
  { label: 'Produits en ligne que je maintiens', value: '2' },
  { label: 'Projets livrés', value: `${featured.length + projects.length}` },
  { label: 'Sites hébergés sur mon serveur', value: '3' },
]
</script>
