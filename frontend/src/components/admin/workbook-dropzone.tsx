"use client";

import { FileSpreadsheet, UploadCloud, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type DragEvent } from "react";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAX_MB = 25;

export function WorkbookDropzone() {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [over, setOver] = useState(false);

  const accept = (f: File | undefined) => {
    if (!f) return;
    if (!/\.(xlsx|xlsm)$/i.test(f.name)) return setError("Choose an Excel workbook (.xlsx).");
    if (f.size > MAX_MB * 1024 * 1024) return setError(`The file is larger than ${MAX_MB} MB.`);
    setError(null);
    setFile(f);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    accept(e.dataTransfer.files[0]);
  };

  if (file) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-sheet)] bg-sheet p-6 ring-1 ring-rule">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-[var(--radius-control)] bg-success-wash text-success">
            <FileSpreadsheet className="size-6" aria-hidden />
          </span>
          <div>
            <p className="font-medium text-ink">{file.name}</p>
            <p className="text-sm text-slate">{(file.size / 1024 / 1024).toFixed(1)} MB, ready to read</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setFile(null)} className={buttonClass({ variant: "ghost", size: "md" })}>
            <X className="size-4" aria-hidden /> Remove
          </button>
          <Link href="/admin/import/mapping" className={buttonClass({ size: "md" })}>
            Continue to column mapping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
        className={cn(
          "flex flex-col items-center rounded-[var(--radius-sheet)] border-2 border-dashed px-6 py-16 text-center transition-colors",
          over ? "border-gilt bg-gilt-wash" : "border-rule-strong bg-sheet",
        )}
      >
        <UploadCloud className="size-10 text-navy-500" aria-hidden />
        <p className="mt-4 font-display text-xl font-medium text-navy">Drop the workbook here</p>
        <p className="mt-1 text-sm text-slate">Excel .xlsx, up to {MAX_MB} MB</p>
        <button
          type="button"
          onClick={() => input.current?.click()}
          className={buttonClass({ variant: "secondary", className: "mt-6" })}
        >
          Choose file
        </button>
        <input
          ref={input}
          type="file"
          accept=".xlsx,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          className="sr-only"
          aria-label="Choose workbook file"
          onChange={(e) => accept(e.target.files?.[0])}
        />
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
