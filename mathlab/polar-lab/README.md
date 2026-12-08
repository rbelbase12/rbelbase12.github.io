# Polar Coordinates Lab

A four-step interactive lesson on polar coordinates, in one `index.html` (plain HTML, CSS and JavaScript on canvas; no libraries, no build step, no API keys).

1. **Convert points.** The relation x = r cos θ, y = r sin θ, r = √(x² + y²), tan θ = y/x, with the quadrant rule for θ. Drag a point or type into either form and see the worked steps. Practice questions accept any equivalent answer (including negative r).
2. **Plot r against θ.** Type r = f(θ) (or choose a preset, with sliders a, b, n), see a table of values and the rectangular r–θ graph. The graph is split into parts at the zeros and peaks of r.
3. **Carry each part onto the xy-plane.** The xy-plane with a polar grid sits side by side with the r–θ graph, so slider changes show in both at once. The curve is drawn as students move the θ slider; step through the parts one at a time with an explanation of each (which way θ points, whether r grows or shrinks, whether r is negative), trace each part, or show all. Shows the equation in x and y for the presets.

4. **Area in polar form.** Where A = ½∫r² dθ comes from (sectors), area between two curves, five worked examples, and an exact step-by-step answer for curves students type in (sums and products of θ, sin kθ, cos kθ).

A math keyboard (θ, π, √, sin, cos, …) opens under any function input.

Created by Rajib Belbase. Reference: James Stewart, Daniel Clegg and Saleem Watson, *Calculus*, 9th edition (Cengage), Chapter 10.

## Add it to the Mathlab tab

Put the `polar-lab` folder next to your other labs, then link it from your Mathlab page, for example:

```html
<a href="polar-lab/">Polar Coordinates Lab</a>
```

## Put it on GitHub Pages

1. Add `index.html` to a repository (or a folder such as `polar-lab/` in your existing site repo).
2. Settings → Pages → Source: "Deploy from a branch", pick `main` and `/ (root)`.
3. The lab appears at `https://<your-username>.github.io/<repo>/` (or `/polar-lab/`).
