# Susu Circle

A susu is a savings group where members contribute regularly and take turns receiving the pot. This is Step 1 of the Susu Circle project: the interface, built from React components. State (so members can contribute) comes next week.

![Susu Circle screenshot](Week_05_Susu_Circle/src/images/Screenshot 2026-11-28 211046.png)

## Built with

- [React](https://react.dev) (via [Vite](https://vite.dev))
- [Tailwind CSS](https://tailwindcss.com) v4

## What it shows

- Three sample susu groups, each with a name, contribution amount, how often members pay, and a members list
- For each group: the contribution, the pot per round, how many members have paid this round (with a progress bar), and every member with a **Paid** or **Pending** label
- A friendly "No groups yet" message when the list of groups is empty

## Components

| Component | Job | Props |
| --- | --- | --- |
| `Header` | App title and tagline | none |
| `GroupList` | Maps over the groups, or shows the empty message | `groups` |
| `GroupCard` | Group details, paid count and the member list | `group` |
| `MemberRow` | One member with a Paid or Pending label | `member` |

Data lives in `src/data/groups.js`. Each group and member has an `id` that is used as the React `key`.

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

To see the empty state, change `groups` in `src/data/groups.js` to an empty array (`const groups = []`).

## Next

Week 6 adds state so members can contribute.
