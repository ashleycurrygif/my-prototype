import { Button } from "@/components/ui/button";
import FileExportIcon from "@material-symbols/svg-400/rounded/file_export.svg?react";

export default function EfficiencyOverviewPage() {
  const lastUpdated = new Date().toLocaleString();

  return (
    <div className="flex flex-col">
      {/* Page header */}
      <div className="flex flex-col gap-2 border-b border-neutral-stroke-3-rest bg-neutral-background-1-rest px-8 py-4">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center py-1">
            <h1 className="flex-1 text-700 font-semibold text-neutral-foreground-1-rest">
              Efficiency overview
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" color="default" size="md">
              <FileExportIcon className="size-5" />
              Export
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="shrink-0 text-300 text-neutral-foreground-3-rest">
            Review your cloud spend over time to identify potential savings.
          </p>
          <div className="min-w-0 flex-1" />
          <p className="shrink-0 text-200 text-neutral-foreground-3-rest">
            Last updated: {lastUpdated}
          </p>
        </div>
      </div>

      {/* Page content */}
      <div className="flex flex-col gap-5 overflow-y-auto px-8 py-6">
        {/* Swap element placeholder — filters / summary bar */}
        <div className="flex h-9 w-full items-center justify-center rounded bg-brand-background-2-rest">
          <span className="text-100 text-brand-foreground-2-rest">
            Replace me
          </span>
        </div>

        {/* Swap element placeholder — main chart area */}
        <div className="flex min-h-[256px] w-full items-center justify-center rounded bg-brand-background-2-rest">
          <span className="text-100 text-brand-foreground-2-rest">
            Replace me
          </span>
        </div>
      </div>
    </div>
  );
}
