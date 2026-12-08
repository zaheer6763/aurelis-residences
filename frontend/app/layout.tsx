import './globals.css';
import type { ReactNode } from 'react';
export const metadata = {title:'Aurelis Residences',description:'An elevated way to live'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
