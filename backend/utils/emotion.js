// Very small rule-based emotion detector for prototyping
function detectEmotion(text) {
  if (!text) return 'neutral';
  const t = text.toLowerCase();
  if (/(boos|woedend|irrit|shit|stom)/i.test(t)) return 'angry';
  if (/(gefrustreerd|frustrat|kan niet|niet goed)/i.test(t)) return 'frustrated';
  if (/(bedankt|dank|fijn|goed)/i.test(t)) return 'happy';
  if (/(waarom|niet|onduidelijk)/i.test(t)) return 'confused';
  if (/(snel|spoed|urgent)/i.test(t)) return 'urgent';
  return 'neutral';
}

module.exports = { detectEmotion };
