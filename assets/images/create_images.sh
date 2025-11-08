#!/bin/bash

# Create a simple 1x1 transparent PNG
# PNG header + IHDR chunk (1x1, 8-bit RGBA) + IDAT + IEND
echo -ne '\x89PNG\r\n\x1a\n' > icon_temp.png
echo -ne '\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x06\x00\x00\x00\x1f\x15\xc4\x89' >> icon_temp.png
echo -ne '\x00\x00\x00\nIDATx\x9cc\x00\x01\x00\x00\x05\x00\x01\r\n-\xb4' >> icon_temp.png
echo -ne '\x00\x00\x00\x00IEND\xaeB`\x82' >> icon_temp.png

cp icon_temp.png icon.png
cp icon_temp.png favicon.png
rm icon_temp.png
