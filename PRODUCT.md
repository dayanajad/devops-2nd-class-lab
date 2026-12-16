# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Set by the DevOps class lab: React (Vite) frontend deployed as static files on Cloudflare Pages at `dayana-lab.click`; Node.js (Express) backend on an AWS EC2 instance at `api.dayana-lab.click`. The backend stores data in JSON files (no database), as the lecturer's example does. Dayana handles deployment, DNS, Docker and CI; the code must run with plain `npm` commands and be configurable through environment variables.

## Users

- **Primary:** recruiters and hiring engineers in Malaysia (and relocation-friendly employers) screening for **entry-level Cloud Engineer / DevOps Engineer** roles. They arrive from a resume, LinkedIn or a job application, spend under two minutes, and want to know: can this person actually do the work, and are they honest about their level?
- **Secondary:** Dayana's DevOps lecturer, who reviews the site as the end-to-end deployment homework (frontend on Cloudflare Pages, backend on EC2, connected over HTTPS).

## Product Purpose

A personal portfolio for Dayana Jad that turns a junior's lack of production experience into visible evidence of learning speed: real projects, deployed, broken, fixed and documented. Success: a recruiter leaves believing "Dayana learns fast, builds real things and is honest about their level", and has a one-click way to contact Dayana or open the resume, GitHub or LinkedIn.

## Positioning

Most junior cloud portfolios list logos. This one is itself a deployed two-tier system: the page talks to its own backend on EC2 and shows that connection live. Combined with a documented, failover-tested Terraform project and a dated learning log (first terminal in May 2025 → AWS SAA in Oct 2026), the claim "learns fast" is shown, not asserted.

## Operating Context

Viewed on desktop during screening and on phones from LinkedIn. The backend may be offline (the EC2 instance will be destroyed after grading to save cost); the frontend must stay fully useful with the backend down and degrade gracefully, with static fallback content.

## Capabilities and Constraints

- Backend: health check, live server status (EC2 instance metadata via IMDSv2, uptime, response time), project data, contact form saved to a JSON file, a small playful counter.
- No email sending (no SES) for now; contact messages are stored on the server.
- CORS restricted to the portfolio's own origins.
- **Do not overclaim.** No "production experience", no invented metrics, no testimonials. Lab work is labelled as lab work, guided work as guided.
- HackLab 2025 is not featured (Dayana asked to leave it out).

## Brand Commitments

- Dark only (space grey). A light "silver" finish was built and then removed at Dayana's request (2026-12-17) because it didn't look good. Do not reintroduce a light theme unless asked.
- Personal touches Dayana asked for: pink, cats, music, a soft and kind personality; it must still read as professional to recruiters.
- Teaching background is context, not the personality of the site: mention it briefly as transferable skill, don't build the identity around it.
- Voice: plain, honest, warm, specific. First person.
- Name: Dayana Jad. Domain: dayana-lab.click.

## Evidence on Hand

- Resume (Dec 2026): Cloud Engineer (entry-level), AWS SAA-C03 (Oct 2026), Microsoft Power BI Data Analyst cert (Coursera, Jan 2025), 42 Kuala Lumpur Core (May 2025–present), B.Teaching (Hons) Mathematics, IPG Pulau Pinang, 2016–2020, CGPA 3.57; Academic Coordinator & Teacher, SK Likas, Kota Kinabalu, Apr 2021–May 2024.
- Credly badge: https://www.credly.com/badges/47df5fcb-bf78-4962-b256-2509eccc923c/public_url
- Flagship project: github.com/dayanajad/highly-available-wordpress-aws — 7 modules, 74 resources, 2 AZs, deployed, web and DB failover tested, two deploy bugs fixed, destroyed; architecture diagrams and deploy screenshots in the repo.
- Labs: GitLab CI/CD pipeline (build/test/deploy, pytest, Docker-in-Docker, registry); EC2 + Nginx class lab; Docker Compose workshop.
- 42 projects: minishell, born2beroot, NetPractice, philosophers, minitalk, push_swap, cub3d, so_long, get_next_line, libft, ft_printf, CPP 00–04.
- LinkedIn posts on first DevOps class and first CI/CD pipeline.
- No professional photo (only passport photos); no testimonials; no production metrics. Do not fabricate any.

## Product Principles

1. Show, don't claim: every skill on the page points to something built.
2. Honest about level: "junior, learns fast" is the pitch, not a weakness to hide.
3. The site is a project too: its own architecture is part of the portfolio.
4. Works when the backend is down.
5. Warm, not cute: personality lives in details, never at the cost of scanability.

## Accessibility & Inclusion

WCAG AA contrast in both themes, full keyboard navigation, respects `prefers-reduced-motion`.
