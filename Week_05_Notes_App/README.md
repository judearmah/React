# Notes App

A small notes app built with React (Vite) and Tailwind CSS. Step 1 of the notes-app exercise: components and props. Next week the notes become state, so you can add, edit and delete them.

## What it does

- Shows five sample notes as cards
- A **Pinned** label appears only on pinned notes
- The header shows how many notes there are, from the length of the array
- A "No notes yet" message appears when the array is empty

## Components

| Component | Job | Props |
| --- | --- | --- |
| `Header` | Title and note count | `count` |
| `NoteList` | Maps over the notes with keys, or shows the empty message | `notes` |
| `NoteCard` | One note card with an optional Pinned label | `title`, `body`, `pinned` |

Data lives in `src/data/notes.js` (`id`, `title`, `body`, `pinned`).

## Run it

```bash
npm install
npm run dev
```

To see the empty state, set `const notes = []` in `src/data/notes.js`.
