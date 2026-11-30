# Susu Circle

A susu is a savings group where members contribute regularly and take turns receiving the pot. This is Step 3 of the Susu Circle project: the groups now load from a JSON file, your changes survive a refresh, and the app has its own pages.

## Screenshots

**Groups page** (`/groups`)

![Groups page](docs/groups-page.png)

**One group page** (`/groups/1`)

![Group page](docs/group-page.png)

## Built with

- [React](https://react.dev) (via [Vite](https://vite.dev))
- [React Router](https://reactrouter.com) (`react-router-dom`)
- [Tailwind CSS](https://tailwindcss.com) v4

## Routes

| Route | Page | What it shows |
| --- | --- | --- |
| `/` | Home | Welcome message and an at-a-glance summary (groups, members, total collected, total still due) |
| `/groups` | All groups | A card for every group with its totals and progress, and a link to its page. Also has a "Reset to sample data" button |
| `/groups/:id` | One group | The full group: details, totals, progress, every member with Mark paid / Mark pending and Remove buttons, and the Add member form. `:id` is read with `useParams`. An unknown id shows "Group not found" |
| `*` | Not Found | A "Page not found" message with a link home |

The navbar uses `NavLink`, so the current page is highlighted (and marked with `aria-current`).

## Features

- **Loads from a file:** the starting groups live in `public/groups.json` and are loaded with `fetch` inside `useEffect`
- **Three fetch states:** a loading message, an error message with a "Try again" button (network failure, bad status or a file in the wrong format), and the groups once ready
- **Saved in the browser:** marking members paid, adding members and removing members are saved to `localStorage` and loaded back on refresh. Saved data is checked before it is used, and if it is missing or damaged the app falls back to `groups.json`
- **Last week's features still work:** toggle paid, add and remove members, totals collected and still due, and the "3 of 5 members paid" progress line
- **Reset:** "Reset to sample data" on the Groups page clears the saved changes and loads `groups.json` again

## How the data flows

- `App` owns the `groups` state and the fetch status (`loading`, `error` or `ready`).
- The `useEffect` runs when the app starts and again when the status goes back to `loading` (Try again or Reset). Its dependency list is `[status]`, and it cancels the request if the app unmounts.
- If saved groups exist in `localStorage`, they are used straight away and no fetch is needed.
- Every change builds a new array with `map`, `filter` or spread, puts it in state, and saves it.
- Totals and progress are calculated from the members each time they are shown (`src/utils/totals.js`). They are never stored.

## Project structure

```
public/
  groups.json
src/
  components/
    Header.jsx  Navbar.jsx  DataGate.jsx
    GroupList.jsx  GroupSummaryCard.jsx  GroupCard.jsx  MemberRow.jsx
  pages/
    Home.jsx  GroupsPage.jsx  GroupPage.jsx  NotFound.jsx
  utils/
    api.js  storage.js  totals.js
  App.jsx
  main.jsx
vercel.json
```

## Run it

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Deploying

`vercel.json` makes Vercel serve `index.html` for every route, so refreshing on `/groups/1` works. GitHub Pages would need extra setup for client-side routes.
