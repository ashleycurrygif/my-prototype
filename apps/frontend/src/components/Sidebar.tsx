import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LogOut } from "lucide-react";

// Figma assets — valid for 7 days from design export
const logoRocket =
  "https://www.figma.com/api/mcp/asset/17bcddc6-17ff-49d1-803e-a6c610b4415d";
const logoWordmark =
  "https://www.figma.com/api/mcp/asset/df0ac20a-15e2-483d-8095-96fd506c6bb2";
const iconEfficiencyOverview =
  "https://www.figma.com/api/mcp/asset/683d83ab-b5d4-4129-a384-285b28fb511b";
const iconValueReport =
  "https://www.figma.com/api/mcp/asset/e441f9b4-f8c1-436e-af24-50a827d1c6da";
const iconDiscoveredVMs =
  "https://www.figma.com/api/mcp/asset/87e579e3-ab7a-47c0-ae91-4146d295b95c";
const iconOptimizations =
  "https://www.figma.com/api/mcp/asset/6862b058-80a9-49ba-9c69-d1542b794419";
const iconCloudAccounts =
  "https://www.figma.com/api/mcp/asset/b35f7112-cd7a-42fb-ba7f-02aaea7c3d22";
const iconIntegrations =
  "https://www.figma.com/api/mcp/asset/fe1e7182-3839-4ea5-b765-47bc83e8d126";
const iconMappingGroups =
  "https://www.figma.com/api/mcp/asset/1c82e4da-85ce-4f47-9b5b-e884e6f0cdc5";

const insightsItems = [
  {
    to: "/efficiency-overview",
    icon: iconEfficiencyOverview,
    label: "Efficiency overview",
  },
  { to: "/value-report", icon: iconValueReport, label: "Value report" },
  {
    to: "/discovered-vms",
    icon: iconDiscoveredVMs,
    label: "Discovered VMs",
  },
  {
    to: "/optimizations",
    icon: iconOptimizations,
    label: "Optimizations",
  },
];

const adminItems = [
  {
    to: "/cloud-accounts",
    icon: iconCloudAccounts,
    label: "Cloud accounts",
  },
  { to: "/integrations", icon: iconIntegrations, label: "Integrations" },
  {
    to: "/mapping-groups",
    icon: iconMappingGroups,
    label: "Mapping groups",
  },
];

function NavItem({
  to,
  icon,
  label,
}: {
  to: string;
  icon: string;
  label: string;
}) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={cn(
        "flex min-h-8 w-full items-center gap-0 rounded px-2 py-1 text-300 transition-colors",
        isActive
          ? "bg-neutral-background-1-selected font-semibold text-neutral-foreground-2-rest"
          : "text-neutral-foreground-2-rest hover:bg-neutral-background-1-hover",
      )}
    >
      <span className="flex size-6 shrink-0 items-center justify-center">
        <img src={icon} alt="" className="size-4" />
      </span>
      <span className="overflow-hidden px-0.5 text-ellipsis whitespace-nowrap">
        {label}
      </span>
    </Link>
  );
}

function NavSection({
  heading,
  items,
}: {
  heading: string;
  items: typeof insightsItems;
}) {
  return (
    <div className="flex flex-col">
      <span className="px-2 pb-1 text-100 font-semibold tracking-wider text-neutral-foreground-3-rest uppercase">
        {heading}
      </span>
      <Separator className="mb-1" />
      <div className="flex flex-col gap-0.5">
        {items.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </div>
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col bg-neutral-background-2-rest">
      {/* Logo */}
      <div className="flex items-center gap-1 px-3 pt-4 pb-4">
        <img src={logoRocket} alt="" className="h-7 w-auto shrink-0" />
        <img
          src={logoWordmark}
          alt="Puppet CloudOps"
          className="h-[18px] w-auto"
        />
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-4 px-3">
        <NavSection heading="Insights" items={insightsItems} />
        <NavSection heading="Administration" items={adminItems} />
      </nav>

      {/* User profile footer */}
      <div className="mt-auto">
        <Separator />
        <div className="px-3 py-4">
          <button className="flex w-full items-center gap-2 rounded-md border border-neutral-stroke-3-rest px-2 py-2 transition-colors hover:bg-neutral-background-1-hover">
            <div className="flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-background-1-rest">
              <span className="text-100 font-semibold leading-none text-brand-foreground-1-rest">
                P
              </span>
            </div>
            <span className="flex-1 text-left text-300 font-semibold text-neutral-foreground-1-rest">
              User Name
            </span>
            <Button
              variant="primary"
              color="default"
              size="md"
              iconOnly
              aria-label="Sign out"
            >
              <LogOut className="size-4" />
            </Button>
          </button>
        </div>
      </div>
    </aside>
  );
}
