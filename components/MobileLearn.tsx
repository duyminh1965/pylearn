"use client";

import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Link from "next/link";
import { sidebarLinks } from './contents';
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const MobileNav = () => {
  const pathname = usePathname();
  return (
    <section >
      <Sheet >
        <SheetTrigger>
          <Menu className="h-5 w-5 text-amber-100" />
        </SheetTrigger>
        <SheetContent side="left" className="border-none bg-slate-800 text-white">          
          <div className="flex h-[calc(100vh-72px)] flex-col justify-between overflow-y-auto">
            <SheetClose asChild>
              <nav className="flex h-full flex-col gap-6 text-white">
                {sidebarLinks.map(({ route, label, imgURL }) => {
                  const isActive = pathname === route || pathname.startsWith(`${route}/`);

                  return <SheetClose asChild key={route}><Link href={route} className={cn("flex gap-3 items-center py-4 max-lg:px-4 justify-start",{ 
                    'bg-nav-focus border-r-4 border-orange-200': isActive
                    })} >                      
                      <p>{label}</p>
                  </Link></SheetClose>
                })}
              </nav>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </section>
  )
}

export default MobileNav