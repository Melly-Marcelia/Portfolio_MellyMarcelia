<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { site } from '@/data/site'
import AppText from '@/components/ui/AppText.vue'
import ProcessDoodle from '@/components/ProcessDoodle.vue'

const steps = site.statement.steps

// the sketches draw themselves in each time the steps scroll into view: drawn
// once they're well on screen, reset once they're fully off it
const process = ref(null)
const drawn = ref(false)
let drawer
let resetter
onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return (drawn.value = true)
  drawer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) drawn.value = true
    },
    { rootMargin: '0px 0px -20% 0px' },
  )
  resetter = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) drawn.value = false
  })
  drawer.observe(process.value)
  resetter.observe(process.value)
})
onBeforeUnmount(() => {
  drawer?.disconnect()
  resetter?.disconnect()
})
</script>

<template>
  <section class="statement">
    <div class="container statement__inner">
      <AppText v-reveal="{ blur: true }" variant="h2" class="statement__title" balance>
        <template v-for="(line, i) in site.statement.title" :key="i"
          ><br v-if="i" />{{ line }}</template
        >
      </AppText>

      <!-- the layers of the process: a pencil sketch per step on one hand-drawn path -->
      <div ref="process" class="statement__process" :class="{ 'is-drawn': drawn }">
        <svg
          class="statement__thread"
          viewBox="0 0 1000 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M4 20 C 90 4, 230 36, 333 20 S 560 4, 666 20 S 900 36, 996 20"
            filter="url(#pencil-tooth)"
          />
        </svg>
        <ol class="statement__steps">
          <li
            v-for="(st, i) in steps"
            :key="st.title"
            v-reveal="{ delay: 200 + i * 140, once: false }"
            class="statement__step"
          >
            <ProcessDoodle
              :step="i + 1"
              :drawn="drawn"
              class="statement__doodle"
              :style="{ '--draw-delay': `${i * 260}ms` }"
            />
            <div class="statement__copy">
              <span class="statement__n" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
              <h3 class="statement__step-title">{{ st.title }}</h3>
              <p class="statement__step-text">{{ st.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.statement {
  /* a slice of the cut fruit: pulp-white flesh */
  position: relative;
  isolation: isolate;
  background: var(--color-surface);
  color: var(--color-ink);
  padding-block: clamp(3rem, 9vw, 7.5rem);
  /* breathing room below the carousel */
  margin-top: clamp(3.5rem, 7vw, 7rem);
  text-align: center;
}

.statement__title {
  margin-bottom: 1rem;
  color: inherit;
}

/* ---- the process layers ------------------------------------------------
   Four steps on one path: each a pencil sketch with its number, the
   words open underneath (no boxes), a wavy pink line linking the sketches. */
.statement__process {
  /* sketch width (its height is 5/6 of this) */
  --sketch: 9rem;
  position: relative;
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

/* the path runs sketch centre to sketch centre (column centres of the 4-up grid) */
.statement__thread {
  position: absolute;
  top: calc(var(--sketch) * 5 / 12 - 1.25rem);
  left: 12.5%;
  width: 75%;
  height: 2.5rem;
  overflow: visible;
  pointer-events: none;
}
.statement__thread path {
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 2.4px;
  stroke-linecap: round;
  stroke-dasharray: 3 8;
  opacity: 0.7;
  vector-effect: non-scaling-stroke;
}
/* traced in from step 1 to step 4, after the sketches */
@media (prefers-reduced-motion: no-preference) {
  .statement__thread {
    clip-path: inset(-50% 100% -50% 0);
  }
  /* on the way in only, so the reset off screen is instant */
  .is-drawn .statement__thread {
    clip-path: inset(-50% 0 -50% 0);
    transition: clip-path 1.6s cubic-bezier(0.45, 0, 0.25, 1) 0.5s;
  }
}

.statement__steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1.25rem, 3vw, 2.5rem);
  list-style: none;
}

.statement__step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

/* the sketch: drawn by hand, each one a little off, alternating */
.statement__doodle {
  flex: none;
  width: var(--sketch);
  height: calc(var(--sketch) * 5 / 6);
  transition: rotate var(--transition), scale var(--transition);
}
.statement__step:nth-child(odd) .statement__doodle {
  rotate: -3deg;
}
.statement__step:nth-child(even) .statement__doodle {
  rotate: 3deg;
}
.statement__step:hover .statement__doodle {
  rotate: 0deg;
  scale: 1.05;
}

/* the step number, scribbled in pink crayon */
.statement__n {
  color: var(--color-accent);
  font-family: var(--font-hand);
  font-size-adjust: var(--hand-size-adjust);
  -webkit-text-stroke: var(--hand-stroke) currentColor;
  font-size: 1.1rem;
  line-height: 1.6;
}

.statement__copy {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  max-width: 17rem;
}

.statement__step-title {
  font-size: clamp(1.15rem, 1rem + 0.5vw, 1.45rem);
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-ink);
}

.statement__step-text {
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--color-ink-soft);
  text-wrap: pretty;
}

/* tablets and phones: one column, sketch beside the words, the path drops
   straight down between the sketches */
@media (max-width: 860px) {
  .statement__thread {
    display: none;
  }
  .statement__steps {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.75rem;
    max-width: 34rem;
    margin-inline: auto;
    text-align: left;
  }
  .statement__step {
    position: relative;
    flex-direction: row;
    align-items: flex-start;
  }
  .statement__process {
    --sketch: 6.5rem;
  }
  .statement__copy {
    max-width: none;
    padding-top: 0.6rem;
  }
  .statement__step:not(:last-child)::before {
    content: '';
    position: absolute;
    top: calc(var(--sketch) * 5 / 6 + 0.25rem);
    bottom: -1.75rem;
    left: calc(var(--sketch) / 2 - 1px);
    border-left: 2.4px dashed var(--color-accent);
    opacity: 0.6;
    filter: url(#pencil-tooth);
  }
}

@media (max-width: 480px) {
  .statement__process {
    --sketch: 5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .statement__doodle {
    transition: none;
  }
}
</style>
