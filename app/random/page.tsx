import { generateStartup } from "./generator";
import { RandomLanding } from "./landing";

// Every request should land on a different fake startup, so opt out of
// static prerendering.
export const dynamic = "force-dynamic";

export default function RandomLandingPage() {
  return <RandomLanding initial={generateStartup()} />;
}
