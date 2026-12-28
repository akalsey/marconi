# Using Marconi

Basecoat is the component library. Marconi is a theme over it, plus a few small pieces Basecoat doesn't have. For markup and behavior, use the [Basecoat docs](https://basecoatui.com). This file covers only what Marconi adds or changes.

## Rules for apps

- Write Basecoat markup. Check there before making a component.
- Set colors with the variables below. Never write a hex value in an app.
- Every screen that lets you do something has one filled button, for the main thing. The rest are outline or ghost. One destructive alert at most.
- Corners are square. Only dots, radio buttons, and switch and slider handles are round.
- No shadows or gradients.
- Go easy on lines. The dotted line under the app's name is the only decorative one, and it never runs the width of the window. Separate things with space, or with a card's flat fill. Hairlines go between table rows and nowhere else: not under headers, not between sections. Don't put a card in a card.
- Every app has a dark sidebar or a dark top bar. That's where most of the color is, so without one a screen looks unfinished.
- Tables go straight on the page, not in a card.
- Sentence case everywhere.
- The script face, Sacramento, is for the app's name and empty-state titles. It's too thin for anything else, and for anything under 32px.
- When all is well, a screen has no color but the main button. Color beyond that means something.

## Dark mode

Put `class="dark"` on `html`. Every color has a dark value, so apps need no dark rules of their own. Light mode is green-black text on white, with pale green fills and a charcoal sidebar or top bar. Dark mode is neutral charcoal throughout.

## What Marconi adds

### App name

```html
<div class="marconi-app"><strong>Garden</strong><span id="tape"></span></div>
<script>document.getElementById('tape').outerHTML = Marconi.tape('Garden')</script>
```

Goes in the sidebar's `header`. On a sign-in screen, add `data-size="lg"` to the `div` for the large version. `Marconi.tape()` is in `marconi.js` and returns a line whose dots are spaced by the name, so each app's is its own. It's decoration, so always show the name as text too. If the app sets a content security policy, `img-src` has to allow `data:`.

### Top bar

For apps with a handful of pages, or that avoid JavaScript. Basecoat's sidebar needs a script to open on a phone; this doesn't.

```html
<header class="marconi-bar">
  <div>
    <a class="marconi-app" href="/"><strong>Garden</strong></a>
    <nav aria-label="Main"><a href="/" aria-current="page">Beds</a><a href="/crops">Crops</a></nav>
    <form>you@example.com <button class="btn" data-variant="link" data-size="xs">Sign out</button></form>
  </div>
</header>
```

It runs the full width of the window. It has no dotted line: that belongs in the sidebar and on sign-in screens, where it's about as wide as the name. Set `--marconi-width` to match the width of the page content; it starts at 1200px. On a phone the links become one row that scrolls sideways. Use the top bar or the sidebar, never both.

### Page header

```html
<div class="marconi-page"><h1>Overview</h1><p>Sunday, December 27</p><div><button class="btn">Add job</button></div></div>
```

First thing in `main`. The last element moves to the right, so put the buttons in one `div`.

### Status

```html
<span class="marconi-status" data-state="soon">Due soon</span>
```

| `data-state` | Mark | Use for |
|---|---|---|
| none | solid dot | live, running, done |
| `open` | hollow dot | draft, scheduled, waiting |
| `soon` | outlined `warning` dot | due soon, running low |
| `fail` | `destructive` dot, bold word | failed, overdue, offline |
| `off` | short line | off, skipped, archived |

Always include the word. There is no green for "good".

### Stat

```html
<div class="card" data-size="sm"><section class="marconi-stat"><span>Rain in 7 days</span><b>0.4 in</b><small>Watering is on</small></section></div>
```

The last line compares, limits or dates the figure.

### Score

```html
<span class="marconi-score" role="img" aria-label="3 of 8"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i><i></i><i></i><b>3</b></span>
```

For ratings people give, always out of 8. For anything measured, use a number or Basecoat's `progress`.

### Small ones

- `.num` on table heads and cells aligns numbers right.
- `data-variant="warning"` on a `badge`.
- `--warning`, `--warning-foreground` and `--destructive-foreground` aren't in the shadcn set.

## What Marconi changes in Basecoat

- **Cards:** a flat fill with no outline.
- **Edges:** radius is 0, including badges, checkboxes and progress bars. Shadows are off.
- **Focus:** a solid 2px outline on everything, in place of Basecoat's soft ring.
- **Destructive buttons and badges:** solid. Basecoat's tint is too faint in these colors.
- **Tables:** a tinted head with no rule under it, and figures that line up. Any row of only `th` counts as a head.
- **Empty states:** the title is in script. Keep it to a few words, and put anything that matters in the text under it.
- **Sidebar:** a dot marks the link with `aria-current="page"`. The column is dark in both themes.
- **Switches and sliders:** a thin line with a dot on it. A switch is hollow when off and filled when on.
- **Progress:** a thin bar.
- **Text:** `text-sm` is 15px and `text-xs` is 13px, up from 14 and 12.
- **Touch screens:** default buttons and sidebar links are at least 44px tall.

Use `data-variant="line"` for tabs. The boxed version isn't styled to match.

## Icons

Lucide. `icons/` has a starter set; take others from [lucide.dev](https://lucide.dev). Paste the SVG inline and keep its `lucide` class: the theme finds it and thins the stroke from 2 to 1.5. No helper is needed.

Icons take the color of the text beside them. Basecoat sizes the ones inside its components. For icons elsewhere, use `marconi-size-xs`, `-sm`, `-md` or `-lg` (12, 16, 24, 32px). An icon with no word needs an `aria-label`.

## Tokens

Made from `tokens.json` by the build. Don't edit this part by hand.

The `--type-` variables are whole `font` values: `font: var(--type-page-title)`.

<!-- tokens:start -->
### Colors

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` | `#ffffff` | `#1b1b1b` | The page. |
| `--foreground` | `#233718` | `#f1f1ee` | Text and heavy rules on background, card, popover and muted. |
| `--card` | `#f2fbf6` | `#242424` | Cards. A flat fill with no outline, on background. |
| `--card-foreground` | `#233718` | `#f1f1ee` | Text on card. |
| `--popover` | `#ffffff` | `#2b2b2b` | Dialogs, menus, toasts. |
| `--popover-foreground` | `#233718` | `#f1f1ee` | Text on popover. |
| `--primary` | `#077199` | `#1da8e7` | The main button, links, checked controls. One main button per screen. |
| `--primary-foreground` | `#ffffff` | `#121212` | Text on primary. |
| `--secondary` | `#e2faee` | `#353535` | Secondary buttons and table heads. |
| `--secondary-foreground` | `#233718` | `#f1f1ee` | Text on secondary. |
| `--muted` | `#e6f6ec` | `#2b2b2b` | Quiet fills: row hover, code. |
| `--muted-foreground` | `#55664c` | `#b3b3ae` | Help text, dates, captions on background, card, popover, muted and secondary. |
| `--accent` | `#e2faee` | `#353535` | Hover and open states in menus and lists. |
| `--accent-foreground` | `#233718` | `#f1f1ee` | Text on accent. |
| `--destructive` | `#d13c23` | `#ec997a` | The one thing that needs the reader: an error, a failure, a delete. Text on background and card only. |
| `--destructive-foreground` | `#ffffff` | `#121212` | Text on a solid destructive fill. An addition to the shadcn set. |
| `--warning` | `#cc9449` | `#dea954` | Due soon. A fill with a foreground outline, never text. An addition to the shadcn set. |
| `--warning-foreground` | `#233718` | `#121212` | Text on warning. An addition to the shadcn set. |
| `--border` | `#c3d6ca` | `#3d3d3d` | Between table rows, and around alerts and menus. Too faint to carry meaning alone. |
| `--input` | `#718069` | `#8a8a8a` | Edges of fields, checkboxes and switches that are off. |
| `--ring` | `#077199` | `#1da8e7` | The focus outline. |
| `--chart-1` | `#077199` | `#1da8e7` | First chart series, and the only color of a one-series chart. |
| `--chart-2` | `#c07719` | `#c07719` | Second series. |
| `--chart-3` | `#19998c` | `#19998c` | Third series. |
| `--chart-4` | `#771999` | `#9772c1` | Fourth series. |
| `--chart-5` | `#6da544` | `#6da544` | Fifth series. Just under 3:1 on white, so print its value beside it. |
| `--sidebar` | `#242424` | `#121212` | The sidebar and the top bar. Charcoal in light mode, near-black in dark. |
| `--sidebar-foreground` | `#f1f1ee` | `#f1f1ee` | Text and icons on sidebar. |
| `--sidebar-primary` | `#1da8e7` | `#1da8e7` | The dot on the current page. |
| `--sidebar-primary-foreground` | `#121212` | `#121212` | Text on sidebar-primary. |
| `--sidebar-accent` | `#3d3d3d` | `#2b2b2b` | Hovered and current item in the sidebar. |
| `--sidebar-accent-foreground` | `#f1f1ee` | `#f1f1ee` | Text on sidebar-accent. |
| `--sidebar-border` | `#3d3d3d` | `#2b2b2b` | Dividers in the sidebar. |
| `--sidebar-ring` | `#1da8e7` | `#1da8e7` | Focus outline in the sidebar. |

### Type

| Variable | Size | Weight | Use |
| --- | --- | --- | --- |
| `--type-stat` | 42px | 750 | The figure in a stat card. |
| `--type-page-title` | 42px | 750 | The h1 of a screen. Sentence case. |
| `--type-app-name` | 40px | 400 | The app's name in the sidebar. |
| `--type-app-name-lg` | 72px | 400 | The app's name on a sign-in screen. |
| `--type-empty-title` | 38px | 400 | The title of an empty state. |
| `--type-section` | 16px | 650 | Card, dialog and section titles. |
| `--type-body` | 15px | 400 | Everything else: tables, forms, menus. This is Basecoat's text-sm. |
| `--type-label` | 15px | 550 | Buttons and field labels. |
| `--type-small` | 13px | 450 | Badges, dates, captions. The smallest size. This is Basecoat's text-xs. |
| `--type-code` | 13px | 450 | Commands, IDs, log lines. |

### Space, edges and icons

| Variable | Value | Use |
| --- | --- | --- |
| `--radius` | `0px` | Everything with an edge. Basecoat derives its other radii from this. |
| `--radius-dot` | `999px` | Dots, radio buttons, and switch and slider handles. Never a whole button or badge. |
| `--space-1` | `4px` | Between a dot and its word. |
| `--space-2` | `6px` | Between related buttons. |
| `--space-3` | `10px` | Between a stat and its caption. |
| `--space-4` | `16px` | Between cards. Page gutter on phones. |
| `--space-5` | `26px` | Page gutter on a desktop. Between a page header and its content. |
| `--space-6` | `42px` | Between major sections of a screen. |
| `--rule-hair` | `1px` | Dividers, borders, and icon strokes at 16px. |
| `--rule-mid` | `2px` | Under the current tab, focus outline, slider and switch lines. |
| `--rule-heavy` | `5px` | Progress bars. |
| `--icon-xs` | `12px` | Inside badges and extra-small buttons. |
| `--icon-sm` | `16px` | Buttons, menus, sidebar, tables, alerts. The usual size. |
| `--icon-md` | `24px` | Empty states and dialog headings. |
| `--icon-lg` | `32px` | A sign-in or error screen, once. |
| `--icon-stroke` | `1.5` | 16px and up. |
| `--icon-stroke-xs` | `2` | 12px only, so the line still comes out at 1px. |
<!-- tokens:end -->
