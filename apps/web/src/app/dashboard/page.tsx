"use client";

import { useEffect, useState } from "react";

const alerts = [
  {
    id: "alert-1",
    title: "Multiple failed login attempts",
    source: "192.168.1.45",
    severity: "High",
    time: "2 min ago",
  },
  {
    id: "alert-2",
    title: "Suspicious network activity",
    source: "10.0.0.24",
    severity: "Critical",
    time: "8 min ago",
  },
  {
    id: "alert-3",
    title: "Unusual account activity",
    source: "192.168.1.12",
    severity: "Medium",
    time: "15 min ago",
  },
];

const initialAssets = [
  {
    id: "asset-1",
    name: "Main Windows Server",
    ip: "192.168.1.10",
    os: "Windows Server",
    status: "Online",
  },
  {
    id: "asset-2",
    name: "Linux Database",
    ip: "192.168.1.20",
    os: "Ubuntu Linux",
    status: "Online",
  },
  {
    id: "asset-3",
    name: "Office Router",
    ip: "192.168.1.1",
    os: "Network Device",
    status: "Offline",
  },
];

function isValidIPv4(ip: string) {
  const parts = ip.split(".");

  if (parts.length !== 4) return false;

  return parts.every((part) => {
    if (!/^\d+$/.test(part)) return false;

    const number = Number(part);

    return number >= 0 && number <= 255;
  });
}

export default function Home() {
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState<string[]>([]);
  const [assets, setAssets] = useState(initialAssets);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [editingAssetId, setEditingAssetId] = useState<string | null>(null);

  const [assetName, setAssetName] = useState("");
  const [assetIP, setAssetIP] = useState("");
  const [assetOS, setAssetOS] = useState("Windows");
  const [assetStatus, setAssetStatus] = useState("Online");

  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  // Load saved assets when the dashboard opens
useEffect(() => {
  try {
    const savedAssets = localStorage.getItem("sentinelite-assets");

    if (savedAssets) {
      const parsedAssets = JSON.parse(savedAssets);

      if (Array.isArray(parsedAssets)) {
        setAssets(parsedAssets);
      }
    }
  } catch (error) {
    console.error("Could not load saved assets:", error);
  } finally {
    setAssetsLoaded(true);
  }
}, []);

// Save assets whenever they change
useEffect(() => {
  if (!assetsLoaded) return;

  try {
    localStorage.setItem(
      "sentinelite-assets",
      JSON.stringify(assets)
    );
  } catch (error) {
    console.error("Could not save assets:", error);
  }
}, [assets, assetsLoaded]);

  const openAlerts = alerts.length - acknowledgedAlerts.length;

  const criticalThreats = alerts.filter(
    (alert) => alert.severity === "Critical"
  ).length;

  const filteredAlerts = alerts.filter((alert) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      alert.title.toLowerCase().includes(search) ||
      alert.source.toLowerCase().includes(search);

    const matchesSeverity =
      severityFilter === "All" ||
      alert.severity === severityFilter;

    const isAcknowledged = acknowledgedAlerts.includes(alert.id);

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Open" && !isAcknowledged) ||
      (statusFilter === "Acknowledged" && isAcknowledged);

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const stats = [
    {
      label: "Total Events",
      value: "12,458",
      detail: "+12.5% today",
    },
    {
      label: "Open Alerts",
      value: openAlerts.toString(),
      detail: "Requires attention",
    },
    {
      label: "Protected Assets",
      value: assets.length.toString(),
      detail: "Devices registered",
    },
    {
      label: "Critical Threats",
      value: criticalThreats.toString(),
      detail: "Needs investigation",
    },
  ];

  function acknowledgeAlert(id: string) {
    setAcknowledgedAlerts((previous) => [...previous, id]);
  }

  function addAsset() {
    if (!assetName.trim() || !assetIP.trim()) {
      alert("Please enter an asset name and IP address.");
      return;
    }

    if (!isValidIPv4(assetIP.trim())) {
      alert("Please enter a valid IPv4 address.");
      return;
    }

    const ipExists = assets.some(
      (asset) =>
        asset.ip === assetIP.trim() &&
        asset.id !== editingAssetId
    );

    if (ipExists) {
      alert("This IP address is already registered.");
      return;
    }

    if (editingAssetId) {
      setAssets((previous) =>
        previous.map((asset) =>
          asset.id === editingAssetId
            ? {
                ...asset,
                name: assetName.trim(),
                ip: assetIP.trim(),
                os: assetOS,
                status: assetStatus,
              }
            : asset
        )
      );
    } else {
      const newAsset = {
        id: `asset-${Date.now()}`,
        name: assetName.trim(),
        ip: assetIP.trim(),
        os: assetOS,
        status: assetStatus,
      };

      setAssets((previous) => [...previous, newAsset]);
    }

    cancelEditing();
  }

  function removeAsset(id: string) {
    setAssets((previous) =>
      previous.filter((asset) => asset.id !== id)
    );

    if (editingAssetId === id) {
      cancelEditing();
    }
  }

  function startEditing(asset: (typeof initialAssets)[number]) {
    setEditingAssetId(asset.id);
    setAssetName(asset.name);
    setAssetIP(asset.ip);
    setAssetOS(asset.os);
    setAssetStatus(asset.status);
  }

  function cancelEditing() {
    setEditingAssetId(null);
    setAssetName("");
    setAssetIP("");
    setAssetOS("Windows");
    setAssetStatus("Online");
  }

  return (
    <main className="min-h-screen bg-[#090d18] text-slate-100 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 bg-[#0d1322] p-6">
        <div>
          <h1 className="text-2xl font-bold text-cyan-400">
            SentinelLite
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Security Monitoring Platform
          </p>
        </div>

        <nav className="mt-12 space-y-3">
          <div className="bg-cyan-500/10 text-cyan-400 rounded-lg px-4 py-3 text-sm font-medium">
            Dashboard
          </div>

          <div className="text-slate-400 px-4 py-3 text-sm">
            Alerts
          </div>

          <div className="text-slate-400 px-4 py-3 text-sm">
            Assets
          </div>

          <div className="text-slate-400 px-4 py-3 text-sm">
            Events
          </div>

          <div className="text-slate-400 px-4 py-3 text-sm">
            Settings
          </div>
        </nav>

        <div className="mt-auto border border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            <p className="text-sm text-green-400">
              System Operational
            </p>
          </div>

          <p className="text-xs text-slate-500 mt-2">
            All monitoring systems running.
          </p>
        </div>
      </aside>

      {/* Main Dashboard */}
      <section className="flex-1 p-5 md:p-8 overflow-hidden">

        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold">
              Security Overview
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Monitor your security environment.
            </p>
          </div>

          <div className="text-sm text-slate-400 border border-slate-800 rounded-lg px-4 py-2 w-fit">
            Live Monitoring
          </div>
        </header>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#111827] border border-slate-800 rounded-xl p-5"
            >
              <p className="text-sm text-slate-400">
                {stat.label}
              </p>

              <h3 className="text-3xl font-bold mt-3">
                {stat.value}
              </h3>

              <p className="text-xs text-cyan-400 mt-2">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

          {/* Alert Management */}
          <div className="xl:col-span-2 bg-[#111827] border border-slate-800 rounded-xl p-5">

            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold">
                  Alert Management
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Review and manage security alerts.
                </p>
              </div>

              <span className="text-xs text-slate-400">
                {filteredAlerts.length} results
              </span>
            </div>

            {/* Search */}
            <div className="mt-5">
              <input
                type="text"
                placeholder="Search alerts or IP addresses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#090d18] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
              />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="w-full bg-[#090d18] border border-slate-700 rounded-lg px-3 py-3 text-sm text-white outline-none focus:border-cyan-400"
              >
                <option value="All">All severities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-[#090d18] border border-slate-700 rounded-lg px-3 py-3 text-sm text-white outline-none focus:border-cyan-400"
              >
                <option value="All">All statuses</option>
                <option value="Open">Open</option>
                <option value="Acknowledged">Acknowledged</option>
              </select>
            </div>

            {/* Alert List */}
            <div className="mt-5 space-y-3">
              {filteredAlerts.length > 0 ? (
                filteredAlerts.map((alert) => {
                  const isAcknowledged =
                    acknowledgedAlerts.includes(alert.id);

                  return (
                    <div
                      key={alert.id}
                      className="border border-slate-800 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                    >
                      <div>
                        <h4 className="font-medium text-sm">
                          {alert.title}
                        </h4>

                        <p className="text-xs text-slate-500 mt-2">
                          Source: {alert.source}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 mt-3">
                          <span
                            className={`text-xs font-medium ${
                              alert.severity === "Critical"
                                ? "text-red-400"
                                : alert.severity === "High"
                                ? "text-orange-400"
                                : "text-yellow-400"
                            }`}
                          >
                            {alert.severity}
                          </span>

                          <span
                            className={`text-xs ${
                              isAcknowledged
                                ? "text-green-400"
                                : "text-cyan-400"
                            }`}
                          >
                            {isAcknowledged
                              ? "Acknowledged"
                              : "Open"}
                          </span>

                          <span className="text-xs text-slate-500">
                            {alert.time}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        disabled={isAcknowledged}
                        className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                          isAcknowledged
                            ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                            : "bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20"
                        }`}
                      >
                        {isAcknowledged
                          ? "Acknowledged"
                          : "Acknowledge"}
                      </button>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-slate-500 text-center py-8">
                  No alerts found. Try changing your filters.
                </p>
              )}
            </div>
          </div>

          {/* System Health */}
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-5">
            <h3 className="text-lg font-semibold">
              System Health
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              Current platform status.
            </p>

            <div className="mt-6 space-y-5">
              {[
                { name: "API Gateway", status: "Operational" },
                { name: "Event Processor", status: "Operational" },
                { name: "Alert Engine", status: "Operational" },
                { name: "Database", status: "Operational" },
              ].map((service) => (
                <div
                  key={service.name}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-slate-300">
                    {service.name}
                  </span>

                  <span className="text-xs text-green-400">
                    ● {service.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-800 mt-6 pt-5">
              <p className="text-xs text-slate-500">
                Platform status
              </p>

              <p className="text-xl font-semibold text-green-400 mt-2">
                All Systems Go
              </p>
            </div>
          </div>
        </div>

        {/* Asset Management */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 mt-8">

          <div>
            <h3 className="text-lg font-semibold">
              Asset Management
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              Monitor and manage your registered devices.
            </p>
          </div>

          {/* Register / Edit Asset Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addAsset();
            }}
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <input
              type="text"
              placeholder="Device name"
              value={assetName}
              onChange={(e) => setAssetName(e.target.value)}
              required
              className="w-full bg-[#090d18] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
            />

            <input
              type="text"
              placeholder="IP address"
              value={assetIP}
              onChange={(e) => setAssetIP(e.target.value)}
              required
              className="w-full bg-[#090d18] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
            />

            <select
              value={assetOS}
              onChange={(e) => setAssetOS(e.target.value)}
              className="w-full bg-[#090d18] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
            >
              <option value="Windows">Windows</option>
              <option value="Windows Server">Windows Server</option>
              <option value="Ubuntu Linux">Ubuntu Linux</option>
              <option value="macOS">macOS</option>
              <option value="Network Device">Network Device</option>
              <option value="Other">Other</option>
            </select>

            <select
              value={assetStatus}
              onChange={(e) => setAssetStatus(e.target.value)}
              className="w-full bg-[#090d18] border border-slate-700 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
            >
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
            </select>

            <button
              type="submit"
              className="sm:col-span-2 bg-cyan-500 text-slate-950 rounded-lg px-4 py-3 text-sm font-semibold hover:bg-cyan-400 transition"
            >
              {editingAssetId ? "Save Changes" : "+ Register Asset"}
            </button>

            {editingAssetId && (
              <button
                type="button"
                onClick={cancelEditing}
                className="sm:col-span-2 border border-slate-700 text-slate-300 rounded-lg px-4 py-3 text-sm hover:bg-slate-800 transition"
              >
                Cancel Editing
              </button>
            )}
          </form>

          {/* Asset List */}
          <div className="mt-6 space-y-3">

            {assets.length > 0 ? (
              assets.map((asset) => (
                <div
                  key={asset.id}
                  className="border border-slate-800 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div>
                    <h4 className="font-medium text-sm">
                      {asset.name}
                    </h4>

                    <div className="flex flex-wrap gap-4 mt-2">
                      <span className="text-xs text-slate-500">
                        IP: {asset.ip}
                      </span>

                      <span className="text-xs text-slate-500">
                        OS: {asset.os}
                      </span>

                      <span
                        className={`text-xs ${
                          asset.status === "Online"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        ● {asset.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => startEditing(asset)}
                      className="text-xs text-cyan-400 border border-cyan-400/20 rounded-lg px-4 py-2 hover:bg-cyan-400/10 transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => removeAsset(asset.id)}
                      className="text-xs text-red-400 border border-red-400/20 rounded-lg px-4 py-2 hover:bg-red-400/10 transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 text-center py-8">
                No assets registered yet.
              </p>
            )}

          </div>
        </div>

        <footer className="text-center text-xs text-slate-600 mt-10">
          SentinelLite Security Platform · Development Preview
        </footer>

      </section>
    </main>
  );
}
