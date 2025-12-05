import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Layout } from "@/components/layout";
import { VaccinationRecordForm } from "@/components/vaccination-record-form";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Campaign, InsertVaccinationRecord } from "@shared/schema";

export default function DataEntry() {
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const { data: campaigns = [], isLoading: isLoadingCampaigns } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertVaccinationRecord) => {
      const response = await apiRequest("POST", "/api/vaccination-records", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      setIsSuccess(true);
      toast({
        title: "Record saved",
        description: "The vaccination record has been saved successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to save vaccination record",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (values: InsertVaccinationRecord) => {
    setIsSuccess(false);
    createMutation.mutate(values);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Data Entry</h1>
          <p className="text-muted-foreground">
            Record vaccination events and update campaign progress
          </p>
        </div>

        <VaccinationRecordForm
          campaigns={campaigns}
          isLoadingCampaigns={isLoadingCampaigns}
          onSubmit={handleSubmit}
          isSubmitting={createMutation.isPending}
          isSuccess={isSuccess}
        />
      </div>
    </Layout>
  );
}
