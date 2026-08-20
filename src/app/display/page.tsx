import { Starfield } from "@/components";
import DisplayClient from "./DisplayClient";

export default function DisplayPage() {
  return (
    <>
      <Starfield />
      <main className="relative z-10 w-screen h-screen overflow-hidden">
        <DisplayClient />
      </main>
    </>
  );
}
