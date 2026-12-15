## What I make

A MapLibre web map with a p5.js canvas on top, showing meteorite from the `Meteorite_Landings.csv` file. The map open centred at UBC and zoomed out so most of North America is visible.

## Method

1. I follow Part I (Simple Map) and Part II (Using Data, until step 2) of the tutorial. I run it with a local web server (`python -m http.server`) because the browser does not allow page opened as a file to read the CSV.
2. **Change 1 (initial view):** I change `center` to UBC `[-123.246, 49.2606]` and `zoom` to `3`. Note: in MapLibre the order is longitude first, then latitude. I tried zoom 2 but it show too much of Asia and Europe, and zoom 4 cut the east part of Canada, so 3 is the best on my laptop screen.
3. **Change 2 (design for a user):**
   - *Imagined user:* a teacher in Vancouver.
   - *Question:* "Which meteorites in the file are closest to our school?"
   - *Basemap:* I change from `dark` to `positron` (OpenFreeMap). Positron is pale grey and quiet, so the coloured circles is the first thing you see. The dark one looks nice but the place names are hard to read, and a teacher need to recognize the city where the school is.
   - *Symbols:* circle area follow the mass (I use `sqrt(mass)`), so heavy meteorite is bigger. Colour show if the meteorite was **seen to fall** (orange) or **found later** (blue). I think this is interesting for student because "fall" means somebody actually saw it coming from the sky.
   - *Blend mode:* I use `blendMode(MULTIPLY)`. On a light map, multiply make overlapping circles darker, so places with many meteorite look darker. (On the dark basemap the tutorial use ADD, which make it brighter instead.)
   - *Interaction for the question:* when the teacher click the location of the school, the map draw a pink square there, draw a line to the closest meteorite, and the box on the left show the name, mass and distance in km. For the distance I use the haversine formula that I found online.
4. The sketch only redraw when the map moves (`myMap.on('move', redraw)` and `noLoop()`), not every frame, same idea as in the tutorial.

## Answer: large area with no symbols

The area I choose: **northern Canada** (Northwest Territories, Nunavut, north Quebec). I count in the CSV and there is only about 4 meteorite between latitude 55° and 70° in Canada, but almost 760 in the Sahara.

Two possible reasons:

1. **(From the Using Data page)** The file is not all meteorite in the world. It only have the 5000 *largest* registered meteorite landings from the NASA data. So smaller meteorite that was found in north Canada is just not in this file.
2. **(My own reason, from searching online)** Meteorites are not falling less in north Canada, they are just harder to *find* and *recover* there. I read that most meteorite are found in deserts, hot like the Sahara or cold like Antarctica, because they stay preserved for long time, and a dark rock is easy to see on sand or ice with no plants. North Canada is the opposite: covered by boreal forest, muskeg, lakes and snow, and also very few people live there to find them. So the empty area show where people *search and find*, not where meteorite land.

## Tile provider and key

The tiles and style come from **OpenFreeMap**. It does not ask for a key or account. If I use a provider like MapTiler or Stadia, they would give me a key that goes in the style URL. With the key they can know which map (and website) make the requests, so they can count my usage, block me if I use too much, help debug problems, and charge me money after the free tier.


## Sources I used

- Mappa.js "Using Data" tutorial (say the file is the 5000 largest landings): https://mappa.js.org/docs/using-data.html
- Washington University in St. Louis, Meteorite statistics (most meteorites are found in deserts): https://sites.wustl.edu/meteoritesite/items/some-meteorite-statistics
- Arizona State University Buseck Center, Meteorite locations: https://meteorites.asu.edu/meteorites/meteorite-locations
- Discover Magazine, "Do more meteorites fall on Antarctica?": https://discovermagazine.com/the-sciences/do-more-meteorites-fall-on-antarctica
- MapLibre GL JS API (`project`, `unproject`, `move` event): https://maplibre.org/maplibre-gl-js/docs/API/
- OpenFreeMap: https://openfreemap.org
