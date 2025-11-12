export const SETUP_STEPS = [
  {
    id: 1,
    title: 'Prerequisites',
    description: 'Node.js, PM2, audio tools',
    details: 'Ensure Node 18+, git, sox/ffmpeg are available',
    commands: [
      { description: 'Check node', code: 'node -v' },
      { description: 'Check npm', code: 'npm -v' }
    ]
  }
]
