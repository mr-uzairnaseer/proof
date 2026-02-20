import re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

with open('new_svg.txt', 'r', encoding='utf-8') as f:
    svg = f.read()

html = re.sub(r'(?s)<div class="balance-illustration">.*?</div>', svg, html)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
