# Design

hyroxraces.com is a race-programme page, not a sportswear advert and not a luxury landing page.

## Direction

Hallmark dealt three themes for an editorial race guide. Sport was the one whose material matches a marshal's card: cool concrete paper, blue-black ink, Saira Condensed for display, Albert Sans for reading, and a single volt fill. Editorial was a magazine. Ink was a library catalogue. The ui-ux-pro-max search suggested liquid glass, Cormorant, and a gold accent. That combination is the cream-and-serif cluster both Hallmark and Impeccable treat as a default, so it was not used.

## Signature

The first screen is the course: a 1 km run, then a station, eight times. Wall balls, the last station, sit on the volt fill. Weights are a ruled sheet in kilograms as printed in the Season 26/27 singles rulebook, with pounds shown as a labeled conversion.

## Type and colour

Tokens live in `src/styles/global.css` and `src/styles/tokens.css`. Display is uppercase Saira Condensed at a line-height of at least 1.02. Body is Albert Sans. JetBrains Mono is only for measurements. Labels, navigation, and table-style captions stay in the body face, sentence case.

## Diagram

The eight-station order is drawn as a vertical rail. A horizontal steps diagram is capped at seven stages and, at 1280px, would shrink below readable type on a 375px screen. The rail keeps one accent, uses no arrows between neighbours, and puts the run on its own line so the 8 x 1 km pattern is visible without a second hue.
