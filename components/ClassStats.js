"use client";

import Image from "next/image";
import { callApi } from "@/lib/api";
import { useApiData } from "@/lib/use-api-data";
import { LoadState } from "./Shared";

const loadClasses = () => callApi("/api/classes");

export default function ClassStats({ classes }) {
  const data = useApiData(loadClasses);

  return (
    <>
      {(data.loading || data.error) && <LoadState data={data} />}
      <div className="class-grid">
        {classes.map((item) => {
          const stats = data.value?.find((entry) => entry.name === item.title);
          return (
            <article className="class-card" key={item.title}>
              <div className="picture portrait">
                <Image src={`/images/${item.image}`} alt={item.alt} fill sizes="(max-width: 959px) 100vw, 33vw" />
              </div>
              <div className="card-copy fields">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {stats && (
                  <dl className="stats">
                    <div><dt>HP</dt><dd>{stats.baseHp} (+{stats.hpPerLevel}/cấp)</dd></div>
                    <div><dt>Công</dt><dd>{stats.baseAttack} (+{stats.attackPerLevel}/cấp)</dd></div>
                    <div><dt>Thủ</dt><dd>{stats.baseDefense} (+{stats.defensePerLevel}/cấp)</dd></div>
                  </dl>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
