type IconName =
  | 'arrow-left'
  | 'arrow-right'
  | 'building'
  | 'calendar'
  | 'close'
  | 'download'
  | 'download-cloud'
  | 'file-text'
  | 'flashlight'
  | 'gamepad'
  | 'global'
  | 'home'
  | 'image'
  | 'info'
  | 'palette'
  | 'play'
  | 'refresh'
  | 'search'
  | 'share'
  | 'share-forward'
  | 'tag'
  | 'user'

const iconPaths: Record<IconName, string> = {
  'arrow-left': 'M15 18l-6-6 6-6',
  'arrow-right': 'M9 18l6-6-6-6',
  building: 'M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01',
  calendar: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  close: 'M18 6 6 18M6 6l12 12',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  'download-cloud': 'M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2M12 12v9M8 17l4 4 4-4',
  'file-text': 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  flashlight: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
  gamepad: 'M6 12h4M8 10v4M15 13h.01M18 11h.01M17.3 5H6.7a4 4 0 0 0-3.9 3.1L2 14a4 4 0 0 0 3.9 5c1.5 0 2.8-.8 3.5-2h5.2c.7 1.2 2 2 3.5 2a4 4 0 0 0 3.9-5l-.8-5.9A4 4 0 0 0 17.3 5z',
  global: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z',
  image: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3.5 5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm12.5 7-5-5L5 21',
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 14v-4m0-4h.01',
  palette: 'M12 2a10 10 0 0 0 0 20h1.5a2.5 2.5 0 0 0 0-5h-.5a2 2 0 0 1 0-4h3a6 6 0 0 0 6-6A10 10 0 0 0 12 2zM7.5 10.5h.01M10.5 7.5h.01M14.5 7.5h.01',
  play: 'M6 4l14 8-14 8V4z',
  refresh: 'M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.35-4.35',
  share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98',
  'share-forward': 'M15 5l7 7-7 7M22 12H9a6 6 0 0 0-6 6v1',
  tag: 'M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
}

export function AppIcon({
  className = 'h-4 w-4 shrink-0',
  filled = false,
  name,
}: {
  className?: string
  filled?: boolean
  name: IconName
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={filled ? 1.5 : 2}
      viewBox="0 0 24 24"
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}
