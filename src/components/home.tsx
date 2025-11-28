import { useState } from "react";
import Card from "./Card";
import CenteredPopup from "./Pop";
import RotativeCard from "./RotativeCard";

export default function Home() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div>
      <h1 className="text-2xl font-roboto bg-mycolor"> wellcome home</h1>
      <Card />
      <RotativeCard />
      <div className="flex justify-around gap-4 w-80 border-2 border-black py-2">
        <div className="size-24 rounded-full bg-conic/[in_hsl_longer_hue] from-red-600 to-red-600"></div>
        <div className="size-24 rounded-full bg-radial-[at_25%_25%] from-white to-zinc-900 to-75%"></div>
      </div>
      <div>
        <button popoverTarget="mypopover"> check for updates </button>
        <div
          popover="manual"
          id="mypopover"
          className="fixed top-0 left-0 bg-[rgba(20,20,20,.5)] w-screen h-screen"
        >
          <div className="fixed top-52 left-52 w-120 h-90 bg-avocado"></div>
        </div>
      </div>
      <button onClick={() => setIsOpen(true)}>open</button>
      <CenteredPopup isOpen={isOpen} onClose={() => setIsOpen(false)}>
        hello
      </CenteredPopup>
    </div>
  );
}
