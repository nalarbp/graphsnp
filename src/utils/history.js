import { createBrowserHistory } from "history";

// REACT_APP_BASENAME is set only by `npm run ghpages` (e.g. "/graphsnp")
export default createBrowserHistory({
  basename: process.env.REACT_APP_BASENAME || "",
});
