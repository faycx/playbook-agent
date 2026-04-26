// Minimal, consistent stroke icons — 16px and 20px viewboxes.
const Icon = ({ d, size = 16, stroke = 1.6, fill, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill || 'none'} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" {...p}>
    {typeof d === 'string' ? <path d={d} /> : d}
  </svg>
);

const I = {
  logo: (p) => (
    <svg width={p.size || 20} height={p.size || 20} viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="2" y="2" width="9" height="9" rx="2" fill="currentColor" opacity="0.9"/>
      <rect x="13" y="2" width="9" height="9" rx="2" fill="currentColor" opacity="0.55"/>
      <rect x="2" y="13" width="9" height="9" rx="2" fill="currentColor" opacity="0.7"/>
      <rect x="13" y="13" width="9" height="9" rx="4.5" fill="currentColor"/>
    </svg>
  ),
  home:     (p) => <Icon {...p} d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1v-10.5z" />,
  spark:    (p) => <Icon {...p} d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />,
  folder:   (p) => <Icon {...p} d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  portfolio:(p) => <Icon {...p} d="M3 6h18M3 12h18M3 18h12" />,
  gov:      (p) => <Icon {...p} d="M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M3 20h18M3 10 12 4l9 6" />,
  book:     (p) => <Icon {...p} d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM6 17h12" />,
  chat:     (p) => <Icon {...p} d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.3A8 8 0 1 1 21 12z" />,
  search:   (p) => <Icon {...p} d="M11 19a8 8 0 1 1 5.3-2L21 21M11 19a8 8 0 0 1-8-8" />,
  bell:     (p) => <Icon {...p} d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0" />,
  send:     (p) => <Icon {...p} d="M4 12 21 4l-8 17-2-7z" />,
  arrow:    (p) => <Icon {...p} d="M5 12h14M13 5l7 7-7 7" />,
  check:    (p) => <Icon {...p} d="M4 12l5 5L20 6" />,
  dot:      (p) => <Icon {...p} d="M12 12h.01" stroke={3} />,
  link:     (p) => <Icon {...p} d="M10 14a5 5 0 0 1 0-7l3-3a5 5 0 0 1 7 7l-1.5 1.5M14 10a5 5 0 0 1 0 7l-3 3a5 5 0 0 1-7-7l1.5-1.5" />,
  plus:     (p) => <Icon {...p} d="M12 5v14M5 12h14" />,
  close:    (p) => <Icon {...p} d="M6 6l12 12M18 6 6 18" />,
  alert:    (p) => <Icon {...p} d="M12 3 2 21h20zM12 10v5M12 18h.01" stroke={1.8} />,
  sparkle:  (p) => <Icon {...p} d="M12 3l1.8 4.5L18 9l-4.2 1.5L12 15l-1.8-4.5L6 9l4.2-1.5zM19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" stroke={1.4} />,
  users:    (p) => <Icon {...p} d="M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a6 6 0 0 1 12 0M16 4a4 4 0 0 1 0 8M18 14a6 6 0 0 1 4 6" />,
  shield:   (p) => <Icon {...p} d="M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6z" />,
  file:     (p) => <Icon {...p} d="M6 3h8l4 4v14H6zM14 3v4h4" />,
  bolt:     (p) => <Icon {...p} d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  ext:      (p) => <Icon {...p} d="M14 3h7v7M10 14 21 3M21 14v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h6" />,
  settings: (p) => <Icon {...p} d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" stroke={1.2}/>,
  route:    (p) => <Icon {...p} d="M6 18V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v9M6 6v.01M18 18v.01" />,
  filter:   (p) => <Icon {...p} d="M3 5h18M6 12h12M10 19h4" />,
  grip:     (p) => <Icon {...p} d="M8 6h.01M8 12h.01M8 18h.01M16 6h.01M16 12h.01M16 18h.01" stroke={3}/>,
  clock:    (p) => <Icon {...p} d="M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z" />,
  branch:   (p) => <Icon {...p} d="M6 3v12M6 21v-2M18 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM6 21a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM6 15c0-5 12-3 12-9" />,
};

window.I = I;
