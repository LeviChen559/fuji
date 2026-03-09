import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import fuji from "@/assets/images/fuji.png";

export default function Home() {
  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #FCEADE 0%, #FCEADE 50%, #25CED120 100%)",
      }}
    >
      {/* Background blobs */}
      <div
        className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-30"
        style={{ background: "#25CED1" }}
      />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ background: "#FF8A5B" }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Text */}
        <div className="flex flex-col gap-6">
          <Badge
            className="w-fit text-sm px-3 py-1 border-0 text-white"
            style={{ background: "#EA526F" }}
          >
            The Curious Cat
          </Badge>
          <h1
            className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-tight"
            style={{
              color: "#EA526F",
              fontFamily: "var(--font-plus-jakarta), sans-serif",
            }}
          >
            Meet the <span style={{ color: "#FF8A5B" }}>Fuji</span>
          </h1>

          {/* Mobile-only image */}
          <div className="relative flex justify-center md:hidden my-2">
            <div
              className="relative w-64 h-64 rounded-full overflow-hidden shadow-2xl"
              style={{
                border: "8px solid #FFFFFF",
                boxShadow: "0 25px 50px #25CED140",
                background: "#0A2342",
              }}
            >
              <Image
                src={fuji}
                alt="Adorable cat looking at the camera"
                fill
                className="object-cover object-[center_-10%] scale-150 saturate-150 brightness-110 contrast-110"
                priority
              />
            </div>
            <div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-2xl px-5 py-2 shadow-lg flex items-center gap-2"
              style={{ background: "#FFFFFF", border: "1px solid #FF8A5B" }}
            >
              <span className="text-xl">🐾</span>
              <span className="font-semibold" style={{ color: "#333333" }}>Fuji</span>
            </div>
          </div>

          <p
            className="text-xl leading-relaxed max-w-md line-clamp-4"
            style={{ color: "#333333CC" }}
          >
            {`He is active, playful, and loves belly rubs. With his charming personality and adorable wrinkles, Fuji has won the hearts of everyone he meets. Whether he's chasing after toys or snuggling up for a nap, Fuji is the epitome of feline cuteness.`}
          </p>
          <div
            className="flex gap-6 pt-2 text-sm"
            style={{ color: "#33333399" }}
          >
            <div>
              <span className="text-2xl font-bold" style={{ color: "#333333" }}>
                1 Y
              </span>
              <p>SEP 2024</p>
            </div>
            <div className="w-px" style={{ background: "#25CED140" }} />
            <div>
              <span className="text-2xl font-bold" style={{ color: "#333333" }}>
                7 KG
              </span>
              <p>Pounds of love</p>
            </div>
          </div>
          <div style={{ color: "#333333CC" }}>
            <p>
              If you find him alone, please contact us immediately. He is a very
              friendly cat and loves meeting new people, but we want to make
              sure he gets back home safely. Thank you for your help in keeping
              our beloved Fuji safe!
            </p>
            <p className="mt-2">
              <a
                href="mailto:levi.cyj@gmail.com"
                className="hover:underline font-medium"
                style={{ color: "#0A2342" }}
              >
                Email: levi.cyj@gmail.com
              </a>
              <p className="mt-1">
                <a
                  href="tel:+1234567890"
                  className="hover:underline font-medium"
                  style={{ color: "#0A2342" }}
                >
                  Tel: +1 (234) 567-890
                </a>
              </p>
              {/* <p className="mt-1">
                We are offering a reward for any information leading to his safe
                return. Please help us bring our beloved Fuji back home!
              </p> */}
            </p>
          </div>
        </div>

        {/* Hero image — desktop only */}
        <div className="relative justify-center hidden md:flex">
          <div
            className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden shadow-2xl"
            style={{
              border: "8px solid #FFFFFF",
              boxShadow: "0 25px 50px #25CED140",
              background: "#0A2342",
            }}
          >
            <Image
              src={fuji}
              alt="Adorable cat looking at the camera"
              fill
              className="object-cover object-[center_-10%] scale-150 saturate-150 brightness-110 contrast-110
              
              "
              priority
            />
          </div>
          {/* Floating badge */}
          <div
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-2xl px-5 py-2 shadow-lg flex items-center gap-2"
            style={{ background: "#FFFFFF", border: "1px solid #FF8A5B" }}
          >
            <span className="text-xl">🐾</span>
            <span className="font-semibold" style={{ color: "#333333" }}>
              Fuji
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
