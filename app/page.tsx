import Link from "next/link";

export default function Home() {
    return (
        <main >
            <div className="grid gap-4 sm:grid-cols-2">
                <Link href="/page1">
                    Lista 01 
                </Link>

                <Link href="/page2">
                    Lista 02
                </Link>
            </div>
        </main>
    );
}
