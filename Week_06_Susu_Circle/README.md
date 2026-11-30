# Susu Circle

A susu is a savings group where members contribute regularly and take turns receiving the pot. This is Step 2 of the Susu Circle project: the interface now responds to clicks, and the totals update as members pay.

![Susu Circle screenshot](docs/screenshot.png)

## Built with

- [React](https://react.dev) (via [Vite](https://vite.dev))
- [Tailwind CSS](https://tailwindcss.com) v4

## What it does

- Shows three sample susu groups, each with its contribution, how often members pay, and a members list
- **Mark paid / Mark pending:** a button on every member toggles their Paid or Pending label
- **Totals:** each group shows the total collected and the amount still due, worked out from the members every time
- **Progress line:** for example "3 of 5 members paid", with a progress bar
- **Add member:** type a name and add a new member (starts as Pending) to that group only
- **Remove member:** a button on every member removes them
- A "No groups yet" message when there are no groups, and a "No members yet" message for an empty group

## How the state works

- The `groups` array lives in state in `App` (`useState`), starting from `src/data/groups.js`.
- Every change builds a new array or object with `map`, `filter` and spread. Nothing is pushed or edited in place.
- `App` defines `togglePaid`, `addMember` and `removeMember` and passes them down as props: `GroupList` to `GroupCard` to `MemberRow`.
- Totals and the progress line are calculated while rendering from `members` and the contribution amount. They are never stored in state, so they cannot get out of date.
- Each `GroupCard` keeps the text of its "new member name" box in its own small piece of state.

## Components

| Component | Job | Props |
| --- | --- | --- |
| `Header` | App title and tagline | none |
| `GroupList` | Maps over the groups, or shows the empty message | `groups`, `onTogglePaid`, `onAddMember`, `onRemoveMember` |
| `GroupCard` | Group details, totals, progress, member list and the add form | `group`, `onTogglePaid`, `onAddMember`, `onRemoveMember` |
| `MemberRow` | One member with a Paid or Pending label and its buttons | `member`, `onTogglePaid`, `onRemove` |

## Project structure

```
src/
  data/groups.js
  components/
    Header.jsx
    GroupList.jsx
    GroupCard.jsx
    MemberRow.jsx
  App.jsx
  main.jsx
  index.css
```

## Run it

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

Changes are not saved yet, so a refresh returns to the starting data.
