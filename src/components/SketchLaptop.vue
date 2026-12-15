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
const open = ref(false)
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

// the reel starts once the lid has finished swinging open
function onLidOpened(e) {
  if (e.target === e.currentTarget && e.propertyName === 'clip-path') play()
}

// close the lid and rewind while the section is fully off screen, so the
// whole opening plays again on the next visit
function reset() {
  open.value = false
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
    play()
    return
  }
  // open each time the section's top passes the middle of the screen
  opener = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || open.value) return
      open.value = true
      if (reduceMotion) play()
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
  opener?.disconnect()
  watcher?.disconnect()
  video.value?.pause()
})
</script>

<template>
  <section ref="section" class="laptop" :class="{ 'is-open': open }">
    <RouterLink :to="{ name: 'works' }" class="laptop__link" aria-label="View projects">
      <div class="laptop__device" aria-hidden="true">
        <!-- crayon shadow on the table -->
        <svg class="laptop__shadow" viewBox="0 0 960 60" preserveAspectRatio="none" focusable="false">
          <ellipse cx="480" cy="30" rx="470" ry="22" />
        </svg>

        <div class="laptop__lid" @transitionend="onLidOpened">
          <div class="laptop__screen">
            <!-- the first frame as a still, so the screen is never blank before the reel plays -->
            <img class="laptop__still" :src="POSTER" alt="" loading="lazy" decoding="async" />
            <video ref="video" :poster="POSTER" preload="none" muted playsinline loop></video>
          </div>
          <svg class="laptop__sketch" viewBox="0 0 800 569" focusable="false">
            <!-- pink crayon bezel: outer edge minus the screen -->
            <path
              class="laptop__fill"
              fill-rule="evenodd"
              d="M22 4 H778 Q796 4 796 22 V555 Q796 565 786 565 H14 Q4 565 4 555 V22 Q4 4 22 4 Z
                 M26 24 H774 Q776 24 776 26 V549 Q776 551 774 551 H26 Q24 551 24 549 V26 Q24 24 26 24 Z"
            />
            <g class="laptop__ink">
              <path d="M22 4 H778 Q796 4 796 22 V555 Q796 565 786 565 H14 Q4 565 4 555 V22 Q4 4 22 4 Z" />
              <rect x="24" y="24" width="752" height="527" rx="2" />
              <circle cx="400" cy="14" r="3" />
            </g>
            <!-- second, lighter pass: the doubled line of a sketch -->
            <g class="laptop__ink laptop__ink--echo">
              <path d="M22 4 H778 Q796 4 796 22 V555 Q796 565 786 565 H14 Q4 565 4 555 V22 Q4 4 22 4 Z" />
            </g>
          </svg>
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
.laptop__lid {
  position: relative;
  /* the lid is 800 of the base's 960; its height fits the screen below */
  width: 83.33%;
  aspect-ratio: 800 / 569;
  /* closed: hidden behind the hinge. It opens by rising out of the base,
     revealed from the bottom edge up. Never scaled or rotated: Safari paints
     the pencil filters while squashed and then stretches them into streaks
     (and blacks out the video) under any transform animation. */
  clip-path: inset(100% -2% -2% -2%);
}
/* animates on the way open only: closing happens off screen, instantly */
.is-open .laptop__lid {
  clip-path: inset(-2% -2% -2% -2%);
  transition: clip-path 1.1s cubic-bezier(0.22, 0.61, 0.36, 1);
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

.laptop__sketch {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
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
.laptop__ink circle {
  fill: var(--color-surface);
  stroke-width: 2;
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
  .laptop__ink {
    stroke-width: 4;
  }
}

@media (prefers-reduced-motion: reduce) {
  .laptop__lid,
  .is-open .laptop__lid {
    clip-path: none;
    transition: none;
  }
  .laptop__device {
    transition: none;
  }
}
</style>
