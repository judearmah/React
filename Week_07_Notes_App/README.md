# Notes App

A small notes app built with React (Vite), React Router and Tailwind CSS. Step 3 of the notes-app exercise: the notes load from a file, survive a refresh, and live on their own pages. Next week adds a form for creating notes.

## Routes

| Route | Page |
| --- | --- |
| `/` | All notes, with the add form, Pin, Delete and Clear all |
| `/pinned` | Only the pinned notes |
| `/note/:id` | One note in full, with a "Back to notes" link. An unknown id shows "Note not found" |
| `*` | Page not found |

The navbar uses `NavLink`, so the current page is highlighted. Each note's title links to its `/note/:id` page.

## What it does

- **Loads from a file:** the starter notes live in `public/notes.json` and are fetched in an effect, then stored in state
- **Fetch states:** "Loading notes..." while waiting, and an error message with a "Try again" button if the fetch fails (no connection, bad status or a file in the wrong format)
- **Saved in the browser:** an effect saves the notes to `localStorage` whenever they change, and they are loaded back on start. The file is only fetched when nothing is saved, and damaged saved data is ignored
- **Last week's features still work:** add a note, pin and unpin, delete, Clear all (shown only when there is at least one note), and the note count in the header

## How the data flows

- `App` owns the `notes` state and the fetch status (`loading`, `error` or `ready`).
- One effect fetches `notes.json` (dependency `[status]`, cancelled on unmount). Another effect saves `notes` to `localStorage` (dependencies `[notes, status]`) once they are ready.
- Changes build new arrays with `map`, `filter` and spread. Nothing is changed in place.
- `App` passes the notes and the handlers down to the pages as props.

## Project structure

```
public/
  notes.json
src/
  components/  Header  Navbar  DataGate  NoteForm  NoteList  NoteCard
  pages/       NotesPage  PinnedPage  NoteDetail  NotFound
  utils/       api.js  storage.js
  App.jsx
  main.jsx
vercel.json
```

## Run it

```bash
npm install
npm run dev
```

To get the starter notes back, clear this site's data in your browser's developer tools (Application, then Local Storage) and refresh.

`vercel.json` makes Vercel serve `index.html` for every route, so refreshing on `/note/1` works.
