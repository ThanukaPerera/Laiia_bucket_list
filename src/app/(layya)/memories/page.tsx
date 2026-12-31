import type { Metadata } from "next";
import { Suspense } from "react";

import { LoadingBloom, MemoryBoard } from "@/components";
import { getMemories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Little Memories",
  description: "A personal scrapbook of the laughs, the little adventures and the days worth keeping.",
};

export default function MemoriesPage() {
  return (
    <div className="pt-8 pb-5 tablet:pt-12 tablet:pb-[30px]">
      <Suspense fallback={<LoadingBloom>Opening your scrapbook...</LoadingBloom>}>
        <Memories />
      </Suspense>
    </div>
  );
}

async function Memories() {
  return <MemoryBoard memories={await getMemories()} />;
}
