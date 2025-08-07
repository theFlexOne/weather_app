import type { WeatherAlert } from "@/types/mainTypes";

export default function AlertCard({ alerts = [] }: { alerts: WeatherAlert[] }) {
  return (
    <div style={{ display: alerts.length ? "block" : "none" }}>
      {alerts.map((alert) => (
        <AlertDisplay key={alert.start} alert={alert} />
      ))}
    </div>
  );
}

function AlertDisplay({ alert }: { alert: WeatherAlert }) {
  return (
    <div className="flex flex-col gap-1">
      <div>
        <span className="text-sm font-medium mr-2">{alert.event}</span>
        <div>
          <div className="flex gap-2">
            <span className="mr-2 text-sm">Start:</span>
            <span className="text-sm font-medium">
              {new Date(alert.start * 1000).toLocaleString()}
            </span>
          </div>
          <div className="flex gap-2">
            <span className="mr-2 text-sm">End:</span>
            <span className="text-sm font-medium">
              {new Date(alert.end * 1000).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
      <div className="text-sm">{alert.description}</div>
    </div>
  );
}
