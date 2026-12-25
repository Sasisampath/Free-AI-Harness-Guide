import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Free AI Harness Guide | All That Jazz Episode 02 | JazzHQ",description:"Understand AI models, harnesses and agents with practical architecture, business workflows and a downloadable implementation checklist.",robots:{index:false,follow:false},openGraph:{title:"Give your AI more than intelligence. | JazzHQ",description:"A practical, beginner-friendly guide to AI harness infrastructure."}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
