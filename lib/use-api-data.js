"use client";

import { useEffect, useReducer, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, logout } from "./api";

export function useApiData(load, protectedPage = false) {
  const router = useRouter();
  const [revision, refresh] = useReducer((value) => value + 1, 0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (protectedPage && !getToken()) {
      router.replace("/dang-nhap");
      return;
    }

    let active = true;
    load().then((value) => {
      if (active) setResult({ load, revision, value });
    }).catch((error) => {
      if (!active) return;

      if (protectedPage && error.status === 401) {
        logout();
        router.replace("/dang-nhap");
        return;
      }

      setResult({ load, revision, error });
    });

    return () => { active = false; };
  }, [load, protectedPage, revision, router]);

  const current = result?.load === load && result.revision === revision ? result : null;
  return {
    value: current?.value,
    error: current?.error,
    loading: !current,
    refresh,
    setValue: (update) => setResult((previous) => {
      if (previous?.load !== load || previous.revision !== revision || previous.error) return previous;
      return { ...previous, value: update(previous.value) };
    }),
  };
}

export function useSessionError() {
  const router = useRouter();

  return (error) => {
    if (error.status !== 401) return false;
    logout();
    router.replace("/dang-nhap");
    return true;
  };
}
