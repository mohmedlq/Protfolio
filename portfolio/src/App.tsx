import { Analytics } from "@vercel/analytics/react";
import Router from "./Router/Router";

function App() {
  return (
    <>
      <Router />
      <Analytics />
    </>
  );
}

export default App;
