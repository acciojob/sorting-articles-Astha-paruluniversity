//your JS code here. If required.
const bands = ['The Plot In You', 'The Devil Wears Prada', 'Pierce the Veil', 'Norma Jean', 'The Bled', 'Say Anything', 'The Midway State', 'We Came as Romans', 'Counterparts', 'Oh, Sleeper', 'A Skylit Drive', 'Anywhere But Here', 'An Old Dog'];

// Function to remove a / an / the from start
function strip(bandName) {
  return bandName.replace(/^(a |the |an )/i, '').trim();
}

// Sort using stripped name
const sortedBands = bands.sort((a, b) => {
  if (strip(a) > strip(b)) return 1;
  else return -1;
});

// Show in <ul id="band">
document.querySelector('#band').innerHTML =
  sortedBands.map(band => `<li>${band}</li>`).join('');