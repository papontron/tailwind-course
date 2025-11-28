export default function RotativeCard() {
  return (
    <div className="perspective-distant border-2 border-black">
      <div className="rotate-z-43 rotate-x-51 transform-3d flex flex-col">
        <div className="rounded-2xl border-red-500 border-2 w-60 block">
          <h1 className="m-4">hello world</h1>
          <div>good aternoon</div>
          <img src="/vite.svg" className="w-40"></img>
        </div>
      </div>
    </div>
  );
}
