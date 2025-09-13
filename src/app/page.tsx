"use client";

import Image from "next/image";
import { useFeatureFlagVariantKey } from "posthog-js/react";
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [catCount, setCatCount] = useState(0);

  return (
    <div className={styles.container}>
      <button
        onClick={() => setCatCount((count) => count + 1)}
        className={styles.button}
      >
        {Boolean(catCount)
          ? "Click me to see a another cat!"
          : "Click me for a cat!"}
      </button>

      {!Boolean(catCount) && (
        <div className={styles.kittyBox}>Kitty will appear here!</div>
      )}

      {Boolean(catCount) && <CatImageExperiment refreshCount={catCount} />}
    </div>
  );
}

function CatImageExperiment({ refreshCount }: { refreshCount: number }) {
  const variant = useFeatureFlagVariantKey("cat-variant") ?? "U have adblock!";

  return (
    <Image
      unoptimized
      key={refreshCount}
      src={`https://cataas.com/cat/says/${variant}?height=200&width=300&refresh=${refreshCount}`}
      alt="random cat"
      width={300}
      height={200}
      placeholder="blur"
      blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSJ1cmwoI2dyYWQpIi8+PGxpbmVhckdyYWRpZW50IGlkPSJncmFkIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzk0MDBEMyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0RBNzBENiIvPjwvbGluZWFyR3JhZGllbnQ+PC9zdmc+"
    />
  );
}
