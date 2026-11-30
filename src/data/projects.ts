import type { Metric } from './experience'

export type Visual = 'qa' | 'graph' | 'agents' | 'feed' | 'voice' | 'gauge' | 'bridge' | 'disk'

export type Flagship = {
  id: string
  title: string
  kicker: string
  year: string
  summary: string
  metrics: Metric[]
  stack: string[]
  visual: Visual
  /** Only public repos the user owns get a link. Everything else shows `tag`. */
  link?: { href: string; label: string }
  tag?: string
}

export const flagships: Flagship[] = [
  {
    id: 'pcp-qa',
    title: 'PCP QA Pipeline',
    kicker: 'LLM automation',
    year: '2025—26',
    summary:
      'Every sales call, audited by AI. PBX recordings are pulled over SSH, transcribed in parallel chunks, classified, and scored against a 12-checkpoint compliance rubric, with a tool-calling agent on top for the QA team.',
    metrics: [
      { value: 100, suffix: '%', label: 'calls audited' },
      { value: 45, prefix: '<', suffix: 's', label: 'per review' },
      { value: 96, suffix: '%+', label: 'violation precision' },
    ],
    stack: ['Python', 'Django', 'Celery', 'Redis', 'Gemini', 'Pydantic'],
    visual: 'qa',
    tag: 'Private · In production',
  },
  {
    id: 'punar',
    title: 'PunarSynaptics',
    kicker: 'RAG tutor + knowledge graph',
    year: '2025—26',
    summary:
      'An AI tutor grounded in course material. Hybrid FAISS + BM25 retrieval fused with RRF, strict source citations, and a Neo4j concept graph that finds prerequisite gaps for each learner.',
    metrics: [
      { value: 1985, label: 'learners' },
      { value: 92, suffix: '%+', label: 'retrieval precision' },
      { value: 1.8, prefix: '<', suffix: 's', decimals: 1, label: 'latency' },
    ],
    stack: ['Django', 'React', 'Neo4j', 'MySQL', 'FAISS', 'BM25', 'OpenAI'],
    visual: 'graph',
    tag: 'Private · In production',
  },
  {
    id: 'architechai',
    title: 'ArchitechAI',
    kicker: 'Multi-agent co-pilot',
    year: '2026',
    summary:
      'Natural-language requirements in; system topology, database schema, API contracts and a trade-off review out. A 4-agent LangGraph workflow (PM, Architect, DSA, Critic) with a planner/critic loop, streamed live over SSE.',
    metrics: [
      { value: 4, label: 'specialist agents' },
      { value: 'SSE', label: 'live token stream' },
      { value: 'React Flow', label: 'topology canvas' },
    ],
    stack: ['Next.js', 'TypeScript', 'DRF', 'LangGraph', 'LangChain', 'OpenAI'],
    visual: 'agents',
    link: { href: 'https://github.com/kaustavray21/ArchitechAI', label: 'View on GitHub' },
  },
  {
    id: 'linkedin',
    title: 'LinkedIn AI Platform',
    kicker: 'Content automation',
    year: 'Ongoing',
    summary:
      'Finds top-performing posts on a topic, clones their structure, passes an originality gate, generates a matching image, then schedules and publishes over OAuth 2.0 with automatic token refresh.',
    metrics: [
      { value: 60, prefix: '<', suffix: 's', label: 'per post (was 45 min)' },
      { value: 99.8, suffix: '%', decimals: 1, label: 'on-time dispatch' },
      { value: 'OAuth 2.0', label: 'direct publishing' },
    ],
    stack: ['FastAPI', 'Python', 'Gemini', 'fal.ai', 'APScheduler', 'MySQL'],
    visual: 'feed',
    link: { href: 'https://github.com/kaustavray21/linkedin-bot', label: 'View on GitHub' },
  },
  {
    id: 'interview',
    title: 'AI Interview Agent',
    kicker: 'Real-time voice AI',
    year: '2026',
    summary:
      'A full-duplex voice interviewer: WebRTC audio through a Go SFU, noise suppression and turn detection, Whisper speech-to-text, GPT-4 reasoning and streamed TTS replies over WebSockets.',
    metrics: [
      { value: 'Full-duplex', label: 'voice conversation' },
      { value: 'WebRTC', label: 'Go SFU transport' },
      { value: 4, label: 'stage realtime loop' },
    ],
    stack: ['FastAPI', 'WebSockets', 'Whisper', 'GPT-4', 'TTS', 'Go', 'MySQL'],
    visual: 'voice',
    link: { href: 'https://github.com/kaustavray21/interview-agent', label: 'View on GitHub' },
  },
  {
    id: 'faculty-eval',
    title: 'AI Faculty Evaluation',
    kicker: 'Video understanding',
    year: '2026',
    summary:
      'Grades recorded classes from a Vimeo link or upload against a fixed 100-point teaching rubric, with timestamped evidence linking back to the recording, the top 3 improvements and an intervention decision.',
    metrics: [
      { value: 100, label: 'point rubric' },
      { value: 3, label: 'ranked improvements' },
      { value: 'Timestamped', label: 'evidence' },
    ],
    stack: ['Django', 'Gemini', 'Redis', 'ffmpeg', 'Vimeo API'],
    visual: 'gauge',
    tag: 'Private · Internal tool',
  },
  {
    id: 'padbridge',
    title: 'PadBridge',
    kicker: 'Systems · Python + Kotlin',
    year: '2026',
    summary:
      'Turns an Android tablet into a wired extended display for Ubuntu on GNOME/Wayland over a plain USB data cable: a GNOME virtual monitor captured via PipeWire, streamed as H.264 and driven by calibrated touch, keyboard and clipboard. It can also mirror the tablet to a TV or PC display, run a second-screen mode and route sound. No DisplayPort Alt Mode required.',
    metrics: [
      { value: 3, label: 'display modes' },
      { value: 'H.264', label: 'PipeWire → tablet stream' },
      { value: 100, suffix: '+', label: 'commits' },
    ],
    stack: ['Python', 'Kotlin', 'Android', 'GStreamer', 'PipeWire', 'Wayland', 'ADB'],
    visual: 'bridge',
    link: { href: 'https://github.com/kaustavray21/pad-bridge', label: 'View on GitHub' },
  },
  {
    id: 'disk-cleaner',
    title: 'Disk Cleaner',
    kicker: 'Linux desktop app + AI advisor',
    year: '2026',
    summary:
      'Scans every filesystem on an Ubuntu machine, tells your files apart from software (venvs, node_modules, toolchains, models, caches), finds duplicates and stale apps, and cleans up through a restorable Trash. A daily Gemini review suggests what to delete with reasons, but code enforces every safety rule and the AI never deletes anything.',
    metrics: [
      { value: 2.3, suffix: 'M', decimals: 1, label: 'files scanned in ~20 s' },
      { value: 14, label: 'screens' },
      { value: 3, prefix: '≤', label: 'Gemini calls per daily review' },
    ],
    stack: ['Python', 'GTK', 'WebKit2GTK', 'JavaScript', 'Gemini', 'systemd'],
    visual: 'disk',
    link: { href: 'https://github.com/kaustavray21/custom-linux-cleaner', label: 'View on GitHub' },
  },
]
