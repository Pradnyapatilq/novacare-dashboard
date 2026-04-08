import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { BedStats } from "@/types/emergency";
import { AlertTriangle, BedDouble, Wifi } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  loading?: boolean;
  "data-ocid"?: string;
}

function StatCard({
  icon,
  label,
  value,
  colorClass,
  bgClass,
  borderClass,
  loading,
  "data-ocid": ocid,
}: StatCardProps) {
  return (
    <Card
      className={`relative overflow-hidden border ${borderClass} shadow-card bg-card transition-smooth hover:shadow-minimal`}
      data-ocid={ocid}
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-display font-600 text-muted-foreground uppercase tracking-widest mb-2">
              {label}
            </p>
            {loading ? (
              <Skeleton className="h-10 w-20 rounded-lg" />
            ) : (
              <p
                className={`text-4xl font-display font-700 ${colorClass} tabular-nums leading-none`}
              >
                {value}
              </p>
            )}
          </div>
          <div
            className={`flex items-center justify-center w-11 h-11 rounded-xl ${bgClass} border ${borderClass} flex-shrink-0`}
          >
            <span className={colorClass}>{icon}</span>
          </div>
        </div>
      </div>
      {/* Subtle accent bar at bottom */}
      <div className={`h-0.5 w-full ${bgClass.replace("/10", "/40")}`} />
    </Card>
  );
}

interface BedStatsCardsProps {
  stats: BedStats | undefined;
  loading: boolean;
}

export function BedStatsCards({ stats, loading }: BedStatsCardsProps) {
  const cards = [
    {
      icon: <BedDouble className="w-5 h-5" />,
      label: "Total Beds",
      value: stats ? Number(stats.total) : "—",
      colorClass: "text-foreground",
      bgClass: "bg-muted/60",
      borderClass: "border-border",
      ocid: "stat-total-beds",
    },
    {
      icon: <Wifi className="w-5 h-5" />,
      label: "Available Beds",
      value: stats ? Number(stats.available) : "—",
      colorClass: "text-primary",
      bgClass: "bg-primary/10",
      borderClass: "border-primary/20",
      ocid: "stat-available-beds",
    },
    {
      icon: <AlertTriangle className="w-5 h-5" />,
      label: "Active Emergencies",
      value: stats ? Number(stats.activeEmergencies) : "—",
      colorClass: "text-destructive",
      bgClass: "bg-destructive/10",
      borderClass: "border-destructive/20",
      ocid: "stat-active-emergencies",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => (
        <StatCard
          key={card.label}
          icon={card.icon}
          label={card.label}
          value={card.value}
          colorClass={card.colorClass}
          bgClass={card.bgClass}
          borderClass={card.borderClass}
          loading={loading}
          data-ocid={card.ocid}
        />
      ))}
    </div>
  );
}
