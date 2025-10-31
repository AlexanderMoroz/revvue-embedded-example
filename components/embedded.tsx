'use client';
import dynamic from "next/dynamic"

const NoSSRApp = dynamic(
    () => import("./no-ssr").then(m => m.NoSSRRevvue),
    {ssr: false}
);

export function EmbeddedApp() {
    return <NoSSRApp />
};