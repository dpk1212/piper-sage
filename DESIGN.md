---
name: Adventures of Piper Sage
description: A Christmas detective comic played as an evidence corkboard.
colors:
  cork: "#835426"
  cork-deep: "#5a3416"
  paper: "#f3e6c8"
  cream: "#fff6e4"
  ink: "#1c140e"
  ink-soft: "#3d2c1e"
  yarn: "#b42318"
  masthead: "#d1261c"
  cork-night: "#4a2a12"
  panel-night: "#140e0a"
  comic-border: "#0d0906"
typography:
  display:
    fontFamily: "Archivo Black, sans-serif"
    fontSize: "clamp(1.05rem, 4.4vw, 1.55rem)"
    fontWeight: 400
    lineHeight: 1.05
  body:
    fontFamily: "Literata, Palatino Linotype, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo Black, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 400
    letterSpacing: "0.08em"
rounded:
  none: "0"
  pin: "50%"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
components:
  button-primary:
    backgroundColor: "{colors.yarn}"
    textColor: "{colors.cream}"
    typography: "{typography.display}"
    padding: "14px 14px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "14px 14px"
  photo-paper:
    backgroundColor: "#f4ead4"
    textColor: "{colors.ink}"
    padding: "7px 7px 8px"
  open-case:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "12px 14px 12px 12px"
---

# Adventures of Piper Sage

## Overview

The game is one evidence corkboard. Comic panels open when a case starts, then the board returns. The series title is drawn comic lettering on torn paper. Comic pictures of Piper, Tiger, Big Dog, and the couple sit on the cork. Mystery play happens by touching the pictures: windows, collars, paw prints, shelves, catalog cards, polaroids, and accusation pins.

Anti-reference: a generic mystery menu of title, continue, and a single portrait. Flat CSS cork, CSS pin circles, and labeled giveaway buttons standing in for the pictures.

## Colors

Cork brown is the ground, taken from the photographic cork plate. Paper and cream carry cards, captions, and speech balloons. Ink is the reading color. Yarn red is the only action and accusation color. Masthead red belongs to the comic title plate. Comic panels sit on panel-night with a comic-border edge.

## Typography

Archivo Black is the comic display and control voice: chapter titles, Open Case, rail labels, speaker names. Literata is the reading face for captions, balloons, and puzzle prompts. Body measure stays near 68 characters.

## Layout

Phone first. The cork fills the viewport. Masthead at the top, Piper and Tiger, two comic couple pictures, Big Dog beside the chapter card, Open Case as a gift card, rail at the bottom. On a laptop the comic pictures sit in one pinned row, so the gift card still lands in the first viewport. Comic scenes and puzzles keep a black-bordered panel on the cork.

## Elevation & Depth

Photographs, cards, and the masthead lift off the cork with a soft offset shadow. Pins sit on top of paper. Empty pin holes are photographic punctures multiplied into the cork. Yarn is a photographic fiber strip, not a drawn line.

## Shapes

Paper is rectangular and slightly rotated. Pins are circular photographic brass heads. The masthead is a torn plate. Comic panels use a hard black border. No rounded app cards.

## Components

**Corkboard.** Photographic cork, scattered empty holes, brass pins, yarn, photo paper.

**Open Case.** Gift-and-magnifier cutout at card scale, red title, torn paper, brass pin.

**Comic panel.** Image, caption strip, speech balloon with a hard tail. The picture drifts, the caption wipes in, and the balloon pops.

**Cutscene.** A full-night comic beat that interrupts the case: time stamp, drifting picture, caption, balloon. Tap the picture or Continue to stay with the night.

**Picture puzzle.** The artwork is the control. Hotspots stay invisible until a brass pin drops on a found place. A wrong tap shakes the panel.

**Accusation board.** Suspect and evidence photographs pinned on cork. A chosen photograph takes a brass pin.

**Rail.** Case Board, Chapters, Clues, set on cork at the bottom.

**Preview.** A separate page at `/preview/`. Comic pictures fill the viewport. A thin photographic cork rim stays around the comic. The masthead is pinned. Captions and balloons stay. Turn the page is the only action. No puzzles, clues, or accusation.

Motion: pins drop, yarn draws, panels wipe in, pictures drift, captions wipe, balloons pop, cutscene stamps slam, the polaroid flips, the solved stamp slams. Reduced motion keeps the state change and drops the travel.

## Do's and Don'ts

- Do use the photographic cork, brass pin, yarn, torn paper, and masthead plates.
- Do keep Piper, Tiger, Big Dog, and the couple readable as faces.
- Do gate progress with clicks on the pictures and the physical cards.
- Do keep every person and Tiger on the board as comic art.
- Don't invent surviving pages from the lost original comic.
- Don't replace cork, pins, or yarn with CSS gradients, circles, or strokes.
- Don't put the solving answer on a labeled button when the picture can be touched.
