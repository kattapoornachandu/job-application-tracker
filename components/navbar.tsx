import { Briefcase } from "lucide-react"
import {Button} from "@/components/ui/button"
import Link from "next/link"
export default function Navbar() {
    return <nav className="border-b border-gray-200 bg-white">
         <div className="container mx-auto flex h-16 items-center px-4">
            <Link href="/" className="flex items-center gap-2 text-xl font-semibold text-primary">
            <Briefcase />
            Job Tracker
           </Link>
           <div>
                <Link href="/sign-in" > 
                <Button variant="ghost" className="text-gray-700 hover:text-black">Log-In</Button>
                 </Link>
            <Link href="/sign-up" > 
             <Button variant="ghost" className="text-gray-700 hover:text-black">Start for free</Button>
            </Link>
          
           </div>
     </div>    
    </nav>
};

