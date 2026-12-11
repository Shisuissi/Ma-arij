#!/usr/bin/env python3
"""Bouwt dist/index.html: de app met de inhoudslaag (content/core.js) erin gezet.
Zo werkt de gepubliceerde pagina ook als een viewer losse scripts blokkeert.
Gebruik:  python3 -I tools/bouw.py   en publiceer daarna dist/index.html als index.html."""
import os,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s=open(R+"/index.html",encoding="utf-8").read()
c=open(R+"/content/core.js",encoding="utf-8").read()
assert "</script" not in c.lower()
tag='<script src="content/core.js"></script>'
assert tag in s
s=s.replace(tag,"<script>\n"+c+"\n</script>",1)
open(R+"/dist/index.html","w",encoding="utf-8").write(s)
print("dist/index.html gebouwd:",len(s),"tekens")
