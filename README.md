# CIN and LLPIN Checker
Paste CINs and LLPINs, one per line, to check their format and see what each means.
Plain HTML, CSS and JavaScript. Open `index.html` to run it. Run tests with `node test.js`.

- `cin.js`: checking rules
- `app.js`: page behaviour
- `style.css`: layout, including the phone view

## Limits
Checks format only, not whether the company exists. The codes DC, MR, ME, UW and WR are accepted with a warning because they are not yet confirmed from an official source. The industry code is checked for digits only.
