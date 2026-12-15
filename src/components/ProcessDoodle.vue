<script setup>
/**
 * ProcessDoodle: a small coloured-pencil sketch for one step of the home
 * process (StatementSection). Ink lines run through the shared #pencil-a
 * wobble filter (App.vue); pink fills are laid a hair off the line, the way a
 * crayon fill never quite meets the outline.
 *
 *   <ProcessDoodle :step="1" :drawn="seen" />   1 listen · 2 plan · 3 design · 4 build
 *
 * Motion: when `drawn` turns true the ink lines draw themselves, then the
 * crayon fills come in (set --draw-delay on it to stagger several). Turning it
 * back to false resets it instantly, ready to draw again. Hovering
 * the doodle's parent plays its little act: 1 the dots type, 2 the dashed path
 * flows, 3 the pencil scribbles, 4 the cursor taps and the check pops.
 */
defineProps({
  step: { type: Number, required: true },
  // false: hidden, waiting to be drawn; true: the lines draw themselves in
  drawn: { type: Boolean, default: true },
})
</script>

<template>
  <svg class="doodle" :class="{ 'is-drawn': drawn }" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
    <!-- soft crayon patch behind every sketch -->
    <ellipse class="doodle__wash" cx="60" cy="52" rx="54" ry="44" />

    <!-- 1 · listen & understand: a conversation (hover: the dots type) -->
    <template v-if="step === 1">
      <g class="doodle__ink">
        <path class="doodle__line" pathLength="1" d="M22 18 H66 Q74 18 74 26 V50 Q74 58 66 58 H36 L26 68 L28 58 H22 Q14 58 14 50 V26 Q14 18 22 18 Z" />
        <circle class="doodle__solid doodle__typing" style="--i: 0" cx="27" cy="36" r="2.6" />
        <circle class="doodle__solid doodle__typing" style="--i: 1" cx="37" cy="36" r="2.6" />
        <circle class="doodle__solid doodle__typing" style="--i: 2" cx="47" cy="36" r="2.6" />
      </g>
      <!-- the reply sits on top of the first bubble -->
      <g class="doodle__reply">
        <path class="doodle__paper" d="M60 40 H98 Q106 40 106 48 V68 Q106 76 98 76 H94 L96 86 L84 76 H60 Q52 76 52 68 V48 Q52 40 60 40 Z" />
        <path class="doodle__fill" d="M60 40 H98 Q106 40 106 48 V68 Q106 76 98 76 H94 L96 86 L84 76 H60 Q52 76 52 68 V48 Q52 40 60 40 Z" />
        <g class="doodle__ink">
          <path class="doodle__line" pathLength="1" d="M60 40 H98 Q106 40 106 48 V68 Q106 76 98 76 H94 L96 86 L84 76 H60 Q52 76 52 68 V48 Q52 40 60 40 Z" />
          <path class="doodle__line" pathLength="1" d="M62 54 H94 M62 63 H84" />
        </g>
      </g>
    </template>

    <!-- 2 · shape & plan: a little flow (hover: the dashed path flows) -->
    <template v-else-if="step === 2">
      <g class="doodle__fill">
        <rect x="10" y="14" width="34" height="22" rx="4" />
        <rect class="doodle__pulse" x="43" y="64" width="34" height="22" rx="4" />
      </g>
      <g class="doodle__ink">
        <rect class="doodle__line" pathLength="1" x="10" y="14" width="34" height="22" rx="4" />
        <rect class="doodle__line" pathLength="1" x="76" y="14" width="34" height="22" rx="4" />
        <rect class="doodle__line" pathLength="1" x="43" y="64" width="34" height="22" rx="4" />
        <path class="doodle__line" pathLength="1" d="M83 22 H103 M83 28 H96" />
        <path class="doodle__line" pathLength="1" d="M46 25 H71 M66 20 L72 25 L66 30" />
        <path class="doodle__line" pathLength="1" d="M93 38 Q93 75 80 75 M85 70 L79 75 L85 80" />
        <path class="doodle__dash" d="M27 38 Q27 75 40 75" />
        <path class="doodle__line" pathLength="1" d="M35 70 L41 75 L35 80" />
      </g>
    </template>

    <!-- 3 · design & polish: a pencil on the artboard (hover: it scribbles) -->
    <template v-else-if="step === 3">
      <circle class="doodle__fill" cx="34" cy="42" r="12" />
      <g class="doodle__ink">
        <rect class="doodle__line" pathLength="1" x="12" y="20" width="60" height="60" rx="6" />
        <path class="doodle__line" pathLength="1" d="M20 68 C 30 58, 40 74, 52 64 S 62 58, 66 66" />
        <path class="doodle__solid doodle__twinkle" d="M104 74 l1.5 4.5 4.5 1.5 -4.5 1.5 -1.5 4.5 -1.5 -4.5 -4.5 -1.5 4.5 -1.5 Z" />
        <path class="doodle__solid doodle__twinkle" style="--i: 1" d="M10 8 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1 Z" />
      </g>
      <!-- the pencil, leaning over the artboard's edge -->
      <g class="doodle__pencil">
        <g transform="rotate(35 84 44)">
          <path class="doodle__paper" d="M78 10 H90 V60 L84 74 L78 60 Z" />
          <path class="doodle__fill" d="M78 20 H90 V60 H78 Z" />
          <g class="doodle__ink">
            <path class="doodle__line" pathLength="1" d="M78 10 H90 V60 L84 74 L78 60 Z" />
            <path class="doodle__line" pathLength="1" d="M78 20 H90 M78 60 H90 M82 69 L86 69" />
          </g>
        </g>
      </g>
    </template>

    <!-- 4 · build & test: tapping through the prototype (hover: tap, check) -->
    <template v-else>
      <rect class="doodle__fill" x="43" y="24" width="30" height="18" rx="3" />
      <g class="doodle__ink">
        <rect class="doodle__line" pathLength="1" x="36" y="8" width="44" height="84" rx="8" />
        <path class="doodle__line" pathLength="1" d="M52 15 H64" />
        <rect class="doodle__line" pathLength="1" x="43" y="24" width="30" height="18" rx="3" />
        <path class="doodle__line" pathLength="1" d="M43 50 H73 M43 57 H64" />
        <rect class="doodle__line" pathLength="1" x="43" y="66" width="30" height="10" rx="5" />
      </g>
      <g class="doodle__check">
        <circle class="doodle__fill" cx="98" cy="30" r="11" />
        <g class="doodle__ink">
          <circle class="doodle__line" pathLength="1" cx="98" cy="30" r="11" />
          <path class="doodle__line" pathLength="1" d="M92 30 L96.5 34.5 L104 25" />
        </g>
      </g>
      <g class="doodle__tap">
        <g class="doodle__ink">
          <path class="doodle__paper" d="M70 72 L70 94 L76 88 L81 98 L85.5 96 L80.5 86 L88 86 Z" />
        </g>
      </g>
    </template>
  </svg>
</template>

<style scoped>
.doodle {
  display: block;
  overflow: visible;
}

.doodle__wash {
  fill: var(--color-accent-soft);
  filter: url(#pencil-fill);
}

/* pink coloured pencil, off-register with the outline */
.doodle__fill {
  fill: var(--color-accent);
  opacity: 0.55;
  translate: 2px 2px;
  filter: url(#pencil-fill);
}

.doodle__ink {
  fill: none;
  stroke: var(--color-ink);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: url(#pencil-a);
}

/* shapes that sit on top of others: paper-white inside, so what's behind
   doesn't show through */
.doodle__paper {
  fill: var(--color-surface);
  filter: url(#pencil-fill);
}
/* the cursor's paper lives inside an ink group: keep its stroke */
.doodle__ink .doodle__paper {
  filter: none;
}

.doodle__solid {
  fill: var(--color-ink);
  stroke: none;
}

.doodle__dash {
  stroke-dasharray: 3 5;
}

/* ---- drawing in ----------------------------------------------------------- */
@media (prefers-reduced-motion: no-preference) {
  .doodle {
    --d: var(--draw-delay, 0ms);
  }
  .doodle__line {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
  }
  .doodle:not(.is-drawn) .doodle__wash,
  .doodle:not(.is-drawn) .doodle__fill,
  .doodle:not(.is-drawn) .doodle__paper,
  .doodle:not(.is-drawn) .doodle__solid,
  .doodle:not(.is-drawn) .doodle__dash {
    opacity: 0;
  }
  /* transitions only on the way in: resetting (off screen) is instant, so it
     draws itself fresh every time it comes back */
  .doodle.is-drawn .doodle__line {
    stroke-dashoffset: 0;
    transition: stroke-dashoffset 0.9s cubic-bezier(0.55, 0.1, 0.35, 1) var(--d);
  }
  .doodle.is-drawn :is(.doodle__fill, .doodle__paper, .doodle__solid, .doodle__dash) {
    transition: opacity 0.5s ease calc(var(--d) + 0.55s);
  }
  .doodle.is-drawn .doodle__wash {
    transition: opacity 0.5s ease var(--d);
  }

  /* ---- hover acts (on the doodle's parent) -------------------------------- */
  .doodle__typing,
  .doodle__twinkle,
  .doodle__pencil,
  .doodle__check,
  .doodle__tap,
  .doodle__pulse {
    transform-box: fill-box;
    transform-origin: center;
  }

  /* 1: the dots type */
  :hover > .doodle .doodle__typing {
    animation: doodle-type 0.9s ease-in-out infinite calc(var(--i, 0) * 0.15s);
  }
  /* 2: the dashed path flows towards the last box, which glows */
  :hover > .doodle .doodle__dash {
    animation: doodle-flow 0.8s linear infinite;
  }
  :hover > .doodle .doodle__pulse {
    animation: doodle-pulse 1.4s ease-in-out infinite;
  }
  /* 3: the pencil scribbles, the sparkles twinkle */
  .doodle__pencil {
    transform-origin: 20% 90%;
  }
  :hover > .doodle .doodle__pencil {
    animation: doodle-scribble 0.5s ease-in-out infinite alternate;
  }
  :hover > .doodle .doodle__twinkle {
    animation: doodle-twinkle 1s ease-in-out infinite calc(var(--i, 0) * 0.4s);
  }
  /* 4: the cursor taps the button, the check pops */
  :hover > .doodle .doodle__tap {
    animation: doodle-tap 1.2s ease-in-out infinite;
  }
  :hover > .doodle .doodle__check {
    animation: doodle-pop 1.2s ease-in-out infinite;
  }
}

@keyframes doodle-type {
  0%, 60%, 100% { translate: 0 0; }
  30% { translate: 0 -4px; }
}
@keyframes doodle-flow {
  to { stroke-dashoffset: -8; }
}
@keyframes doodle-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 0.95; }
}
@keyframes doodle-scribble {
  from { rotate: -4deg; translate: -1px 0; }
  to { rotate: 3deg; translate: 2px 1px; }
}
@keyframes doodle-twinkle {
  0%, 100% { scale: 1; }
  50% { scale: 1.6; }
}
@keyframes doodle-tap {
  0%, 25%, 55%, 100% { translate: 0 0; scale: 1; }
  35% { translate: -2px -3px; scale: 0.92; }
}
@keyframes doodle-pop {
  0%, 35% { scale: 1; }
  45% { scale: 1.22; }
  60%, 100% { scale: 1; }
}
</style>
