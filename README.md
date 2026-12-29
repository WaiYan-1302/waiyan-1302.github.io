# Blue Hour • Seagulls
Open site/index.html, or publish the contents of site/ on GitHub Pages. The four interactions and the water renderer remain from v2.

Edit source/Fingerstyle.pxo in Pixelorama. Five layers hold a locked seated base, the breathing hoodie, head, wind-driven locks and individual picking fingers. The same fretted chord is held throughout. The base includes the wrist and forearm. Export all visible layers, 16 frames in one horizontal row, 160 × 192 each, transparent, 100% scale without margins. Replace site/assets/guitar.png. Playback is 8 fps, a two-second loop. Reduced motion displays frame one. The original static scene reference and empty template are also included.

To update a separate copy of Blue Hour v2, replace site/assets/guitar.png and change player.width/160,12 to player.width/160,8 in site/scene.js.

## Soft wind revision
Open source/Breeze.pxo in Pixelorama to edit the 480 × 480 platform. Layers from bottom up are concrete, static contact shadows and moving plants. The loop is 32 frames at 8 fps. The web renderer uses eight local sprite strips so it never has to redraw or distort the concrete to move a plant. Trailing vines and moss stay stationary. source/BlueHour-Crest.pxo is the first-frame scene layout. Hover outlines, text and ocean effects are supplied by the browser.

For each wind-* strip in site/assets.js, use the first two item values as frame width and height. Subtract (16, 22) from the corresponding scene position to get the crop origin in Breeze.pxo. Solo the top layer, crop a copy, and export all frames in one untrimmed row without spacing. The lower two layers export at full size to platform.png and plant-shade.png. Keep the new assets.js and site/assets together when updating a previous copy.

## Rotary phone edition
Hover or focus the phone for the contact address. A mouse click or keyboard activation opens the email composer. On touchscreens, tap once to reveal the address, then tap again to compose. Nothing sends automatically. Publishing the site makes the address public. Change it in copy.phone in site/scene.js.

The phone and its contact shadow use the same 38 × 34 origin. Open source/phone.pxo to edit the cord and body, dial, receiver and shadow. Hide the shadow when exporting phone.png, then solo the shadow to export phone-shade.png. The four frames in ruins.pxo are separate concrete variants, arranged horizontally in ruins.png. Caustic rotation and waterline shading run in the browser. The static scene layout is source/BlueHour-Crest.pxo.

## Waterline
The phone and contact shadow are 38 × 34 with a larger invisible touch target. The exposed concrete is drawn after the ocean displacement pass. Each concrete block sits above water. The four groups of 16 frames in waterline.pxo follow the four variants in ruins.pxo in order. Export as one untrimmed horizontal strip.

## Seagull flight
Edit source/Seagull.pxo in Pixelorama. Four layers hold the far wing, body and tail, near wing, and head. Export all 16 frames in one transparent 1024 × 64 horizontal strip, untrimmed and without padding, as site/assets/gull.png. The scene layout contains only fixed objects. The browser handles flight and the moving shadows.

Adjust settings in site/gulls.js. The first flock enters after a short delay. Once the last bird exits, the next group waits another 9–22 seconds. Each flock independently picks 1–6 birds, a direction, a shallow arc and a cruising speed. Wingbeats and glide durations vary within a group. Reduced motion disables flights. No build step or network access is needed.
