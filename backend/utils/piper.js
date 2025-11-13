const { execFile } = require('child_process');
const path = require('path');

// Simple wrapper that calls an external Piper binary if configured,
// otherwise returns a mocked audio path for development.
function synthesize(text, outPath, opts = {}) {
  return new Promise((resolve, reject) => {
    const piperPath = process.env.PIPER_PATH;
    if (!piperPath) {
      // create a small silent wav as mock
      const fp = outPath || path.join(__dirname, '..', 'audio', `mock_${Date.now()}.wav`);
      // ensure directory
      require('fs').mkdirSync(path.dirname(fp), { recursive: true });
      require('fs').writeFileSync(fp, Buffer.from([]));
      return resolve(fp);
    }
    const args = ['--text', text, '--model', process.env.VOICE_MODEL || '', '--outfile', outPath];
    execFile(piperPath, args, (err) => {
      if (err) return reject(err);
      resolve(outPath);
    });
  });
}

module.exports = { synthesize };
