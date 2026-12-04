"""Orthography helpers. The book uses the compact Uzbek Latin letters ş ç ö ğ.
compact() converts standard Uzbek Latin (sh, ch, o‘, g‘) into that form.
"""
import re

APOS = "'‘ʻ’`"

def _caseword(src, rep):
    return rep

def compact(s, vocab=None):
    """Convert sh/ch/o‘/g‘ -> ş/ç/ö/ğ.
    If vocab is given, a word is converted only when its converted form is a known book word
    (protects English/foreign words). Words with o‘/g‘ apostrophes are always converted."""
    def conv_word(w):
        orig = w
        # o‘ g‘ (but not English possessive o's / g's at word end)
        w2 = re.sub(r"([oO])[" + APOS + r"](?!s\b)", lambda m: 'ö' if m.group(1) == 'o' else 'Ö', w)
        w2 = re.sub(r"([gG])[" + APOS + r"](?!s\b)", lambda m: 'ğ' if m.group(1) == 'g' else 'Ğ', w2)
        had_apos = (w2 != w)
        def sh(m):
            a, b = m.group(1), m.group(2)
            up = a.isupper()
            if a in 'sS':
                return 'Ş' if up else 'ş'
            return 'Ç' if up else 'ç'
        w3 = re.sub(r"([sScC])([hH])", sh, w2)
        if vocab is None or had_apos:
            if vocab is not None and w3 != w2 and w3.lower() not in vocab:
                return w2  # apostrophe part converted, but leave unknown sh/ch
            return w3
        if w3 == orig:
            return orig
        return w3 if w3.lower() in vocab else orig
    return re.sub(r"[A-Za-zÀ-ÿŞşÇçÖöĞğ" + APOS + r"]+", lambda m: conv_word(m.group(0)), s)

def fix_hyphen(s):
    s = re.sub(r'([a-zşçöğ])- (?!(?:va|yoki|hamda|and|or)\b)([a-zşçöğ])', r'\1-\2', s)
    s = re.sub(r'(\d)- (yil|asr|bölim|rasm|jadval|bob|tartib|qator|ustun|marta|son)', r'\1-\2', s)
    s = re.sub(r'(\d)– (\d)', r'\1–\2', s)
    return s

if __name__ == '__main__':
    tests = ["To'sish (okklyuziya)", "chunki yaqinroqdagi kayakchining boshi", "Ro‘yxatdan o‘tish",
             "Pepper's ghost", "Mashhur L.L. Bean etigi", "SHAKLLANTIRISH", "Shibata", "g‘ayritabiiy"]
    for t in tests:
        print(t, '->', compact(t))
