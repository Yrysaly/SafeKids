const badWords = ['боқ', 'жаман', 'ұят'];

export function filterText(text) {
  return badWords.some(word => text.toLowerCase().includes(word))
    ? '[Жарамсыз контент]'
    : text;
}
