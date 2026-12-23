40 RANDOM POKÉMON SPRITES — INSTALLATION

1. Extract the ZIP. Copy the contents of its images folder directly into the existing images folder in your Pokédex project. If a matching PNG already exists, keep a backup before replacing it.
2. In pokemon.html, replace the current Random Discovery section with random-discovery.html's contents.
3. In pokemon.js, leave the Groudon/Kyogre/Rayquaza theme code intact. Replace the existing randomizer section (starting at let randomButton) with randomizer-code.txt.
4. To expand the directory too, replace the existing directory section with directory-code.html's contents. Do not nest the new directory inside another pokemon-grid container.
5. Append style-additions.css to the end of style.css. Reload pokemon.html.

The 40 sources are mixed-generation front sprites from the PokéAPI sprite repository (https://github.com/PokeAPI/sprites). Pokémon artwork belongs to its respective rights holders; this is an unofficial fan project. Keep the source credit on the site. The downloaded pixel art is resized by nearest-neighbor scaling to 192x192 and 384x384 to maintain sharp edges and transparency; scaling adds no new native artwork detail.
Every PNG was checked by reading its actual alpha channel, including fully transparent pixels, fully opaque pixels and transparent original canvas corners. See transparency-check.csv for every source and exact pixel counts.
