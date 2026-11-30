# Susu Circle

A susu is a savings group where members contribute regularly and take turns receiving the pot. This is Step 5 of the Susu Circle project: the app is reorganised so any component can reach the groups and the functions that change them through Context, with no chains of props. Nothing about how the app behaves has changed.

## Screenshots

**Create group form**

| Validation errors | Successful submit |
| --- | --- |
| ![Create group errors](docs/create-group-error.png) | ![Create group success](docs/create-group-success.png) |

**Record contribution form**

| Validation errors | Successful submit |
| --- | --- |
| ![Record contribution errors](docs/contribution-error.png) | ![Record contribution success](docs/contribution-success.png) |

**Earlier steps:** [groups page](docs/groups-page.png) and [one group page](docs/group-page.png)

## Built with

- [React](https://react.dev) (via [Vite](https://vite.dev))
- [React Router](https://reactrouter.com) (`react-router-dom`)
- [Tailwind CSS](https://tailwindcss.com) v4

## Routes

| Route | Page | What it shows |
| --- | --- | --- |
| `/` | Home | Welcome message and an at-a-glance summary |
| `/groups` | All groups | A card for every group, a **Create group** button and a "Reset to sample data" button |
| `/groups/new` | Create group | The Create group form. After a valid submit it opens the new group's page |
| `/groups/:id` | One group | Group details and members (mark paid, add, remove), the **Record a contribution** form and the contribution history |
| `*` | Not Found | A "Page not found" message with a link home |

## Sharing data with Context and hooks

All the groups data lives in one place, `GroupsProvider`, and any component reads it with `useGroups()`.

| Piece | What it does |
| --- | --- |
| `GroupsContext` (`src/context/GroupsContext.js`) | The React context object. Its default value is `null`, which means "no provider above me". |
| `GroupsProvider` (`src/context/GroupsProvider.jsx`) | Holds the `groups` and the functions that change them: `createGroup`, `togglePaid`, `addMember`, `removeMember` and `recordContribution`. It also provides `status`, `error`, `retry` and `resetToSampleData`. It is wrapped around the app in `main.jsx`. |
| `useGroups()` (`src/hooks/useGroups.js`) | Reads the context. If it is used outside a `GroupsProvider` it throws a clear error: "useGroups must be used inside a `<GroupsProvider>`". |
| `useLocalStorage(key, initialValue, options)` (`src/hooks/useLocalStorage.js`) | Works like `useState`, but the value is also saved in `localStorage`. It returns `[value, save, remove]`. `save` updates state and storage together. Saved data is checked with `isValid` and tidied with `transform`, so damaged or older data is handled safely. The provider uses it to save the groups. |
| `useFetch(url, options)` (`src/hooks/useFetch.js`) | Loads JSON from a url and returns `{ data, status, error, refetch }`, where `status` is `idle`, `loading`, `ready` or `error`. It cancels the request if the component goes away, and a `parse` function can check and reshape the data. The provider uses it to load the starter groups from `groups.json`, and only when nothing is saved (`enabled`). |
| `useForm(initialValues, validate, onValid)` (`src/hooks/useForm.js`) | From last week: one values object, one `handleChange`, errors from a plain validate function. |

Every custom hook follows the rules of hooks: it is only called at the top level of a component or another hook, and its name starts with `use`.

How they fit together: `GroupsProvider` calls `useLocalStorage` for the saved groups, and `useFetch` for the starter groups (switched on only when nothing is saved). The groups it shares are the saved ones, or else the fetched ones. Pages and components call `useGroups()` instead of receiving the groups and the handlers as props. `DataGate` reads the loading and error state the same way, and the **Header** uses it to show a "Collected" badge with the total collected across all groups. That total is worked out each time and never stored.

## The forms

**Create group:** name, contribution amount, frequency (weekly or monthly) and start date. A new group starts with no members, and you add them on its page.

**Record a contribution:** choose a member, an amount (pre-filled with the group's contribution) and a date (pre-filled with today). A recorded contribution is added to the group's history and marks that member as Paid.

### Validation rules

| Field | Rule |
| --- | --- |
| Group name | Required, 2 to 40 characters |
| Amount (both forms) | Required, a valid number, greater than 0 |
| Frequency | Must be weekly or monthly |
| Start date | Required, a real date |
| Member | Required |
| Contribution date | Required, a real date, and **not in the future** |

Errors appear under the field they belong to, the first invalid field gets focus, and after the first submit attempt the errors update as you type. After a valid submit the form resets.

## How the forms are built

- **One values object:** every input in a form is controlled and lives in a single `values` object (`src/hooks/useForm.js`).
- **Validation is separate plain functions:** `validateGroup(values)` and `validateContribution(values)` in `src/utils/validation.js` return an object of error messages. An empty object means the form is valid. They don't touch React, so they are easy to test.
- **One reusable `Field` component** (`src/components/Field.jsx`) renders the label, the control (`input` or `select`) and the error message. Both forms use it, and it sets `aria-invalid` and `aria-describedby` for screen readers.

## Saving and loading

- The starter groups come from `public/groups.json`, loaded by `useFetch`, with loading and error states. They are only fetched when nothing is saved.
- Every change (new group, contribution, paid status, member added or removed) is saved by `useLocalStorage` and loaded back on refresh. Data saved by earlier versions still loads, and damaged saved data falls back to `groups.json`.
- Totals and progress are calculated from the members each time they are shown. They are never stored.

## Project structure

```
public/
  groups.json
src/
  context/
    GroupsContext.js  GroupsProvider.jsx
  hooks/
    useGroups.js  useLocalStorage.js  useFetch.js  useForm.js
  components/
    Header  Navbar  DataGate  Field
    GroupList  GroupSummaryCard  GroupCard  MemberRow
    RecordContributionForm  ContributionList
  pages/
    Home  GroupsPage  CreateGroupPage  GroupPage  NotFound
  utils/
    storage.js  totals.js  validation.js  dates.js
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

`vercel.json` makes Vercel serve `index.html` for every route, so refreshing on `/groups/1` works.

## How the refactor was done

The history shows it step by step. After each commit the app built and behaved exactly as before:

1. Add `useLocalStorage`
2. Add `useFetch`
3. Add `GroupsContext`, `GroupsProvider` and `useGroups` (not used yet)
4. Move the groups state and actions from `App` into `GroupsProvider`
5. Components read actions from `useGroups`
6. Pages, `DataGate` and `App` read from context, so no more prop drilling
7. `GroupList` reads groups from context
8. Header badge showing the total collected
