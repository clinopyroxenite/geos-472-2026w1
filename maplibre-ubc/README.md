## What I make

A MapLibre map of the **UBC Vancouver parking facilities** (point data). The map is for a student or visitor who drive to campus and want to know: *where can I park, is there accessible stalls, is there EV charger, and how much is it?*

## Method

1. **Choosing the data.** I look in https://github.com/UBCGeodata and choose the `ubcv-parking` repository, file `geojson/ubcv_parking_www.geojson`. It has 46 points.
2. **Attribute I map.** Before coding I look at the attributes in the GitHub preview (click on the points). I choose:
   - `FAC_DISABLED` ("1" = has accessible parking stalls, "0" = no) → mapped with **colour**, because it is a yes/no (nominal) category, and colour hue is good for category.
   - `FAC_EV` ("1" = has EV charging) → mapped with **size** (bigger circle).
   - `FAC_RATE`, `FAC_HOURSDAY` → too long to show as symbol, so I put them in the popup.
3. **Getting the raw URL.** I open the developer tools, go to the Network tab, reload the GitHub page, and find the request that start with `https://raw.githubusercontent.com/...`. The URL is:
   `https://raw.githubusercontent.com/UBCGeodata/ubcv-parking/master/geojson/ubcv_parking_www.geojson`
   When I open it in the browser it show only raw text, no GitHub interface, so it is correct.
4. **Map.** I make the map with `new maplibregl.Map` with the OpenFreeMap `positron` style, centre at UBC and zoom 14.3. I choose positron because it is light and simple, so the blue and orange dots are easy to see over the campus buildings.
5. **Source and layer.** `map.addSource('parking', { type: 'geojson', data: url })` then `map.addLayer` with `type: 'circle'`.
6. **Paint properties with expressions:**
   - `circle-color` use a `match` expression that read `FAC_DISABLED`: blue `#1f78b4` for "1", orange `#e66101` for others. I choose blue and orange because from what I read, this pair is still different for most people with colour blindness (red/green is not).
   - `circle-radius` use `interpolate` on zoom, and inside it a `match` on `FAC_EV`. So the circles get bigger when you zoom in, and EV ones are always bigger than normal ones.
   - white `circle-stroke` so the circles are visible when they are on top of each other or on grey buildings.
7. **Popup.** When you click a circle, a popup show the name, rate, hours, accessible yes/no and EV yes/no. This tell the reader something the symbol alone cannot tell (the price and the hours).
8. **Legend.** I add a small legend box in HTML so the reader know what blue, orange and big circle mean.

## Findings

- 26 of the 46 facilities have accessible stalls, and 7 have EV charging.
- Many facilities do not have a rate in the data (the popup then say "not listed").
- It is a little bit confusing that the values are text `"1"` and not number `1`. My first `match` with number `1` did not work and all circles were orange. I found it by looking at the data again, then I change it to `'1'` with quotes.

## Who publish the data and on what terms

From the README in the `ubcv-parking` repository: the data is made by UBC for the UBC Parking website. It is a join between the GIS facilities data and the parking database. It is published under the **Open Data Commons Public Domain Dedication and License (PDDL) v1.0**, so anyone can use it. I still put the credit "UBC Geodata" in the map attribution.


## Sources I used

- UBC Geodata parking repository and README: https://github.com/UBCGeodata/ubcv-parking
- MapLibre style spec – circle layer and expressions: https://maplibre.org/maplibre-style-spec/layers/ and https://maplibre.org/maplibre-style-spec/expressions/
- MapLibre example, display a popup on click: https://maplibre.org/maplibre-gl-js/docs/examples/
- ColorBrewer (colour-blind safe colours): https://colorbrewer2.org
