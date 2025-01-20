import Image from "next/image";

export default function Home() {
    return (
        <div
            className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen pb-20 gap-16  font-[family-name:var(--font-geist-sans)]">
            <div className={"border-b-2 w-full mt-10 pb-1 items-center justify-start flex flex-row pl-12 border-neutral-300 dark:border-neutral-800"}>
                <Image
                    className="dark:invert"
                    src="/FlatstickMallet.png"
                    alt="Flatstick Stats logo"
                    width={48}
                    height={48}
                    priority
                />
                <a className={"text-[2.1rem] font-bold"}>Flatstick</a>
            </div>
            <main
                className="flex flex-col md:flex-row gap-8 row-start-2 items-center sm:items-start p-8 sm:p-20 w-full h-fit max-w-[1540px]">
                <div className={"md:w-[50%] flex flex-col justify-center"}>
                    <h1 className={"text-6xl font-extrabold"}>
                        Track. Analyze.
                    </h1>
                    <h1 className={"text-6xl font-extrabold"}>
                        Improve. Perform.
                    </h1>
                    <a className={"text-neutral-600 dark:text-neutral-400 mt-4"}>Simplify your putting game with
                        in-depth stats, helping you
                        track progress, analyze performance, and
                        improve consistency on the green.</a>
                    <a className={"w-48 mt-8 ml-[-1rem]"}
                       href='https://play.google.com/store/apps/details?id=com.intheriches.flatstick&pcampaignid=pcampaignidMKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1'><img
                        alt='Get it on Google Play'
                        src='https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png'/></a>
                </div>
                <div
                    className={"md:w-[50%] md:absolute md:right-0 md:my-auto md:inset-y-0 flex justify-center items-center"}>
                    <Image src={"/landing.png"} alt={"demo graphics"}
                           width={750}
                           height={750}
                    />
                </div>
                <div
                    className="absolute z-[-10] top-20 left-20 h-64 w-24 bg-gradient-to-t from-green-600 to-[#ffffff] dark:to-[#0a0a0a] rounded-b-full opacity-0 md:opacity-40"></div>

                <div
                    className="absolute z-[-10] top-32 right-20 h-96 w-32 bg-gradient-to-t from-[#ffffff] dark:from-[#0a0a0a] to-green-600 dark:to-green-600 rounded-t-full opacity-0 md:opacity-40"></div>

                <div
                    className="absolute z-[-10] bottom-0 left-1/3 h-80 w-28 bg-gradient-to-t from-[#ffffff] dark:from-[#0a0a0a] to-green-600 dark:to-green-600 rounded-t-full opacity-0 md:opacity-40"></div>
            </main>
            <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
            </footer>
        </div>
    );
}
