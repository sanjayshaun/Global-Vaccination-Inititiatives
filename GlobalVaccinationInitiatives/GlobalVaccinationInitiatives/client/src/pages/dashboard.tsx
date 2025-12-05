import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Syringe, 
  Users, 
  Activity, 
  TrendingUp,
  Plus,
  ArrowRight,
  MapPin,
  Calendar
} from "lucide-react";
import type { Campaign } from "@shared/schema";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  completed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  paused: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  planned: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
};

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { data: campaigns = [], isLoading } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  const stats = {
    totalDoses: campaigns.reduce((sum, c) => sum + c.dosesAdministered, 0),
    activeCampaigns: campaigns.filter((c) => c.status === "active").length,
    coverageRate: campaigns.length > 0
      ? Math.round(
          (campaigns.reduce((sum, c) => sum + c.dosesAdministered, 0) /
            campaigns.reduce((sum, c) => sum + c.targetPopulation, 0)) *
            100
        )
      : 0,
    totalCampaigns: campaigns.length,
  };

  const recentCampaigns = [...campaigns]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Overview of global vaccination initiatives
            </p>
          </div>
          <Button 
            onClick={() => setLocation("/campaigns")} 
            data-testid="button-new-campaign"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Campaign
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-4 w-24 mb-3" />
                  <Skeleton className="h-8 w-32 mb-2" />
                  <Skeleton className="h-4 w-20" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Doses"
              value={stats.totalDoses}
              icon={Syringe}
              trend={{ value: 12, label: "this month" }}
            />
            <StatCard
              title="Active Campaigns"
              value={stats.activeCampaigns}
              icon={Activity}
              trend={{ value: 2, label: "new this week" }}
            />
            <StatCard
              title="Coverage Rate"
              value={`${stats.coverageRate}%`}
              icon={TrendingUp}
              trend={{ value: 5, label: "increase" }}
            />
            <StatCard
              title="Total Campaigns"
              value={stats.totalCampaigns}
              icon={Users}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
              <CardTitle className="text-lg">Recent Campaigns</CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setLocation("/campaigns")}
                data-testid="link-view-all-campaigns"
              >
                View All
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <Skeleton className="h-12 w-12 rounded-lg" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-48" />
                        <Skeleton className="h-3 w-32" />
                      </div>
                      <Skeleton className="h-6 w-16" />
                    </div>
                  ))}
                </div>
              ) : recentCampaigns.length === 0 ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                    <Syringe className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-1">No campaigns yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Create your first vaccination campaign to get started
                  </p>
                  <Button 
                    onClick={() => setLocation("/campaigns")}
                    data-testid="button-create-first-campaign"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Create Campaign
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentCampaigns.map((campaign) => (
                    <div
                      key={campaign.id}
                      className="flex items-center gap-4 p-3 rounded-lg hover-elevate"
                      data-testid={`recent-campaign-${campaign.id}`}
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Syringe className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{campaign.name}</p>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {campaign.country}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(campaign.startDate)}
                          </span>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className={cn("capitalize flex-shrink-0", statusColors[campaign.status])}
                      >
                        {campaign.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => setLocation("/campaigns")}
                data-testid="quick-action-new-campaign"
              >
                <Plus className="mr-2 h-4 w-4" />
                Create New Campaign
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => setLocation("/data-entry")}
                data-testid="quick-action-record-data"
              >
                <Activity className="mr-2 h-4 w-4" />
                Record Vaccination Data
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => setLocation("/campaigns")}
                data-testid="quick-action-view-campaigns"
              >
                <Syringe className="mr-2 h-4 w-4" />
                View All Campaigns
              </Button>
            </CardContent>
          </Card>
        </div>

        {campaigns.length > 0 && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Campaigns by Region</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {["Africa", "Asia", "Europe", "North America", "South America", "Oceania", "Middle East"].map((region) => {
                  const regionCampaigns = campaigns.filter((c) => c.region === region);
                  const regionDoses = regionCampaigns.reduce((sum, c) => sum + c.dosesAdministered, 0);
                  return (
                    <div
                      key={region}
                      className="p-4 rounded-lg bg-muted/50 text-center"
                      data-testid={`region-stat-${region.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <p className="text-2xl font-semibold">{regionCampaigns.length}</p>
                      <p className="text-sm text-muted-foreground">{region}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {regionDoses.toLocaleString()} doses
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
