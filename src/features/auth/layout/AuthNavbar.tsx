
"use client";

import { ModeToggle } from "@/shared";
import Link from "next/link";


export default function AuthNavbar() {
  return (
    <div>
      <header className=" fixed top-0 left-0 w-full bg-background/30 backdrop-blur-md p-4  z-50 py-4">
        <div className=" flex justify-between  items-center mx-auto container ">
          <div className="left text-lg font-bold">
             <Link href="/" >
            <span className="text-4xl text-primary">V</span>erano
          </Link>
          </div>
          <div className="right flex items-center gap-4">
            
            <ModeToggle />
          </div>
        </div>
      </header>
    </div>
  );
}
