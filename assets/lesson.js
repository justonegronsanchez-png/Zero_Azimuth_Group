// This portfolio example uses only the text below. No student data or network requests.
const wording = {
  en: {
    'sample-label': 'Sample exercise',
    instruction: 'Show your work.',
    question: 'Three bags hold 14 marbles each. How many marbles are there in all?',
    model: 'Three rows, each with ten purple marbles and four orange marbles.',
    show: 'Show the steps',
    hide: 'Hide the steps',
    answer: '42 marbles'
  },
  de: {
    'sample-label': 'Beispielaufgabe',
    instruction: 'Zeige deinen Rechenweg.',
    question: 'In 3 Beuteln sind jeweils 14 Murmeln. Wie viele Murmeln sind es insgesamt?',
    model: 'Drei Reihen mit jeweils zehn lila und vier orangefarbenen Murmeln.',
    show: 'Rechenweg anzeigen',
    hide: 'Rechenweg ausblenden',
    answer: '42 Murmeln'
  }
};

const languageSwitch = document.querySelector('.toggle');
const languages = languageSwitch.querySelectorAll('button');

function setLanguage(language) {
  document.getElementById('exercise').lang = language;
  document.getElementById('sample-label').lang = language;
  for (const [id, text] of Object.entries(wording[language])) {
    document.getElementById(id).textContent = text;
  }
  for (const item of languages) {
    item.setAttribute('aria-pressed', String(item.lang === language));
  }
}

for (const item of languages) {
  item.addEventListener('click', () => setLanguage(item.lang));
}
languageSwitch.hidden = false;
document.querySelector('.prompt').hidden = false;
