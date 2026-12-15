<script setup>
/**
 * SketchLaptop: the "peek at my work" laptop on the home page, drawn in the
 * coloured-pencil branding instead of as real hardware: a wobbly ink outline
 * (#pencil-a / #pencil-b in App.vue), a pink crayon bezel and deck laid a hair
 * off the line, a crayon shadow underneath. The screen itself is real: when
 * the section reaches the middle of the viewport the lid swings open and a
 * project reel starts playing; scrolled fully away it closes again, ready to
 * replay on the next visit. The whole laptop links to the projects page.
 */
import { onMounted, onBeforeUnmount, ref } from 'vue'

const VIDEO = '/assets/works/luxcrime-desktop.mp4'
const POSTER = '/assets/works/luxcrime-desktop.jpg'

const section = ref(null)
const video = ref(null)
// open: the lid is swinging up; settled: it has landed and the reel plays
const open = ref(false)
const settled = ref(false)
let settleTimer
let opener
let watcher
let reduceMotion = false

function play() {
  const v = video.value
  if (!v) return
  // Safari only autoplays when muted is set as an attribute too
  v.muted = true
  v.setAttribute('muted', '')
  if (!v.src) v.src = VIDEO
  v.play()?.catch(() => {})
}

// The lid swings open in 3D. Its sketched frame is an image (filters baked
// in), which Safari can transform cleanly; live SVG filters and video would
// smear or go black there. Once it lands the transform is dropped (settled)
// and only then does the video show and play.
function settle() {
  clearTimeout(settleTimer)
  if (!open.value || settled.value) return
  settled.value = true
  play()
}
function onLidLanded(e) {
  if (e.target === e.currentTarget && e.propertyName === 'transform') settle()
}
function swing() {
  open.value = true
  if (reduceMotion) return settle()
  // in case transitionend never comes (tab in the background)
  settleTimer = setTimeout(settle, 1500)
}

// close the lid and rewind while the section is fully off screen, so the
// whole opening plays again on the next visit
function reset() {
  clearTimeout(settleTimer)
  open.value = false
  settled.value = false
  const v = video.value
  if (v) {
    v.pause()
    if (v.src) v.currentTime = 0
  }
}

onMounted(() => {
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (typeof IntersectionObserver === 'undefined') {
    open.value = true
    return settle()
  }
  // open each time the section's top passes the middle of the screen
  opener = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || open.value) return
      swing()
    },
    { rootMargin: '0px 0px -50% 0px' },
  )
  watcher = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) reset()
  })
  opener.observe(section.value)
  watcher.observe(section.value)
})

onBeforeUnmount(() => {
  clearTimeout(settleTimer)
  opener?.disconnect()
  watcher?.disconnect()
  video.value?.pause()
})
</script>

<template>
  <section ref="section" class="laptop" :class="{ 'is-open': open, 'is-settled': settled }">
    <RouterLink :to="{ name: 'works' }" class="laptop__link" aria-label="View projects">
      <div class="laptop__device" aria-hidden="true">
        <!-- crayon shadow on the table -->
        <svg class="laptop__shadow" viewBox="0 0 960 60" preserveAspectRatio="none" focusable="false">
          <ellipse cx="480" cy="30" rx="470" ry="22" />
        </svg>

        <div class="laptop__hinge">
          <div class="laptop__lid" @transitionend="onLidLanded">
            <div class="laptop__screen">
              <!-- the first frame as a still: on screen while the lid swings and until the reel plays -->
              <img class="laptop__still" :src="POSTER" alt="" decoding="async" />
              <video ref="video" :poster="POSTER" preload="none" muted playsinline loop></video>
            </div>
            <!-- the pencil-sketched frame, as an image so it can swing in 3D (see the file) -->
            <img class="laptop__sketch" src="/assets/works/laptop-lid-sketch.svg" alt="" decoding="async" />
          </div>
        </div>

        <svg class="laptop__base" viewBox="0 0 960 40" focusable="false">
          <path
            class="laptop__paper"
            d="M8 4 H952 Q956 4 956 8 V12 Q956 32 930 34 H30 Q4 32 4 12 V8 Q4 4 8 4 Z"
          />
          <!-- shading on the deck's front edge -->
          <path class="laptop__fill" d="M6 16 H954 Q952 31 930 33 H30 Q8 31 6 16 Z" />
          <g class="laptop__ink">
            <path d="M8 4 H952 Q956 4 956 8 V12 Q956 32 930 34 H30 Q4 32 4 12 V8 Q4 4 8 4 Z" />
            <path d="M418 4 V7 Q418 13 426 13 H534 Q542 13 542 7 V4" />
          </g>
          <g class="laptop__ink laptop__ink--echo">
            <path d="M8 4 H952 Q956 4 956 8 V12 Q956 32 930 34 H30 Q4 32 4 12 V8 Q4 4 8 4 Z" />
          </g>
        </svg>
      </div>

      <!-- a handwritten note pointing up at the screen -->
      <span class="laptop__note">
        <svg viewBox="0 0 60 50" aria-hidden="true" focusable="false">
          <path d="M8 44 C 14 26, 28 14, 50 8" filter="url(#pencil-tooth)" />
          <path d="M38 4 L 51 8 L 43 19" filter="url(#pencil-tooth)" />
        </svg>
        <span>peek at my projects</span>
      </span>
    </RouterLink>
  </section>
</template>

<style scoped>
.laptop {
  padding-block: clamp(3.5rem, 8vw, 7rem);
}

.laptop__link {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(60rem, 92vw);
  margin-inline: auto;
  color: inherit;
  text-decoration: none;
  border-radius: var(--radius);
}
.laptop__link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 0.75rem;
}

.laptop__device {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  transition: translate var(--transition);
}
.laptop__link:hover .laptop__device {
  translate: 0 -4px;
}

/* ---- lid ----------------------------------------------------------------- */
.laptop__hinge {
  position: relative;
  /* the lid is 800 of the base's 960; its height fits the screen below */
  width: 83.33%;
  aspect-ratio: 800 / 569;
}

.laptop__lid {
  position: absolute;
  inset: 0;
  transform-origin: 50% 100%;
  /* folded shut onto the base */
  transform: perspective(1800px) rotateX(-90deg);
  backface-visibility: hidden;
}
/* swings on the way open only: closing happens off screen, instantly */
.is-open .laptop__lid {
  transform: perspective(1800px) rotateX(0deg);
  transition: transform 1.2s cubic-bezier(0.22, 0.61, 0.36, 1);
}
/* landed: no transform left at all, so Safari draws the video normally */
.is-settled .laptop__lid {
  transform: none;
  transition: none;
}

/* the screen sits inside the drawn bezel (24 in from the sides and top,
   18 from the bottom, of 800 × 569). It is 752 × 527: the same shape as the
   site in the recording, so the whole picture shows, nothing cropped. */
.laptop__screen {
  position: absolute;
  inset: 4.22% 3% 3.16%;
  overflow: hidden;
  border-radius: 2px;
  background: var(--color-ink);
}
.laptop__screen :is(video, img) {
  /* the recording is 1092 × 678 with black bands around the site, which
     fills x 70–1022, y 11–678 (952 × 667). Size the video so exactly that
     area lines up with the screen and the bands fall outside it. */
  position: absolute;
  top: -1.65%;
  left: -7.35%;
  display: block;
  width: 114.71%;
  height: 101.65%;
  max-width: none;
  object-fit: fill;
}

.laptop__screen video {
  visibility: hidden;
}
.is-settled .laptop__screen video {
  visibility: visible;
}

/* the image has 12 units of room around the 800 × 569 lid for the wobble */
.laptop__sketch {
  position: absolute;
  top: -2.109%;
  left: -1.5%;
  width: 103%;
  height: 104.218%;
  max-width: none;
  pointer-events: none;
}

/* ---- base + shadow ------------------------------------------------------- */
.laptop__base {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 960 / 40;
  margin-top: -0.1%;
  overflow: visible;
}

.laptop__shadow {
  position: absolute;
  bottom: -1.5%;
  left: 2%;
  width: 96%;
  height: 6%;
  overflow: visible;
}
.laptop__shadow ellipse {
  fill: var(--color-accent);
  opacity: 0.18;
  filter: url(#pencil-fill);
}

/* ---- the pencil itself ------------------------------------------------------ */
/* pink coloured pencil, off-register with the outline */
.laptop__fill {
  fill: var(--color-accent);
  opacity: 0.5;
  translate: 3px 3px;
  filter: url(#pencil-fill);
}

.laptop__paper {
  fill: var(--color-surface);
  filter: url(#pencil-fill);
}

.laptop__ink {
  fill: none;
  stroke: var(--color-ink);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: url(#pencil-a);
}
.laptop__ink--echo {
  stroke-width: 1.8;
  opacity: 0.4;
  translate: 2px -1.5px;
  filter: url(#pencil-b);
}

/* ---- the handwritten note -------------------------------------------------- */
.laptop__note {
  display: flex;
  align-items: flex-end;
  gap: 0.4rem;
  margin-top: 1.5rem;
  margin-left: 14rem;
  color: var(--color-accent);
  font-family: var(--font-hand);
  font-size-adjust: var(--hand-size-adjust);
  -webkit-text-stroke: var(--hand-stroke) currentColor;
  font-size: 1rem;
  line-height: 1.8;
  rotate: -4deg;
  /* arrow first, pointing up at the screen; words after it */
  flex-direction: row;
}
.laptop__note svg {
  width: 2.75rem;
  height: auto;
  margin-bottom: 0.6rem;
  overflow: visible;
  scale: -1 1;
}
.laptop__note path {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (max-width: 640px) {
  .laptop__note {
    margin-left: 0;
    font-size: 0.9rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .laptop__lid,
  .is-open .laptop__lid {
    transform: none;
    transition: none;
  }
  .laptop__device {
    transition: none;
  }
}
</style>
