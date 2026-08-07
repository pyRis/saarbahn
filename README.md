# Is Saarbahn on strike again?

A dependency-free static site for `issaarbahnonstrikeaga.in`. It displays
`Ja` while the current time falls within a known strike period, and `Nein`
otherwise.

## Update the status

When Saarbahn announces a strike, add its start and end times to
`strike-periods.js`. Use `null` when no end has been announced:

```js
export default [
  { start: "2026-08-07T08:00:00+02:00", end: null },
  {
    start: "2026-08-03T11:00:00+02:00",
    end: "2026-08-04T19:00:00+02:00",
  },
];
```

Times include Saarbrücken's UTC offset: `+02:00` during summer time and
`+01:00` during winter time. An open-ended period keeps the answer at `Ja`
until its `end` is replaced with the announced end time.

Commit and push the change. Cloudflare Pages will publish it automatically.
The site deliberately uses announced dates instead of scraping headlines, as
headlines remain online after a strike ends.

## Preview locally

Run a static file server in this directory, for example:

```sh
python3 -m http.server 8000
```
