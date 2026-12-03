"""Fix page-name keys in a site's meta_tags.php (run ON THE SERVER copy; that file holds
server-only settings, so it is patched in place, never replaced).

  * $ch/$de/$at['Kontakt']  -> ['kontakt']   (the page URL is /kontakt, lookup is case-sensitive)
  * $se uses Danish page names and $dk Swedish ones (the texts are in the right language):
    rename the keys so .se/.dk pages find their title and description again

Only those array keys are touched; everything else in the file stays byte-for-byte the same.
Usage: python3 patch_meta_tags.py <meta_tags.php>   (writes the file in place, prints changes)
"""
import re
import sys

DA = ["talenter", "clubber-spejdere", "priser", "privatlivspolitik", "vilkaer-og-betingelser"]
SV = ["talanger", "klubbar-scouter", "prissaettning", "integritetspolicy", "allmaenna-villkor"]
TO_SV = dict(zip(DA, SV))   # for $se lines
TO_DA = dict(zip(SV, DA))   # for $dk lines

path = sys.argv[1]
raw = open(path, "rb").read()
text = raw.decode("utf-8")
changes = 0

def fix(m):
    global changes
    var, key = m.group(1), m.group(2)
    new = key
    if var in ("ch", "de", "at") and key == "Kontakt":
        new = "kontakt"
    elif var == "se" and key in TO_SV:
        new = TO_SV[key]
    elif var == "dk" and key in TO_DA:
        new = TO_DA[key]
    if new != key:
        changes += 1
    return f"${var}['{new}']"

text = re.sub(r"(?m)^\$(ch|de|at|se|dk)\['([^']*)'\]", fix, text)
open(path, "wb").write(text.encode("utf-8"))
print(f"{path}: {changes} keys renamed")
