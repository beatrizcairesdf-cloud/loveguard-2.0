import { createContext, useContext, useState, type ReactNode } from "react";
import type { Analysis } from "./safety";
export type RecordItem = { id: string; date: string; result: Analysis };
type State = {
  records: RecordItem[];
  save: (result: Analysis) => void;
  remove: (id: string) => void;
  clear: () => void;
};
const GuardContext = createContext<State | null>(null);
export function GuardProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<RecordItem[]>([]);
  return (
    <GuardContext.Provider
      value={{
        records,
        save: (result) =>
          setRecords((old) => [
            {
              id: crypto.randomUUID(),
              date: new Date().toLocaleString("pt-BR"),
              result: {
                ...result,
                findings: result.findings.map((f) => ({ ...f, excerpt: "Trecho não armazenado" })),
              },
            },
            ...old,
          ]),
        remove: (id) => setRecords((old) => old.filter((r) => r.id !== id)),
        clear: () => setRecords([]),
      }}
    >
      {children}
    </GuardContext.Provider>
  );
}
export function useGuard() {
  const value = useContext(GuardContext);
  if (!value) throw new Error("GuardProvider required");
  return value;
}
