import { withBase } from '../utils/paths';

// ============================================================================
// Contact links & resume path (place resume PDF at public/cv.pdf).
// Leaving any value empty ('') automatically hides that link/button in the UI.
// ============================================================================
const CONTACT_EMAIL = 'e.ferrari449@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/enzo-ferrari-dev/';
const CV_PATH = 'cv.pdf'; // Resolves via withBase() -> public/cv.pdf

// TODO: Adjust English level / Hero role if needed.
const ENGLISH_LEVEL =
  'Spanish (Native) · English (B2 Upper-Intermediate — technical reading & communication)';
const HERO_ROLE = 'Full-Stack & Backend Developer · Systems Engineering Student';

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteMeta {
  handle: string;
  fullName: string;
  role: string;
  location: string;
  timezone: string;
  email?: string;
  githubUrl: string;
  linkedinUrl?: string;
  cvPath?: string;
  cvLabel: string;
  availability: {
    active: boolean;
    label: string;
  };
  footerNote: string;
}

export interface HeroData {
  headline: string;
  role: string;
  subheadline: string;
  contextLine: string;
  coreStack: string[];
}

export interface FlowNode {
  layer: string;
  label: string;
  detail: string;
}

export interface FlowSideNode {
  label: string;
  detail: string;
  relation: string;
}

export interface ArchitectureFlow {
  summary: string;
  nodes: FlowNode[];
  integrations?: FlowSideNode[];
}

export interface TechnicalDecision {
  title: string;
  rationale: string;
}

export interface LayeredStackGroup {
  layer: string;
  items: string[];
}

export interface PreviewSnippet {
  filename: string;
  lines: string[];
}

export interface ProjectCaseStudy {
  problemGoal: string;
  architectureFlow: ArchitectureFlow;
  decisions: TechnicalDecision[];
  stackByLayer: LayeredStackGroup[];
  previewSnippet: PreviewSnippet;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  role: string;
  status: 'shipped' | 'active' | 'archived';
  summary: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  previewImage?: string;
  previewAlt?: string;
  previewCaption?: string;
  featured: boolean;
  caseStudy: ProjectCaseStudy;
}

export interface StackCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface AboutHighlight {
  label: string;
  value: string;
}

export interface AboutData {
  heading: string;
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export interface PortfolioData {
  meta: SiteMeta;
  nav: NavItem[];
  hero: HeroData;
  projects: Project[];
  stack: StackCategory[];
  about: AboutData;
}

/**
 * Single source of truth for all portfolio content.
 * Edit this file to update projects, links, screenshots, technical stack, or bio.
 */
export const portfolio: PortfolioData = {
  meta: {
    handle: 'enzo.dev',
    fullName: 'Enzo Ferrari',
    role: HERO_ROLE,
    location: 'Rosario, Santa Fe, Argentina',
    timezone: 'UTC-3',
    email: CONTACT_EMAIL || undefined,
    githubUrl: 'https://github.com/Enzo-09',
    linkedinUrl: LINKEDIN_URL || undefined,
    cvPath: CV_PATH ? withBase(CV_PATH) : undefined,
    cvLabel: 'Resume / CV',
    availability: {
      active: true,
      label: 'Open to part-time remote roles (Trainee / Junior)',
    },
    footerNote: 'Built with Vite, React, TypeScript & Tailwind CSS.',
  },

  nav: [
    { label: 'Projects', href: '#projects' },
    { label: 'Stack', href: '#stack' },
    { label: 'About', href: '#about' },
  ],

  hero: {
    headline: 'Enzo Ferrari',
    role: HERO_ROLE,
    subheadline:
      'Building full-stack web applications, Linux/eBPF observability tooling, and local LLM automation pipelines. Targeting part-time remote Trainee/Junior roles in full-stack, backend, or infrastructure.',
    contextLine: 'Rosario, AR (UTC-3) · ES / EN · UTN FRRo',
    coreStack: ['TypeScript', 'React', 'Node.js', 'Python', 'Go', 'Docker'],
  },

  projects: [
    {
      slug: 'yt-story-lab',
      title: 'yt-story-lab',
      year: '2026',
      role: 'Solo Author',
      status: 'active',
      summary:
        'Automated multi-channel video production and publishing studio (EN/ES) orchestrating local LLM scripting, neural TTS, Whisper subtitle alignment, FFmpeg rendering, and Playwright workflows.',
      tags: [
        'Python',
        'FastAPI',
        'React',
        'TypeScript',
        'Ollama',
        'Kokoro ONNX',
        'faster-whisper',
        'FFmpeg',
        'Playwright',
      ],
      repoUrl: 'https://github.com/Enzo-09/proyecto_verano_2026-2027',
      liveUrl: undefined,
      previewImage: undefined,
      featured: true,
      caseStudy: {
        problemGoal:
          'Producing long-form narration videos across multiple English and Spanish channels manually is repetitive, expensive on cloud APIs, and fragile to re-run when a single step fails. The goal was a local-first, deterministic studio that automates scripting, voice synthesis, alignment, rendering, thumbnails, and upload packaging under strict data contracts.',
        architectureFlow: {
          summary:
            'A FastAPI control plane and background worker drive four idempotent stages validated by Pydantic v2 contracts and persisted in SQLite.',
          nodes: [
            { layer: 'control', label: 'FastAPI + Worker', detail: 'React UI & job queue' },
            { layer: 'stage 01', label: 'Ollama LLM', detail: 'Outline, script & QA' },
            { layer: 'stage 02', label: 'TTS + Whisper', detail: 'Kokoro ONNX / Edge-TTS' },
            { layer: 'stage 03', label: 'FFmpeg', detail: 'Video & subtitle render' },
            { layer: 'stage 04', label: 'Playwright / YT', detail: 'Thumbnails & upload' },
          ],
          integrations: [
            {
              label: 'Pydantic v2 + SQLite',
              detail: 'Strict stage contracts & run state tracking',
              relation: 'Validates every stage handoff',
            },
            {
              label: 'Externalized YAML / Prompts',
              detail: 'Per-channel EN/ES configs & pronunciation lexicon',
              relation: 'Zero hardcoded prompts in Python',
            },
          ],
        },
        decisions: [
          {
            title: 'Strict stage idempotency with Pydantic contract validation',
            rationale:
              'Each stage (01_script -> 04_package) validates existing artifacts against src/models.py before executing and skips recomputation unless --force is passed. This eliminates wasted GPU/TTS time when iterating on downstream rendering or thumbnails.',
          },
          {
            title: 'Literal FFmpeg/ffprobe command logging via shlex.join',
            rationale:
              'Complex filtergraphs are hard to debug inside Python subprocesses. Logging the exact shell-escaped command before every invocation makes any failed render immediately reproducible in a terminal.',
          },
          {
            title: 'Global --test-mode (30–45s artifacts) + 60+ pytest modules',
            rationale:
              'Running full-length media pipelines during development is slow. A built-in short-run mode paired with automated tests for continuity, Spanish pipelines, and audio sync catches regressions in seconds.',
          },
        ],
        stackByLayer: [
          { layer: 'Backend & CLI', items: ['Python 3.11+', 'FastAPI', 'Uvicorn', 'Pydantic v2', 'Typer', 'SQLite'] },
          { layer: 'AI & Media', items: ['Ollama', 'Kokoro ONNX', 'Edge-TTS', 'faster-whisper', 'FFmpeg / ffprobe', 'Pillow'] },
          { layer: 'Automation', items: ['Playwright', 'YouTube Data API (OAuth2)', 'YAML Channel Configs'] },
          { layer: 'Frontend & QA', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Pytest'] },
        ],
        previewSnippet: {
          filename: 'pipeline.sh · 4-stage idempotent run',
          lines: [
            '$ uv run python -m src.cli run --channel horror_nosleep_en --test-mode',
            '[01_script]   ollama -> outline + fact-sheet + qa-gate     [ok · 12.4s]',
            '[02_audio]    kokoro-onnx + faster-whisper word alignment  [ok · 4.1s]',
            '[03_video]    ffmpeg (shlex logged) -> 1080p + subtitles   [ok · 6.8s]',
            '[04_package]  playwright thumbnail + youtube metadata      [ok · 2.3s]',
          ],
        },
      },
    },
    {
      slug: 'rayos-x',
      title: 'Rayos X — Linux eBPF Telemetry',
      year: '2026',
      role: 'Solo Author',
      status: 'active',
      summary:
        'Real-time observability and process-control dashboard for Linux built on C/eBPF CO-RE probes, a Go daemon, WebSockets, and a React/Zustand visualization interface.',
      tags: [
        'C / eBPF',
        'Go',
        'WebSockets',
        'React',
        'TypeScript',
        'Zustand',
        'React Flow',
        'react-globe.gl',
      ],
      repoUrl: 'https://github.com/Enzo-09/mapa_servicios',
      liveUrl: undefined,
      previewImage: undefined,
      featured: true,
      caseStudy: {
        problemGoal:
          'Traditional Linux monitoring tools rely on noisy /proc polling and scatter process trees, outbound connections, and file access across separate utilities. The goal was a low-overhead, kernel-driven observability tool with live topology/GeoIP visualization and safe process/network controls.',
        architectureFlow: {
          summary:
            'Kernel eBPF CO-RE probes emit events over a ring buffer to a Go daemon that enriches, evaluates rules, and streams batched JSON frames over local WebSockets.',
          nodes: [
            { layer: 'kernel', label: 'C / eBPF CO-RE', detail: 'exec, net & openat probes' },
            { layer: 'transport', label: 'BPF RingBuf', detail: 'Zero-polling event stream' },
            { layer: 'daemon', label: 'Go Enrich + Rules', detail: '/proc, DNS, GeoIP & alerts' },
            { layer: 'stream', label: 'WS Hub (127.0.0.1)', detail: 'Local-only event dispatch' },
            { layer: 'client', label: 'React + Zustand', detail: 'React Flow & 3D Globe' },
          ],
          integrations: [
            {
              label: 'internal/control Guard',
              detail: 'Immutable allow/deny list protecting PID 1, systemd, Wayland & loopback',
              relation: 'Validates freeze / kill / block_net in Go',
            },
            {
              label: 'MaxMind GeoIP + ASN',
              detail: 'Offline IP-to-country/ASN resolution via maxminddb-golang',
              relation: 'Feeds react-globe.gl arcs',
            },
          ],
        },
        decisions: [
          {
            title: 'CO-RE eBPF with cilium/ebpf + bpf2go instead of BCC/cgo',
            rationale:
              'Avoids runtime LLVM compilation and cgo overhead, shipping a self-contained Go binary with embedded eBPF bytecode that runs across modern BTF-enabled Linux kernels.',
          },
          {
            title: 'Per-CPU scratch maps & BPF_MAP_TYPE_RINGBUF for verifier safety',
            rationale:
              'eBPF enforces a strict 512-byte stack cap. Storing 128-byte openat filenames in BPF_MAP_TYPE_PERCPU_ARRAY and tracking ringbuf drops in a counter map keeps probes verifier-compliant under burst load.',
          },
          {
            title: 'Immutable Go-side safety guard + client-side WebSocket batching',
            rationale:
              'Control actions (kill, freeze, block_net) are validated in Go against a hardcoded protection list so neither UI bugs nor user error can terminate Hyprland, systemd, or loopback traffic. On the frontend, throttling and circular buffers prevent Zustand re-render storms.',
          },
        ],
        stackByLayer: [
          { layer: 'Kernel / eBPF', items: ['C (eBPF CO-RE)', 'vmlinux.h / BTF', 'BPF_MAP_TYPE_RINGBUF', 'bpf2go'] },
          { layer: 'Daemon / Backend', items: ['Go 1.25', 'cilium/ebpf', 'gorilla/websocket', 'maxminddb-golang'] },
          { layer: 'Frontend / Viz', items: ['React 19', 'TypeScript', 'Zustand', '@xyflow/react', '@dagrejs/dagre', 'react-globe.gl', 'Tailwind CSS v4'] },
        ],
        previewSnippet: {
          filename: 'bpf/monitor.c · kernel event struct',
          lines: [
            '// 8-byte aligned kernel -> userspace ringbuf event (64 bytes)',
            'struct event {',
            '  __u64 timestamp_ns;  __u32 type;  __u32 pid;  __u32 ppid;',
            '  __u8  daddr[16];     __u16 dport; __u8 family; __u8 proto;',
            '  __u8  comm[TASK_COMM_LEN]; // streamed to Go via BPF_MAP_TYPE_RINGBUF',
            '};',
          ],
        },
      },
    },
    {
      slug: 'tp-ds-fqrs',
      title: 'El Súper Gestor (TP_DS_FQRS)',
      year: '2026',
      role: 'Full-Stack Developer (Team of 3)',
      status: 'shipped',
      summary:
        'Full-stack management platform for Software Development at UTN FRRo (grade: 10/10) with role-based workflows, HTTP-only JWT auth, MySQL/MikroORM persistence, and Mercado Pago Checkout Pro.',
      tags: [
        'React',
        'TypeScript',
        'Node.js',
        'Express',
        'MikroORM',
        'MySQL',
        'JWT',
        'Mercado Pago',
        'Docker',
      ],
      repoUrl: 'https://github.com/Enzo-09/TP_DS_FQRS',
      liveUrl: undefined,
      previewImage: undefined,
      featured: true,
      caseStudy: {
        problemGoal:
          'Build a complete, production-structured client-server web application for UTN FRRo Software Development supporting multi-role workflows (administrators, bureaucrats, heroes, villains), secure session management, real online fine payments, and single-command containerized evaluation.',
        architectureFlow: {
          summary:
            'A React SPA communicates over REST with an Express/TypeScript API backed by MikroORM + MySQL 8.0 and integrates Mercado Pago Checkout Pro for fine settlement.',
          nodes: [
            { layer: 'client', label: 'React 19 SPA', detail: 'Vite, Router, Leaflet' },
            { layer: 'auth / api', label: 'Express API (TS)', detail: 'JWT cookies & RBAC' },
            { layer: 'orm', label: 'MikroORM', detail: 'Entities & auto-seeder' },
            { layer: 'database', label: 'MySQL 8.0', detail: 'Healthchecked container' },
          ],
          integrations: [
            {
              label: 'Mercado Pago Checkout Pro',
              detail: 'POST /checkout/preferences + server-side payment verification',
              relation: 'Linked to fines via external_reference',
            },
            {
              label: 'Docker Compose Stack',
              detail: 'Frontend, Backend, MySQL 8.0 & Adminer orchestration',
              relation: 'One-command startup & schema sync',
            },
          ],
        },
        decisions: [
          {
            title: 'JWT stored in HTTP-only cookies instead of localStorage',
            rationale:
              'Combined bcryptjs password hashing with cookie-parser and role-checking middleware on Express routes so session tokens cannot be read by client-side JavaScript (XSS mitigation).',
          },
          {
            title: 'Server-side Mercado Pago payment verification via external_reference',
            rationale:
              'Instead of trusting redirect query params from the browser, the backend queries Mercado Pago /v1/payments/search using MULTA-{id} before marking a fine as paid.',
          },
          {
            title: 'Full Docker Compose environment with healthchecks and automated tests',
            rationale:
              'Waiting on MySQL healthchecks before booting Express and running MikroORM schema sync + seeding guaranteed identical behavior during grading, backed by node:test + Supertest and Vitest suites.',
          },
        ],
        stackByLayer: [
          { layer: 'Frontend', items: ['React 19', 'Vite', 'Tailwind CSS v4', 'React Router', 'React Hook Form', 'Axios', 'Leaflet'] },
          { layer: 'Backend', items: ['Node.js', 'Express', 'TypeScript', 'JWT (HTTP-only cookies)', 'bcryptjs'] },
          { layer: 'Data & Payments', items: ['MikroORM', 'MySQL 8.0', 'Mercado Pago Checkout Pro REST API'] },
          { layer: 'Infra & Testing', items: ['Docker', 'Docker Compose', 'Adminer', 'node:test + Supertest', 'Vitest'] },
        ],
        previewSnippet: {
          filename: 'docker-compose.yml · 4-service stack (grade: 10/10)',
          lines: [
            '$ docker compose up --build -d',
            '✔ metahumano-mysql     (MySQL 8.0 · healthcheck ready :3309)',
            '✔ metahumano-backend   (Express + TS + MikroORM sync  :3000)',
            '✔ metahumano-frontend  (React 19 + Vite + Tailwind    :5173)',
            '✔ metahumano-adminer   (DB inspection UI              :8080)',
          ],
        },
      },
    },
    {
      slug: 'arch-dotfiles',
      title: 'Arch Linux Workstation Dotfiles',
      year: '2025',
      role: 'Solo Author',
      status: 'archived',
      summary:
        'Version-controlled Arch Linux desktop environment configuration covering Qtile window manager, Alacritty, Fish shell, Rofi, Picom, systemd user units, and package manifests.',
      tags: ['Arch Linux', 'Qtile', 'Fish', 'Alacritty', 'Rofi', 'Picom', 'systemd'],
      repoUrl: 'https://github.com/Enzo-09/dotfiles',
      liveUrl: undefined,
      previewImage: undefined,
      featured: true,
      caseStudy: {
        problemGoal:
          'Keep a keyboard-driven Arch Linux workstation auditable and recoverable after fresh installs or window manager experiments, without relying on heavy desktop environments.',
        architectureFlow: {
          summary:
            'A Git-tracked configuration tree maps X11 startup, window management, shell ergonomics, and user-level systemd services from a single repository.',
          nodes: [
            { layer: 'packages', label: 'pkglist.txt', detail: 'Explicit pacman manifest' },
            { layer: 'session', label: '.xinitrc + systemd', detail: 'Autostart & user units' },
            { layer: 'wm', label: 'Qtile + Picom', detail: 'Tiling WM & compositor' },
            { layer: 'tools', label: 'Alacritty / Fish / Rofi', detail: 'Terminal & launcher' },
          ],
          integrations: [
            {
              label: 'Fallback WM Profiles',
              detail: 'qtile_seguro & qtile_backup snapshots',
              relation: 'Safe recovery on config errors',
            },
          ],
        },
        decisions: [
          {
            title: 'Fallback Qtile profiles alongside active configs',
            rationale:
              'Keeping known-good backup profiles (qtile_seguro) in the repo prevented broken Python WM syntax edits from locking out the desktop session.',
          },
          {
            title: 'Tracked pacman package manifest (pkglist.txt)',
            rationale:
              'Separating explicit package state from dotfile configs simplified auditing dependencies and rebuilding the workstation cleanly.',
          },
          {
            title: 'Minimal X11 + user systemd startup chain',
            rationale:
              'Bootstrapping Picom, Rofi, rclone, and session services via .xinitrc and systemd user units kept idle RAM low and served as the foundation before moving to CachyOS + Hyprland + Quickshell.',
          },
        ],
        stackByLayer: [
          { layer: 'OS & Init', items: ['Arch Linux', 'systemd (user units)', '.xinitrc', 'pacman'] },
          { layer: 'Window Manager', items: ['Qtile', 'Picom', 'Rofi'] },
          { layer: 'Shell & Tooling', items: ['Fish', 'Bash', 'Alacritty', 'rclone'] },
        ],
        previewSnippet: {
          filename: '.config/ · tracked workstation layout',
          lines: [
            'dotfiles/',
            '├── pkglist.txt        # explicit Arch package manifest',
            '├── .xinitrc           # lightweight X11 session bootstrap',
            '└── .config/',
            '    ├── qtile/         # tiling WM + qtile_seguro fallback',
            '    ├── alacritty/     # GPU terminal · fish/ · rofi/ · picom/',
            '    └── systemd/       # user-level background services',
          ],
        },
      },
    },
  ],

  stack: [
    {
      id: 'languages',
      title: 'Languages',
      description: 'Primary languages used across full-stack apps, backend APIs, and systems tooling.',
      items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'C (eBPF)', 'SQL', 'Bash'],
    },
    {
      id: 'backend-fullstack',
      title: 'Backend & Full-Stack',
      description: 'Web frameworks, APIs, ORMs, and relational databases.',
      items: [
        'React',
        'Node.js',
        'Express',
        'FastAPI',
        'MySQL',
        'SQLite',
        'MikroORM',
        'Tailwind CSS',
        'WebSockets',
      ],
    },
    {
      id: 'systems-infra',
      title: 'Systems / Linux / Networking',
      description: 'Linux systems, containers, VPNs, and enterprise networking labs.',
      items: [
        'Linux',
        'Docker & Compose',
        'eBPF / Linux Kernel',
        'systemd',
        'Tailscale & WireGuard',
        'Cisco & Fortinet Labs',
        'Enterprise Network Design',
      ],
    },
    {
      id: 'ai-automation',
      title: 'AI & Automation',
      description: 'Local LLM orchestration, media processing, and browser automation.',
      items: [
        'Ollama (Local LLMs)',
        'faster-whisper',
        'Kokoro ONNX / Edge-TTS',
        'FFmpeg / ffprobe',
        'Playwright',
        'Pydantic Contracts',
      ],
    },
  ],

  about: {
    heading: 'About',
    paragraphs: [
      "I'm a 4th-year Information Systems Engineering student at UTN FRRo (Universidad Tecnológica Nacional — Facultad Regional Rosario) in Rosario, Santa Fe, Argentina. I'm currently looking for a part-time remote Trainee or Junior Software Engineer role in full-stack, backend, or infrastructure/networking.",
      'My work spans TypeScript/React and Node.js/Python web applications, local LLM and media automation pipelines, and low-level Linux observability using eBPF and Go. Alongside software development, I actively practice enterprise network design and self-hosted infrastructure (Docker, Tailscale, WireGuard, Cisco/Fortinet labs).',
      'Outside of web and backend work, I enjoy tinkering with Linux environments (running CachyOS with Hyprland and Quickshell) and prefer straightforward architectures, explicit data contracts, and reproducible setups over unnecessary abstraction.',
    ],
    highlights: [
      { label: 'Education', value: '4th-year Information Systems Engineering — UTN FRRo' },
      { label: 'Location', value: 'Rosario, Santa Fe, Argentina (UTC-3)' },
      { label: 'Languages', value: ENGLISH_LEVEL },
      { label: 'Target Role', value: 'Part-time remote Trainee / Junior SWE' },
    ],
  },
};

// Normalize any relative project previewImage paths for subpath deployments (e.g. GitHub Pages).
for (const project of portfolio.projects) {
  if (project.previewImage) {
    project.previewImage = withBase(project.previewImage);
  }
}
