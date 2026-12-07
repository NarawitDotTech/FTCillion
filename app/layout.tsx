import "@fontsource/pixelify-sans/700.css";
import type {Metadata} from "next";
import "./style.css";
export const metadata: Metadata = {title:"ftcilliant",description:"An open-ended engineering game for FIRST Tech Challenge teams."};
export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
