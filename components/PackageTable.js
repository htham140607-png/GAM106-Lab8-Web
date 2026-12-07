"use client";

import Link from "next/link";
import { callApi } from "@/lib/api";
import { money, xu } from "@/lib/format";
import { useApiData } from "@/lib/use-api-data";
import { DataTable, LoadState } from "./Shared";

const loadPackages = () => callApi("/api/topup-packages");

const columns = [
  { label: "Gói", render: (item) => item.name },
  { label: "Giá", render: (item) => money(item.price), number: true },
  { label: "Xu", render: (item) => xu(item.xu), number: true },
  {
    label: "Thưởng",
    number: true,
    render: (item) => item.bonusXu ? <strong className="bonus">+{xu(item.bonusXu)}</strong> : "—",
  },
];

export default function PackageTable() {
  const data = useApiData(loadPackages);

  return (
    <>
      <LoadState data={data} empty={data.value?.length === 0 && "Chưa có gói đang bán."}
        errorMessage="Chưa tải được bảng giá, hãy thử lại sau.">
        <DataTable label="Bảng giá gói nạp" columns={columns} rows={data.value || []} />
      </LoadState>
      <p>Bản demo phục vụ học tập – không thu tiền thật.</p>
      <div><Link className="button" href="/nap-tien">Nạp ngay</Link></div>
    </>
  );
}
