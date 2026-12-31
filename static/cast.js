const between = (low, high) => low + Math.random() * (high - low);
for (const character of document.querySelectorAll('.cast img')) {
  for (const [name, low, high, unit] of [
    ['--rise', 0.8, 1.4, 'rem'],
    ['--drift', 0.2, 0.6, 'rem'],
    ['--lean', 1, 5, 'deg'],
    ['--rise-time', 2.4, 4, 's'],
    ['--drift-time', 3.6, 6.5, 's'],
    ['--lean-time', 2.8, 5, 's']
  ])
    character.style.setProperty(name, between(low, high).toFixed(2) + unit);
}
