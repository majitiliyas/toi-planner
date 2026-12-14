# Toi Planner: design

Source: our design file `Toi_Planner_design_system_SIMPLE.html` (colours, components, all screens, motion).

## Idea
Gold light on a turquoise night for the guest's invitation, calm ivory paper for the organiser.

## Colours and type
All colours, shadows and fonts are variables at the top of `public/css/style.css`.
Headings: Cormorant Garamond. Text: Manrope. Both support Kazakh letters.

## Shared pieces (`views/partials/`)
- `header`, `footer` (with the delete dialog)
- `shanyrak`, `corner`: ornaments drawn in SVG
- `icons`: one set of SVG icons
- `badge`, `kz`: type of the toi and its Kazakh name
- `errors`, `msg`: form errors
- `answer`: the saved RSVP answer

## Behaviour (`public/js/main.js`)
Copy link with a message, "-" and "+" buttons, "choose an answer" check, delete dialog.

## Accessibility
Buttons are at least 44px high, fields have labels, the keyboard focus is visible,
all movement stops with "reduce motion".

## Differences from the design file
- No "who is coming" line on the toi cards of the home page: the controller does not count it.
- Photo places show the shanyrak until we add our own photos (`data-picture-slot`).
- The gifts on the guest page also have an edit button.
- The invitation link is shown as `/rsvp/<code>`; "Copy link" copies the full address.
