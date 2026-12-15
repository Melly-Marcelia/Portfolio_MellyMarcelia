/**
 * Global site content — edit copy, links and contact details here.
 */
export const site = {
  name: 'Melly Marcelia',
  role: 'Digital Experience Design student',
  location: 'Brussels',
  intro:
    'Digital experience design student based in Brussels, specialized in UI/UX, front-end development, and interactive experiences.',

  statement: {
    // shown as two rows
    title: ['Designing, building, and refining', 'as one continuous process.'],
    // not shown on the site right now: kept for later use
    body: 'I work across product strategy, UX, and high-fidelity visual design to turn vague problem statements into structured product thinking and intuitive interfaces that are both functional and visually refined.',
    // the layers of that process, in order
    steps: [
      { title: 'Listen & understand', text: 'Understand your business, users, and real goals' },
      { title: 'Shape & plan', text: 'Turning insight into structure, flows, and priorities' },
      { title: 'Design & polish', text: 'Visual language, UX, and iteration' },
      { title: 'Build & test', text: 'Make a clickable prototype and test it with real users' },
    ],
  },

  contact: {
    heading: 'Pleased with what you see?',
    body: "I'm currently open to internship opportunities, collaborations, and exciting projects in digital experiences.",
    email: 'contact@mellymarcelia.com',
    linkedin: 'https://www.linkedin.com/in/melly-marcelia-a8b45929a',
    form: {
      heading: "Let's talk!",
      intro:
        'Tell me about your project, an opportunity, or just say hi. I read every message.',
    },
  },

  nav: [
    { label: 'Home', to: { name: 'home' } },
    { label: 'Projects', to: { name: 'works' } },
    { label: 'Playground', to: { name: 'playground' } },
    { label: 'About', to: { name: 'about' } },
  ],
}
