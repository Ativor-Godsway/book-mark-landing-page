import illustration from "../assets/images/illustration-hero.svg";

export default function Home() {
  return (
    <main
      id="home"
      className="flex flex-col gap-4 items-center lg:flex-row-reverse px-5 h-[100vh] lg:h-[70vh] mb-3 "
    >
      <img
        className="mb-10 mt-40 w-[85vw] max-w-[500px]  lg:w-[50vw] "
        src={illustration}
        alt="Illustration"
      />
      <div className="flex flex-col gap-5 ">
        <h1 className="text-4xl bold text-center md:text-5xl ">
          A Simple Bookmark Manager
        </h1>
        <p className="text-center text-[#5c5b5b] mb-5 md:w-[60%] m-auto ">
          A clean and simple interface to organize your favorite websites. Open
          a new browser tab and and see your sites load instantly. Try for free{" "}
        </p>
        <div className="flex justify-center gap-5 ">
          <button className="px-5 py-3 bg-[hsl(231,69%,60%)]  w-[11rem] rounded-md hover:bg-white hover:text-[hsl(231,69%,60%)] border text-white border-[hsl(231,69%,60%) ">
            Get it on Chrome{" "}
          </button>
          <button className="px-5 py-3 bg-[hsl(240,5%,96%)] text-[#424242] w-[11rem] rounded-md ">
            Get it on Firefox{" "}
          </button>
        </div>
      </div>
    </main>
  );
}
