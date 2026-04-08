import { BedStatsCards } from "@/components/BedStatsCards";
import { EmergencyCaseTable } from "@/components/EmergencyCaseTable";
import { QRUploadSection } from "@/components/QRUploadSection";
import { Badge } from "@/components/ui/badge";
import { useBedStats } from "@/hooks/useBedStats";
import { useEmergencyCases } from "@/hooks/useEmergencyCases";
import { ListFilter, QrCode, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Toaster } from "sonner";

function useLastRefreshLabel(dataUpdatedAt: number) {
  const [label, setLabel] = useState("Just now");

  useEffect(() => {
    const update = () => {
      const diff = Math.floor((Date.now() - dataUpdatedAt) / 1000);
      if (diff < 5) setLabel("Just now");
      else if (diff < 60) setLabel(`${diff}s ago`);
      else setLabel(`${Math.floor(diff / 60)}m ago`);
    };
    update();
    const id = setInterval(update, 2000);
    return () => clearInterval(id);
  }, [dataUpdatedAt]);

  return label;
}

export default function DashboardPage() {
  const { data: bedStats, isLoading: statsLoading } = useBedStats();
  const {
    data: cases,
    isLoading: casesLoading,
    dataUpdatedAt,
  } = useEmergencyCases();

  const refreshLabel = useLastRefreshLabel(dataUpdatedAt);
  const pendingCount = cases?.length ?? 0;

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          classNames: {
            toast: "font-body text-sm",
            title: "font-display font-600",
          },
        }}
      />

      <div className="space-y-6">
        {/* Stat cards */}
        <BedStatsCards stats={bedStats} loading={statsLoading} />

        {/* QR Upload panel */}
        <section
          className="bg-card border border-border rounded-xl shadow-card overflow-hidden"
          data-ocid="qr-panel"
        >
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-border bg-muted/30">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20">
              <QrCode className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="font-display font-700 text-foreground text-sm">
                QR Emergency Intake
              </h2>
              <p className="text-xs text-muted-foreground font-body leading-none">
                Scan QR code sent by patient to add to queue
              </p>
            </div>
          </div>
          <div className="p-5">
            <QRUploadSection />
          </div>
        </section>

        {/* Emergency cases table */}
        <section
          className="bg-card border border-border rounded-xl shadow-card overflow-hidden"
          data-ocid="cases-panel"
        >
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-destructive/10 border border-destructive/20">
                <ListFilter className="w-4 h-4 text-destructive" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display font-700 text-foreground text-sm">
                    Active Emergency Cases
                  </h2>
                  {!casesLoading && (
                    <Badge
                      variant="secondary"
                      className="text-xs font-display font-600 h-5 px-2 bg-destructive/10 text-destructive border border-destructive/20"
                    >
                      {pendingCount}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground font-body leading-none">
                  Pending cases requiring bed allocation
                </p>
              </div>
            </div>

            {/* Last refresh indicator */}
            <div
              className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground font-body shrink-0"
              data-ocid="refresh-indicator"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-pulse-slow text-primary/60" />
              <span>Updated {refreshLabel}</span>
            </div>
          </div>

          <EmergencyCaseTable cases={cases} loading={casesLoading} />
        </section>
      </div>
    </>
  );
}
