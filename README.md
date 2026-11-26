# Raad invitation

A Persian, right-to-left Next.js invitation based on `1.psd`. Guests enter their name and choose whether they will attend. A guest can update their answer from the same browser.

## Run locally

With Node.js 20.19 or later and MongoDB running locally on port `27017`, run these commands from the project directory.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. To run the production build, use `npm run build` followed by `npm start`.

## Export responses

```sh
npm run export:rsvps
```

This writes `.data/rsvps.csv` with each guest's name, `yes` or `no` answer, and the last update time in UTC. To choose another location, run `npm run export:rsvps -- path/to/rsvps.csv`.

## Share the results page

On the server, pass the public address of the invitation to this command.

```sh
npm run results:link -- https://your-site.example
```

The command creates a results link in the same MongoDB database and prints the full URL. Running it again for that database returns the same key. Anyone with the full link can see guest names, answers, and totals, and download them as Excel or PDF. Each download reads the latest data. Use the site's HTTPS address for a shared link.

## Storage and hosting

Responses go to the `rsvps` collection in the `raad_poll` database by default. To use MongoDB Atlas or another server, copy `.env.example` to `.env.local` and set `MONGODB_URI` to its connection string. Set `MONGODB_DB` to choose a database. For deployment, set the same variables in the hosting environment and use them when exporting responses.
