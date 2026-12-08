# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): Chatgpt

- What I asked for: Helping out with the instructions of campuseats given

- What I kept, changed or rejected, and why: I kept most of the useful informations I got from the AI. The other information was irrelevant and useless for the work

- One thing the AI got wrong and how I fixed it: When I asked for help it gave the wrong information, so I gave a more specific command to obtain what I was looking for

## Week 2
- Tool(s): Chatgpt

- What I asked for: Helping out for my campuseats work

- What I kept, changed or rejected, and why: I kept and used the useful information that was required in used in the instruction of the Lab. Anything that was not part or useless to the Lab I rejected

- One thing the AI got wrong and how I fixed it: There was a part where the AI said to me that the code had to be changed, but in fact, the instruction in the Lab said to only add the new code of line

## Week 3
- Tool(s): Chatgpt

- What I asked for: Helping out for my campuseats work

- What I kept, changed or rejected, and why: I kept and used the useful information that was required in used in the instruction of the Lab. Anything that was not part or useless to the Lab I rejected

- One thing the AI got wrong and how I fixed it: There was a part where the AI said to me that the code had to be changed, but in fact, the instruction in the Lab said to only add the new code of line

## Week 4
- Tool(s): ChatGPT

- What I asked for: Helping me complete CampusEats Week 4, including custom hooks, Context API, React Router, and my personal feature (Favourite Items).

- What I kept, changed or rejected, and why: I kept the code and explanations that followed the Lab instructions. I also used the suggestions to fix errors and make the Favourite Items feature work correctly.

- One thing the AI got wrong and how I fixed it: The AI initially suggested using the `link` CSS class for the Favourite button, which made the text invisible because it was white on a white background. I fixed this by changing the button class to `btn btn-outline`.

## Week 5
- Tool(s): AI assistant in VS Code

- What I asked for: Help setting up Firebase Authentication, protected routes, and account-specific favourites for CampusEats.

- What I kept, changed or rejected, and why: I kept the Firebase Auth context and route protection changes, and changed favourites to store item IDs per signed-in user's UID so each account has its own list.

- One thing the AI got wrong and how I fixed it: THe AI initially missed was that changing the `useLocalStorage` key alone does not reload state when users switch accounts. I fixed this by remounting the cart state when the signed-in user changes, so each account loads its own favourites.

## Week 6
- Tool(s): AI assistant in VS Code

- What I asked for: Step-by-step help with the CampusEats Week 6 lab, including Firestore orders, live order updates, favourites, and the M2 reflection and screenshots.

- What I kept, changed or rejected, and why: I used the explanations that matched the lab and my project. I checked the function names and Firestore paths against my code before writing my reflection.

- One thing the AI got wrong and how I fixed it: I did not notice a major coding error in the Week 6 guidance. I checked the suggested explanations against my code, including how `useMyOrders` updates orders from Firestore snapshots.

## Week 7
- Tool(s): AI assistant in VS Code

- What I asked for: Guidance on completing the CampusEats Week 7 lab, including vendor applications and approval, the vendor dashboard, menu management, order status updates, Firestore security rules, and the Favourite Items feature based on my matric-number digit.

- What I kept, changed or rejected, and why: I kept the implementations that met the lab requirements and verified the Firestore security rules using the Rules Playground. I made adjustments to the ordering process to prevent students from ordering from closed vendors. I also modified the cart functionality so that each user account maintained its own separate cart when switching between accounts.

- One thing the AI got wrong and how I fixed it: Some requirements were initially considered complete even though they were still missing. I reviewed the lab sheet, identified that vendor open/closed controls and menu management had not been fully implemented, and made sure these features were completed and tested.

## Week 8
- Tool(s): AI assistant in VS Code

- What I asked for: Step-by-step help with Week 8 performance changes, Vitest and React Testing Library, Firebase Hosting, and the Week 8 Favourite Items feature.

- What I kept, changed or rejected, and why: I kept the memoization and lazy-loading changes, added tests for checkout validation, menu cards, protected routes, and favourite toggling, and deployed the app with its Firestore rules. I used the existing `Layout` function in `App.jsx` for the Suspense wrapper instead of creating a separate `Layout.jsx`.

- One thing the AI got wrong and how I fixed it: The AI initially looked for a separate `src/components/Layout.jsx` based on the lab sheet. I checked the project structure, found `Layout` inside `App.jsx`, and kept the Suspense wrapper there.