# Notes App

A small notes app built with React (Vite) and Tailwind CSS. Step 2 of the notes-app exercise: state. You can now add, pin and delete notes. Next week the notes load from a file and get their own pages.

## What it does

- **Add note:** a form with a title and a note body adds a new note to the end of the list (a blank title is ignored)
- **Pin / Unpin:** a button on each note flips its `pinned` value, and the Pinned label follows
- **Delete:** a button on each note removes it
- **Clear all:** removes every note, and the button only appears when there is at least one note
- **Count:** the header shows how many notes there are, taken from state
- A "No notes yet" message appears when there are no notes

## How the state works

- The `notes` array lives in `useState(initialNotes)` in `App`.
- Adding uses `setNotes([...notes, newNote])`, deleting uses `filter`, and pinning uses `map` with a spread copy. Nothing is changed in place.
- `App` passes `onDelete` and `onTogglePin` down through `NoteList` to `NoteCard`. The header count and the "No notes yet" message come from the same state.
- `NoteForm` keeps the text of its two inputs in its own state.

## Components

| Component | Job | Props |
| --- | --- | --- |
| `Header` | Title and note count | `count` |
| `NoteForm` | Form for a new note | `onAddNote` |
| `NoteList` | Maps over the notes with keys, or shows the empty message | `notes`, `onDelete`, `onTogglePin` |
| `NoteCard` | One note with Pin and Delete buttons | `id`, `title`, `body`, `pinned`, `onDelete`, `onTogglePin` |

Data lives in `src/data/notes.js` (`id`, `title`, `body`, `pinned`).

## Run it

```bash
npm install
npm run dev
```

Changes are not saved yet, so a refresh returns to the starting notes.
