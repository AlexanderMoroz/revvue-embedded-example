import Script from "next/script";

export function NoSSRRevvue() {
    return <div className="mt-4 mb-8 w-full">
        <div data-revvue-embedded="780822c5-d0f8-43f0-9ee4-ce054a767114" data-revvue-tenant="revvuedev"></div>
        <Script src="//app.revvue.ai/embedded/embedded.js"></Script>
    </div>
}