'use client';
import Navbar from "@/components/Navbar";
import ShapeGrid from "@/components/ShapeGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowDown, ArrowRight, Link } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
export default function HomePage(){
  const [hostname, setHostname] = useState("");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  useEffect(()=>{
    setHostname(window.location.host);
    setMounted(true);
  }, [])
  const isDark = resolvedTheme === "dark";
  return <div className="flex flex-col items-center h-screen">
    <div className="fixed top-0 left-0 w-screen h-screen -z-1">
      {mounted && <ShapeGrid
        shape="square"
        direction="down"
        lineColor={isDark ? "#2a2734" : "#dcdce49d"}
        hoverColor={isDark ? "#93c5fd" : "#60a5fa"}
        hoverFillColor={isDark ? "#93c5fd" : "#60a5fa"}
        fillOpacity={0.15}
        cellSize={44}
        speed={0.6}
        tiltX={0}
        tiltY={0}
        rainbow={false}
        lineWidth={1}
        radius={2}
        trail={0.9}
        glow={0}
        twinkle={0.2}
        fade={1}
        dpr={1}
        clickCascade={false}
        intro={false}
      />}
    </div>
    <Navbar/>
    <div className="w-full max-w-[1200px] h-full">
      <div className="h-full flex items-center px-20 gap-10">
        <div className="flex flex-col basis-[60%] min-w-0">
          <div className="flex items-end">
            <h1 className="text-primary text-6xl font-black">To.</h1>
            <p className="mb-0.5 text-muted-foreground">(to-dot)</p>
          </div>
          <p className="text-lg mt-2 ml-3.5">A straightforward URL shortener.</p>
          <div className="ml-3.5 mt-4 rounded-lg h-max flex">
            <Input className="w-full h-12 px-4 text-base! bg-background!" placeholder="Paste your URL here" raised/>
            <Button className="ml-2 size-12" size="icon-lg" raised>
              <ArrowRight className="size-5"/>
            </Button>
          </div>
        </div>
        <div className="flex flex-col basis-[40%] min-w-0 items-center justify-center">
          <div className="p-2 rounded-md flex items-center border max-w-full raised bg-background!">
            <Link className="size-3 shrink-0 text-muted-foreground"/>
            <p className="text-sm ml-1 truncate text-muted-foreground">https://ridiculouslylonglink.com/superlonglink</p>
          </div>
          <ArrowDown className="my-4 text-muted-foreground" strokeWidth={1.5}/>
          <div className="p-3 rounded-md flex items-center border border-primary dark:border-border max-w-full raised raised-primary dark:raised-secondary bg-background!">
            <Link className="size-4 shrink-0 text-primary "/>
            <p className="text ml-2 truncate text-primary dark:text-foreground">https://{hostname}/shortened</p>
          </div>
        </div>
      </div>
    </div>
  </div>
}