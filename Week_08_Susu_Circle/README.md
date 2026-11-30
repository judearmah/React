# Susu Circle

A susu is a savings group where members contribute regularly and take turns receiving the pot. This is Step 4 of the Susu Circle project: people can create a group and record contributions, with proper form checks.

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

- The starting groups come from `public/groups.json`, loaded with `fetch` in `useEffect`, with loading and error states.
- Every change (new group, contribution, paid status, member added or removed) is saved to `localStorage` and loaded back on refresh. Data saved by earlier versions still loads, and damaged saved data falls back to `groups.json`.
- Totals and progress are calculated from the members each time. They are never stored.

## Project structure

```
public/
  groups.json
src/
  components/
    Header  Navbar  DataGate  Field
    GroupList  GroupSummaryCard  GroupCard  MemberRow
    RecordContributionForm  ContributionList
  hooks/
    useForm.js
  pages/
    Home  GroupsPage  CreateGroupPage  GroupPage  NotFound
  utils/
    api.js  storage.js  totals.js  validation.js  dates.js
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
