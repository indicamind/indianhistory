const {toIAST,normalizeVedicNasals} = require('./sanskrit-transliteration');

function writtenForms(text) {
  // Ignore the accented numeral of a Vedic kampa within a form, but
  // retain ordinary digits as word boundaries. Keep in sync with Reading.swift.
  return normalizeVedicNasals(text.normalize('NFC')).replace(/[१३]\u0952\u0951/g,'')
    .replace(/[\u0951-\u0957\u1cd0-\u1cff\ua8e0-\ua8ff\u200b-\u200d]/g,'')
    .match(/[\u0900-\u0963]+/g) || [];
}

// Keep each occurrence in source order. One written form may represent
// several joined words, and repeated forms can have different meanings.
function compileGlosses(verse, rows) {
  const forms = writtenForms(verse.sanskrit);
  if (!Array.isArray(rows) || !forms.length || rows.length !== forms.length) {
    throw Error('Incomplete word meanings for ' + verse.id);
  }
  return forms.map((form, i) => {
    const row = rows[i];
    const error = 'Invalid word meaning for ' + verse.id + ' word ' + (i+1) + ' (' + form + ')';
    if (!Array.isArray(row) || row.length !== 2 || row[0] !== form) throw Error(error);
    const parts = Array.isArray(row[1]) ? row[1] : [row];
    if (!parts.length) throw Error(error);
    return parts.map(part => {
      if (!Array.isArray(part) || part.length !== 2) throw Error(error);
      const [text,meaning] = part;
      if (typeof text !== 'string' || !text.trim() || typeof meaning !== 'string' || !meaning.trim()) {
        throw Error(error);
      }
      return {text,roman:toIAST(text),meaning};
    });
  });
}

module.exports = {writtenForms, compileGlosses};
