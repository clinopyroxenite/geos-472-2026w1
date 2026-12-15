# Exploratory Lab 1: Vancouver bikeways – which street gets which bikeway?


## Link to map

- Live map: https://clinopyroxenite.github.io/geos-472-2026w1/lab-1/index.html
- Maputnik link: https://maplibre.org/maputnik/?style=https://clinopyroxenite.github.io/geos-472-2026w1/lab-1/vancouver-bikeways-style.json

## Files in this folder

| File | What it is |
|---|---|
| `index.html` | the page, made from the template in the lab. I add a legend with checkboxes (to show/hide each bikeway type with `setFilter`) and a popup on click |
| `vancouver-bikeways-style.json` | the style I saved from Maputnik |
| `bikeways_clean.geojson` | my data layer (about 1.4 MB) |
| `screenshot.png` | screenshot of the map |

## Data

The bikeway data come from the **City of Vancouver Open Data Portal** (Open Government Licence – Vancouver). The original file have 3,774 line segments. Before using it I:

- keep only segments with status `Active` (3,765), remove 9 that are `Temporarily Removed`;
- keep only the fields I need (street name, route name, bikeway type, road class, AAA, surface, snow removal, year);
- round the coordinates to 5 decimals (around 1 m) so the file is smaller (about 1.4 MB).

The context layers come from the OpenFreeMap vector tiles (OpenMapTiles schema). I start from the **Positron** style in Maputnik and delete most of the layers.

## Method

1. In Maputnik, I open the Positron style from `https://tiles.openfreemap.org/styles/positron`.
2. I upload `bikeways_clean.geojson` to my GitHub Pages, then in Maputnik: Data Sources → Add New Source → GeoJSON (URL) with my github.io address.
3. Add Layer → type `line`, source `bikeways`. The `line-color` is a data function (`match` on `bikeway_type`) with 4 colours. The `line-width` is a zoom function that is also different for each type.
4. Using View → Inspect, I check each basemap layer, and delete the ones that don't help explain the bikeways (buildings, rail, airport, highway shields, piers, footpaths, road casings, most place labels). In the end I keep only 32 layers. Minor roads and all street names appear only from zoom 15.
5. I recolour the context to be quiet and low contrast, and change the order so the bikeways are on top of the roads but under the city labels.
6. I tried to add a hillshade (elevation tiles) because I thought hills could explain the bike routes, but at city scale it mostly show the North Shore mountains, outside the data, and it made the map heavier. So in the final version I removed it.
7. I save the style from Maputnik, put it with `index.html` in my GitHub Pages `lab-1` folder, and change the centre and zoom in the HTML.

## Reflective analysis

**Who it is for and what I chose.** I design this map for someone who is curious how the Vancouver bikeway network is organised, like a resident, a planning student or a cyclist that choose where to ride. The question is "which kind of street gets which kind of bikeway?". When I cross the bikeway type with the City's road class (counting segments), the pattern is quite clear: about 97% of local street bikeways are on residential streets, about 80% of painted lanes are on arterial or secondary arterial roads, and protected lanes are mostly off-street paths (44%) or on arterials (37%). Because of this, every context layer need to help the reader see this pattern. I keep **water and parks**, because the seawall and off-street paths follow them; a **muted road hierarchy**, so painted lanes can be read against the arterials; a **beige residential land-use fill**, so the local street bikeways read inside the residential grid; and the **city boundary** (dashed), because the data stop at the city limit, and without it the reader would wonder why the lines end in a straight edge. Everything else I delete, which is selection and omission in generalisation. The context colours are desaturated and low contrast so the four strong line colours stand out as figure on ground, following Muehlenhaus (2014, ch. 5) about using muted colour on base maps. The four colours are also chosen to be different in hue *and* the line width is different, so the type is still readable even if colour is hard to see.

**More than one zoom level.** At city scale the map show only the structure of the network: thin lines, only city and water names, and neighbourhood names start at zoom 12. Street names come only from zoom 15, so detail appear when a reader is looking at a few blocks. The line width is a zoom function that is different by type: protected lanes are always the widest, then painted, then local street, and all of them grow from about 0.5–1 px at zoom 10 to 3–6 px at zoom 17. The residential fill fade from 0.9 to 0.4 opacity between zoom 10 and 17 so it does not cover the street detail. Jones (2010, pp. 58–65) explain that multiscale maps need different generalisation and symbolisation at each scale, and this is what I try to do with the min zoom and zoom functions. On the page I add two interactions that support the question: checkboxes in the legend to show or hide each type (so you can see where only one type lives), and a popup with street name, road class and year built.

**Did it work, and what to improve.** I think the quiet context work: the bikeways read first and the pattern of local streets in the residential grid and painted lanes on arterials is visible around zoom 13–14. But there are some problems. First, my idea that terrain shape the network did not really hold inside the city, so I removed the hillshade; this is a hypothesis that tested weak. Second, the basemap continue outside the city boundary but the data does not, so it can look like "Burnaby has no bikeways", when actually it is just missing from the dataset; fading the area outside the city would fix it. Third, the residential fill comes from OpenStreetMap tags but my percentages come from the City's road classes, two different sources, so they not match perfectly. Fourth, my percentages count segments, not length, and downtown look dense partly because the street grid is fine; I should normalise by street length before saying anything about density. Technically this map is type 3 (vector tiles styled in the browser) with a GeoJSON data layer drawn by the browser.

## Map critique and collaboration

I did not do the peer critique due to my health issues. AI used for translating all of the documentation I found on the internet and explaining the terms for me.

## Credits and sources

- Bikeway data: City of Vancouver Open Data Portal, Open Government Licence – Vancouver: https://opendata.vancouver.ca/explore/dataset/bikeways/
- Basemap: OpenFreeMap (https://openfreemap.org), OpenMapTiles schema, data © OpenStreetMap contributors.
- Tools: Maputnik (https://maplibre.org/maputnik/), MapLibre GL JS 5.24.0.
- Jones, C. E. (2010). Cartographic Theory and Principles. In M. Haklay (Ed.), *Interacting with Geospatial Technologies*, pp. 42–49 and 58–65.
- Muehlenhaus, I. (2014). *Web Cartography*, ch. 5 (colour) and ch. 6 (typography).
- Lee, A. Mapbox guide to web cartography (from the lab page).
