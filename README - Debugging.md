Below is a clear, professional, and complete documentation of the debugging process, including:


Installation of the React Developer Tools browser extension


Steps taken to analyze and fix bugs


Typical issues (state errors, missing props, context undefined, etc.)


Solutions implemented


You can copy-paste this into a README, report, or documentation.

🛠️ Debugging Documentation
Debugging Process Using React Developer Tools
This document describes the debugging workflow followed during development, including the installation of React Developer Tools, identification of issues, and solutions implemented.

1. 🔧 Installing React Developer Tools
To debug React applications more efficiently, the React Developer Tools browser extension was installed.
Steps to Install:
Chrome / Edge


Open the browser.


Visit the Chrome Web Store.


Search for React Developer Tools.


Click Add to Chrome.


Refresh the React application page.


Firefox


Open the Firefox Add-ons store.


Search for React Developer Tools.


Click Add to Firefox.


Result After Installation
Two new tabs appear in the browser DevTools:


⚛️ Components: Visualize the component tree, inspect props & state.


⚛️ Profiler: Analyze render performance.



2. 🔍 Identifying the Problem
Several issues were detected in the application:
Issue 1 — Context return value was undefined
The error:
Cannot destructure property 'movies' of useContext(...) as it is undefined

appeared in App.js.
Cause:
MovieProvider was not returning the expected values in the Context Provider OR the wrong context instance was imported.

Issue 2 — Newly added movies did not appear on the Description page
New movies were successfully added to the list, but clicking Details caused an error in Description.jsx.
Cause:
Description.jsx searched for the movie only in the static file:
import { moviesData } from "../moviesData";

→ This array never included newly added movies.

Issue 3 — Missing or incorrect props
Some components were receiving undefined values because props were not passed correctly from parents to children.
Example:
MovieCard expected movie, but wrong mapping could break it.

3. 🧭 Debugging With React Developer Tools
Step 1 — Inspect Components in the "Components" tab


Open DevTools → Components


Select <App>


Inspect its props, state, and especially Context values


Discovery:
The context value was:
undefined

→ MovieProvider was not configured correctly.

Step 2 — Navigate to <MovieProvider>
Checked the value of:
<MovieContext.Provider value={{ movies, addMovie }}>

If incorrect, this tab showed empty or missing properties.

Step 3 — Inspect <Description> component


Verified that movie returned from useEffect was null or undefined


Why? Because the lookup was searching in the wrong array.



Step 4 — Validate props passed to MovieCard and MoviesList
Using React DevTools:


Checked that <MovieCard movie={...}> correctly received a movie object


Ensured IDs matched the route URL



4. 🟩 Solutions Implemented
✔ Solution 1 — Correct Context Implementation
MovieContext.js
import { createContext } from "react";
export const MovieContext = createContext();

MovieProvider.jsx
<MovieContext.Provider value={{ movies, addMovie }}>
  {children}
</MovieContext.Provider>

App.js
const { movies, addMovie } = useContext(MovieContext);

Ensured ALL files imported the SAME MovieContext instance.

✔ Solution 2 — Description Page Uses Context Instead of Static Data
BEFORE (incorrect)
import { moviesData } from "../moviesData";

AFTER (correct)
const { movies } = useContext(MovieContext);

Description now always uses the updated movie list.

✔ Solution 3 — Improved Error Handling
Added a safe check:
if (!movie) {
  return <h2>Movie not found</h2>;
}

Avoids crashes when ID is invalid.

✔ Solution 4 — Verified IDs When Adding Movies
Ensured new movies receive an ID:
id: Date.now(),


5. 📌 Conclusion
Using React Developer Tools made it possible to:


Visualize component structure


Inspect state and props in real-time


Detect incorrect values from context


Identify why dynamically added movies failed to load


Ensure that all components communicate correctly


The debugging process led to:
✔ A working global movie store using useContext
✔ Correct rendering of movie details
✔ Stable navigation and no more undefined state errors

If you want, I can also prepare:
✅ A detailed report PDF
✅ A README.md section describing React DevTools installation
✅ A diagram of the React Context flow
Just tell me!