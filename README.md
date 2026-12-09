# Server and Client Components – Projects

## Answers

1. **Which of your files are Client Components, and why?**
   `app/projects/project-search.tsx` and `app/projects/[id]/favorite-button.tsx` are Client Components (`"use client"`). The search box needs `useState` to remember the typed text, and the Favorite button needs `useState` and an `onClick`.

2. **Why is your `/projects` page not a Client Component?**
   It only reads the project data and shows the page, so it needs no state or click handlers. Keeping it on the server means only the small search part is sent to the browser as client code.

3. **How does the list get from the server page to the search box?**
   The server page imports the `projects` array and passes it as a prop: `<ProjectSearch projects={projects} />`. The search component filters that prop using the text in its state.
