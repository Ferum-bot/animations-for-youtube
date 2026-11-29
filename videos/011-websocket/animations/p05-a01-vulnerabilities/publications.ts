const thumbnails = 'assets/011-websocket/summary';

export const publications = [
  {
    publisher: 'Eclipse Jetty', date: '16.09.2026',
    title: ['Jetty WebSocket reserved opcode bypasses the frame-size limit,', 'forcing an unbounded pre-validation allocation leading to OOM'],
    image: thumbnails + '/jetty.webp', url: 'https://github.com/jetty/jetty.project/security/advisories/GHSA-85fq-fc5f-7j7g',
  },
  {
    publisher: 'Gitpod · Snyk Labs', date: '27.02.2023',
    title: ['Gitpod remote code execution 0-day vulnerability via WebSockets'],
    image: thumbnails + '/gitpod.webp', url: 'https://labs.snyk.io/resources/gitpod-remote-code-execution-vulnerability-websockets/',
  },
  {
    publisher: 'Claude Code · Anthropic', date: '23.06.2025',
    title: ['Claude Code IDE extensions allow websocket connections', 'from arbitrary origins'],
    image: thumbnails + '/claude.webp', url: 'https://github.com/anthropics/claude-code/security/advisories/GHSA-9f65-56v6-gxw7',
  },
  {
    publisher: 'OpenClaw · Oasis Security', date: '26.02.2026',
    title: ['OpenClaw Vulnerability: Website-to-Local Agent Takeover'],
    image: thumbnails + '/openclaw.webp', url: 'https://www.oasis.security/blog/openclaw-vulnerability',
  },
  {
    publisher: 'Vite', date: '20.01.2025',
    title: ['Any websites were able to send any requests to the development', 'server and read the response'],
    image: thumbnails + '/vite.webp', url: 'https://github.com/vitejs/vite/security/advisories/GHSA-vg6x-rcgg-rjx6',
  },
  {
    publisher: 'Spring', date: '05.04.2018',
    title: ['Remote Code Execution with spring-messaging'],
    image: thumbnails + '/spring.webp', url: 'https://spring.io/security/cve-2018-1270/',
  },
  {
    publisher: 'W2SP · Huang и соавторы', date: '2011',
    title: ['Talking to Yourself for Fun and Profit'],
    image: thumbnails + '/mask.webp', url: 'https://www.ieee-security.org/TC/W2SP/2011/papers/websocket.pdf',
  },
  {
    publisher: 'ws · Node.js', date: '12.11.2026',
    title: ['Memory exhaustion DoS via unbounded automatic pong responses'],
    image: 'assets/011-websocket/memory/incidents/ws.webp', url: 'https://github.com/websockets/ws/security/advisories/GHSA-37g9-w4hg-h9qr',
  },
  {
    publisher: 'The Web Conference · Murley и соавторы', date: '2021',
    title: ['WebSocket Adoption and the Landscape of the Real-Time Web'],
    image: thumbnails + '/www.webp', url: 'https://zanema.com/papers/www21_websockets.pdf',
  },
] as const;
