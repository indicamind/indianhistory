// IAST from the same Devanagari text that is displayed by the reader.
// This avoids mixing the spelling or numbering of different editions.
const consonants = Object.fromEntries([... 'कखगघङचछजझञटठडढणतथदधनऩपफबभमयरऱलळऴवशषसहक़ख़ग़ज़ड़ढ़फ़य़'].map((letter, i) => [letter, ['k','kh','g','gh','ṅ','c','ch','j','jh','ñ','ṭ','ṭh','ḍ','ḍh','ṇ','t','th','d','dh','n','n','p','ph','b','bh','m','y','r','r','l','ḷ','ḻ','v','ś','ṣ','s','h','k','kh','g','j','ḍ','ḍh','ph','y'][i]]));
const vowels = {'अ':'a','आ':'ā','इ':'i','ई':'ī','उ':'u','ऊ':'ū','ऋ':'ṛ','ॠ':'ṝ','ऌ':'ḷ','ॡ':'ḹ','ए':'e','ऎ':'e','ऍ':'ê','ॲ':'ê','ऐ':'ai','ओ':'o','ऒ':'o','ऑ':'ô','औ':'au'};
const signs = {'ा':'ā','ि':'i','ी':'ī','ु':'u','ू':'ū','ृ':'ṛ','ॄ':'ṝ','ॢ':'ḷ','ॣ':'ḹ','े':'e','ॆ':'e','ॅ':'ê','ै':'ai','ो':'o','ॊ':'o','ॉ':'ô','ौ':'au'};
const marks = {'ं':'ṃ','ः':'ḥ','ँ':'m̐','\u0900':'m̐','ऽ':'’','ॐ':'oṃ','।':'|','॥':'||','॰':'.','\u0971':'','्':''};
// The Vedic nasal signs carry sound even when surrounded by pitch marks.
// Keep a pluta numeral after the nasal so it stays with its syllable.
function normalizeVedicNasals(text) {
  return text.replace(/(२?३)?[ꣳꣷ]/g, 'ं$1');
}

function toIAST(text) {
  const letters = [...normalizeVedicNasals(text.normalize('NFC')).replace(/[\u200b-\u200d\ufeff\u093a\u093b\u093c\u094f\u0951-\u0957\u1cd0-\u1cff\ua8e0-\ua8ff]/g, '')];
  let result = '';
  for (let i = 0; i < letters.length; i++) {
    const c = letters[i];
    if (consonants[c]) {
      result += consonants[c];
      if (signs[letters[i + 1]]) result += signs[letters[++i]];
      else if (letters[i + 1] === '्') i++;
      else result += 'a';
    } else if (vowels[c]) result += vowels[c];
    else if (signs[c]) result += signs[c];
    else if (c in marks) result += marks[c];
    else if (/[०-९]/.test(c)) result += String(c.charCodeAt(0) - 0x0966);
    else if (/[\u0900-\u097f]/.test(c)) throw new Error('Unsupported Devanagari character: ' + c);
    else result += c;
  }
  return result.replace(/\|\|/g, ' || ').replace(/(?<!\|)\|(?!\|)/g, ' | ').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
}
module.exports = { toIAST, normalizeVedicNasals };
