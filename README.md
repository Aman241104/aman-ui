# aman-ui

18 React components from my portfolio and from sites I have built: receipts and stamps, scroll stories, a folding box, a record deck, loaders and menus.
Each one is a single file with its CSS inside. They need React 19 and nothing else. MIT licence.

Live previews, props and code: **https://aman-patel.me/components**

## Install one

In a project with a `components.json`:

```bash
npx shadcn@latest add https://aman-patel.me/r/receipt.json
```

Or copy a file from [`src/`](https://github.com/Aman241104/aman-ui/tree/main/src) into your project. To get all of them:

```bash
git clone https://github.com/Aman241104/aman-ui
```

```jsx
import Receipt from "@/components/receipt";

<Receipt title="Corner Café" lines={[["Flat white", "3.80"]]} total="3.80" footer="Thank you" />
```

## Components

### Controls

- [Ink theme toggle](https://aman-patel.me/components/ink-theme-toggle): Light and dark change by bleeding across the screen like ink, starting at the button.
- [Copy button](https://aman-patel.me/components/copy-button): Copies an email or a command, says that it did, and still works where the clipboard API is blocked.

### Data

- [Odometer](https://aman-patel.me/components/odometer): A number that rolls into place, digit by digit, when it appears and whenever it changes.
- [Status list](https://aman-patel.me/components/status-list): Services with a live dot, response time and a thin latency bar. Readable without colour.

### Forms

- [Tear-off flyer](https://aman-patel.me/components/tear-off-tabs): The notice-board flyer: a phone number on paper strips, and each click tears one off.
- [Carbon-copy form](https://aman-patel.me/components/carbon-form): A two-part form pad: send it, the top sheet lifts off and the customer keeps the copy.
- [Swatch fan](https://aman-patel.me/components/swatch-fan): A paint-deck colour picker: riveted strips in a fan, and the chosen one slides up.

### Images

- [Proof slider](https://aman-patel.me/components/proof-slider): Before and after on one sheet with crop marks. Drag, tap or use the arrow keys.

### Navigation

- [Print head](https://aman-patel.me/components/print-head): A printer head at the foot of long content that names the section you are reading and counts lines fed.
- [Folded leaflet](https://aman-patel.me/components/fold-out): Questions and answers on a folded sheet; each panel unfolds from its crease.

### Shop

- [Thermal receipt](https://aman-patel.me/components/receipt): Receipt paper with torn zig-zag edges and dotted leaders that feeds out of the printer in steps.
- [Ticket stub](https://aman-patel.me/components/ticket): A ticket with punched notches, a tear-off stub and a barcode drawn from its own number.
- [Opening hours](https://aman-patel.me/components/shop-hours): A week of opening hours that says if the shop is open now, in the shop's own time zone.
- [Quantity prices](https://aman-patel.me/components/price-breaks): Type or slide a quantity: the price break, the total and an honest hint when more costs less.

### Text

- [Split-flap board](https://aman-patel.me/components/split-flap): Departure-board lettering that riffles through the alphabet and folds into the new word.
- [Drawn signature](https://aman-patel.me/components/signature): A handwritten name that writes itself, then underlines itself with one stroke of the pen.
- [Leaning wordmark](https://aman-patel.me/components/lean-letters): A giant word whose letters stand up toward the pointer and hop when tapped.
- [Rubber stamp](https://aman-patel.me/components/rubber-stamp): Worn ink in a double frame that comes down on the page when it scrolls into view.

## Colours and fonts

Components take your page's text colour. Most also read `--paper`, `--ink` and `--accent`, so set those once for light and once for dark.

## Good to know

- Reduced motion is respected, and controls are real HTML controls.
- The CSS uses React 19's `<style href precedence>`, which puts each style in the head once.

Made by [Aman Patel](https://aman-patel.me).
