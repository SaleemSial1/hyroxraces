# Design

hyroxraces.com is an independent race guide with the pace of a sports editorial, not a plain document and not a luxury landing page.

The pages are plain HTML. Shared styles live in `/css/style.css` (self-hosted fonts, then the colour and type tokens, then the layout). There is no build step.

## Direction

Hallmark Sport stays the system: cool night ink, concrete paper, Saira Condensed, Albert Sans, and one volt fill. The ui-ux-pro-max search had pointed at liquid glass, a luxury serif, and gold. That combination is the cream-and-serif cluster Hallmark and Impeccable treat as a default, so it was not used. The premium feel comes from a full-bleed photograph, a left-weighted gradient so the type stays readable, a course plate over the picture, and a dark/light rhythm. Depth is a hard overlap, not a blur.

## Imagery

Photographs are Pexels training pictures stored in the repo as AVIF and WebP. They are not HYROX logos and not photographs from HYROX events. The hero is a rower in a dim gym. Station cards use gym photographs of the closest matching effort. Credits, including two cases where the picture is a rope pull rather than the named machine, are on `/credits/`.

## Signature

The first screen is the course: a 1 km run, then a station, eight times, set on the photograph. Wall balls sit on the volt fill. Weights stay a ruled sheet in kilograms as printed in the Season 26/27 singles rulebook, with pounds as a labeled conversion.

## Type

Display is uppercase Saira Condensed. Body is Albert Sans. JetBrains Mono is only for measurements. The header is the one sticky element.

The logo is not that display face. It is a drawn mark of eight station posts, the last one in volt and taller, beside the name hyroxraces set in Albert Sans. The file is `/logo/hyroxraces.svg`. The favicon is the same eight posts. The four font files in `/fonts/` are the Latin woff2 files previously loaded through Fontsource.
