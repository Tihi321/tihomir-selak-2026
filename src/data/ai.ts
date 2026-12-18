import type { ProjectEntry } from '../lib/entries';

/**
 * Independent AI projects, all public on GitHub. Each card links to its repo.
 * Years are start years; `date` only keeps the order inside a year stable.
 */
const repo = (name: string) => `https://github.com/Tihi321/${name}`;

export const ai: readonly ProjectEntry[] = [
  {
    kind: 'project',
    slug: 'scriptorium',
    title: 'Scriptorium: a publishing house run by AI agents',
    summary:
      'Editor, architect, writers, researcher, fact-checker and reviewers write long-form books from a shared book memory with RAG, under budget caps, on 10+ cloud and local models.',
    type: 'side',
    year: 2026,
    date: '2026-10-08',
    tags: ['Multi-agent', 'RAG', 'Electron', 'TypeScript'],
    href: repo('scriptorium'),
  },
  {
    kind: 'project',
    slug: 'edu-game-studio',
    title: 'Edu Studio: a topic in, a playable game out',
    summary:
      'An agent team researches a topic, writes the course, checks facts and audience fit, and builds a browser game, tested by an autoplay bot. Has its own MCP server.',
    type: 'side',
    year: 2026,
    date: '2026-10-29',
    tags: ['Multi-agent', 'MCP', 'Evaluation', 'TypeScript'],
    href: repo('edu-game-studio'),
  },
  {
    kind: 'project',
    slug: 'api-acp-proxy',
    title: 'ACP Proxy: an OpenAI-compatible API over coding agents',
    summary:
      'Chat Completions and Responses endpoints over Codex, Claude and Antigravity agents, with function calling and web search. Windows tray app or CLI.',
    type: 'side',
    year: 2026,
    date: '2026-09-20',
    tags: ['LLM APIs', 'Function calling', 'Node.js'],
    href: repo('api-acp-proxy'),
  },
  {
    kind: 'project',
    slug: 'creative-hub',
    title: 'MCP servers and a creative pipeline',
    summary:
      'MCP servers that let Claude and Codex drive Google Flow, ComfyUI and speech tools, chained from story to visual novel, video and audio.',
    type: 'side',
    year: 2026,
    date: '2026-10-20',
    tags: ['MCP', 'Image and video generation', 'TypeScript'],
    href: repo('creative-hub'),
  },
  {
    kind: 'project',
    slug: 'vibe-tts-flow',
    title: 'VibeTTS and VibeFlow: local speech on the CPU',
    summary:
      'Select text anywhere and hear it about 0.4 s later, or dictate instead of typing. Kokoro and Supertonic voices on ONNX Runtime, no cloud.',
    type: 'side',
    year: 2026,
    date: '2026-10-13',
    tags: ['Local inference', 'ONNX', 'Python'],
    href: repo('vibe-tts-flow'),
  },
  {
    kind: 'project',
    slug: 'software-factory',
    title: 'An agent workflow for building software',
    summary:
      'Claude Code agents for spec, build, code, security, UI and UX review, hidden acceptance tests and approval, with a local dashboard of the work in flight.',
    type: 'side',
    year: 2026,
    date: '2026-11-04',
    tags: ['Claude Code', 'Agents', 'Node.js'],
    href: repo('software-factory'),
  },
];
