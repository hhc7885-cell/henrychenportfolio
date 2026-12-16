"use client";

import Image from "next/image";
import { useState } from "react";
import { publicAsset } from "@/lib/public-asset";
import styles from "./reader.module.css";

type Props = { screens: string[]; captions: string[] };

export function PageReader({ screens, captions }: Props) {
  const [index, setIndex] = useState(0);
  const image = publicAsset(screens[index]);
  const move = (step: number) =>
    setIndex((current) => (current + step + screens.length) % screens.length);

  return (
    <section
      id="pages"
      className={styles.reader}
      aria-label="在线阅读"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.target instanceof HTMLSelectElement || event.altKey) return;
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <div className={styles.controls}>
        <select
          aria-label="选择阅读内容"
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
        >
          {captions.map((caption, i) => (
            <option key={caption} value={i}>
              {String(i + 1).padStart(2, "0")}　{caption}
            </option>
          ))}
        </select>
        <div className={styles.nav}>
          <button onClick={() => move(-1)} aria-label="上一页">←</button>
          <span aria-live="polite">{index + 1} / {screens.length}</span>
          <button onClick={() => move(1)} aria-label="下一页">→</button>
        </div>
        <a href={image} target="_blank" rel="noreferrer">查看大图 ↗</a>
      </div>
      <a className={styles.sheet} href={image} target="_blank" rel="noreferrer">
        <Image
          key={image}
          src={image}
          width={1920}
          height={1080}
          alt={captions[index] + "（在新标签页查看大图）"}
          unoptimized
        />
      </a>
    </section>
  );
}
