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

Then open `http://localhost:8000`.

## Deploy with GitHub and Cloudflare Pages

1. Create an empty GitHub repository and push this directory to its `main`
   branch.
2. In Cloudflare, open **Workers & Pages**, choose **Create application**,
   **Pages**, and **Connect to Git**.
3. Select the GitHub repository. Use `main` as the production branch, choose no
   framework preset, use `exit 0` as the build command, and set the build output
   directory to `.`.
4. After the first deployment, open the Pages project, choose **Custom
   domains**, and add `issaarbahnonstrikeaga.in`. Add `www.issaarbahnonstrikeaga.in`
   too if you want both addresses.
5. Add `issaarbahnonstrikeaga.in` as a website in Cloudflare. Cloudflare will
   show two assigned nameservers.
6. In BigRock, open **Orders**, select the domain, and replace its existing
   nameservers with the two Cloudflare nameservers exactly as shown.
7. Return to Cloudflare and wait until the domain and SSL certificate show as
   active.

Changing nameservers moves DNS management to Cloudflare. Copy any existing MX,
TXT, or other DNS records into Cloudflare before the change if the domain is
already used for email or another service.
