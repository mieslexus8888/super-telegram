// Simple personality helper that injects human-like fillers and variations
function applyPersonality(text, options = {}) {
  const fillers = ["Ehh", "Uhh", "Hmm", "Nou"];
  const catchphrases = ["Laat me even kijken", "Oké, prima"];
  let out = text;
  if (Math.random() < 0.15) {
    out = `${fillers[Math.floor(Math.random() * fillers.length)]}, ${out}`;
  }
  if (Math.random() < 0.08) {
    out = `${out} ${catchphrases[Math.floor(Math.random() * catchphrases.length)]}`;
  }
  return out;
}

module.exports = { applyPersonality };
