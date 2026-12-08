# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Imperative means telling the browser step by step how to change the page. Declarative means describing what the UI should look like, and React updates the page based on the data.

2. Why must a component name start with a capital letter?

A component name must start with a capital letter so React can recognise it as a custom component instead of a normal HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?

A fragment allows us to group multiple elements without adding an extra element to the page. It helps keep the HTML structure clean when a wrapper is not needed.

4. Name one benefit of splitting the UI into small components.

Splitting the UI into small components makes the code easier to read, reuse and maintain. For example, we can reuse the same vendor card design for different vendors.

# Week 6 reflection

1. When I click Place order, the checkout form passes the details to `handlePlaceOrder` in `CartPage.jsx`. That function calls `placeOrders` with the signed-in user, cart, and checkout details. `placeOrders` groups the cart items by vendor and writes an order document for each vendor in a batch to the top-level `orders` collection. When the write succeeds, `handlePlaceOrder` clears the cart and takes me to the Orders page. The Orders page uses `useMyOrders`, which calls `subscribeToMyOrders` to listen for orders with my `studentUid`. The listener updates `orders` through `setOrders` when Firestore sends a snapshot, so I do not manually call `setOrders` after placing an order.

2. The `orders` collection is top-level so orders can be queried by fields such as `studentUid`, regardless of which vendor they belong to. Each order also stores its `vendorId` to identify the vendor. The order copies `vendorName` and each item’s name and price so it keeps a record of what was ordered at that time. If a vendor changes its name or a menu item’s name or price changes later, the old order still shows the original information. Keeping these details in the order also means the Orders page can display them without fetching every vendor and menu item again.

3. My personal feature is favourites. Each user’s favourites are stored in the `favourites/{uid}` document, where `itemIds` is an array of the favourite menu item IDs. In `src/services/favourites.js`, `subscribeToMyFavourites` listens to that document with Firestore’s `onSnapshot`. This line reads the item IDs from the document and uses an empty array if the document or field does not exist:

onData(snapshot.exists() ? snapshot.data().itemIds ?? [] : [])

# Week 7 reflection

1. The menu update rule first allows an admin through `isAdmin()`. Otherwise, the signed-in user must own the vendor and the vendor must be approved. The `diff(...).affectedKeys().hasOnly(['available'])` check means the vendor owner can change only the item's availability. The next condition requires the new availability value to be a boolean. A student or an owner trying to change the price does not meet these conditions, so Firestore denies the update.

2. Users can read their own profile, while admins can read all profiles. Users can create their own student profile and update only their name; admins can change a user's role to student or vendor and can delete profiles. Approved vendor listings are public, owners can read their own applications, and admins can read all vendors; students can submit their own applications, admins can manage vendor records, and approved owners can toggle their stall's open status. Approved vendors' menus are public to read, and owners can add or delete menu items or change only availability; admins can manage menu items. Signed-in users can create orders for themselves only for an approved, open vendor. Students can read their own orders, vendor owners can read orders assigned to them, and admins can read all orders; students can change pickup time or delete an order only while it is Received, while vendor owners can advance order status.

3. Hiding a button in React only changes what the normal page displays. Someone could still modify browser code or send a Firestore request without using that button. Firestore Security Rules check requests at the database, so the restriction applies even when someone bypasses the interface. In this project, only an admin or the owner of an approved stall can update a menu item. The owner update rule allows changing availability only, so a student trying to change a menu price is denied by Firestore.

# Week 8 reflection

Answer each question in 4–8 sentences, in your own words.

1. I added tests for checkout validation, the MenuItemCard, ProtectedRoute, and favourite toggling. The validation tests check whether checkout details and pickup times are accepted or rejected correctly. The component and route tests check the expected menu-card output and that protected pages respond correctly to authentication. The favourite tests check adding and removing an item, including toggling it twice. I also temporarily changed the pickup-time limit from 22:00 to 23:30, and a test failed as expected; after restoring the limit, all 11 tests passed.

2. I deployed by running `npm run deploy`, which builds the app and then runs `firebase deploy` for Hosting and Firestore rules. During Hosting setup, Firebase asked whether to overwrite the existing `dist/index.html`, so I chose No to keep the generated app file. The build recreates the `dist` folder before deployment, and Firebase then uploaded the build and released the rules successfully. The live app is at https://react-dev-b3813.web.app.

3. I would start adding tests as I build each feature instead of leaving most of the testing until the end. That would help me find regressions sooner, especially in checkout validation and features such as favourites. I would keep logic that can be tested independently in small pure functions, as with the favourite toggle. This would make it easier to verify behavior without relying on the full app or Firebase.