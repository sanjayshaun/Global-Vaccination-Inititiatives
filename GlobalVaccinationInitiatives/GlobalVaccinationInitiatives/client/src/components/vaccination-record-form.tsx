import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, CheckCircle2, ClipboardPlus } from "lucide-react";
import type { Campaign } from "@shared/schema";

const recordFormSchema = z.object({
  campaignId: z.string().min(1, "Please select a campaign"),
  date: z.string().min(1, "Date is required"),
  location: z.string().min(1, "Location is required"),
  dosesGiven: z.coerce.number().min(1, "At least 1 dose must be recorded"),
  healthcareWorkers: z.coerce.number().min(1, "At least 1 healthcare worker required"),
  notes: z.string().optional(),
});

type RecordFormValues = z.infer<typeof recordFormSchema>;

interface VaccinationRecordFormProps {
  campaigns: Campaign[];
  isLoadingCampaigns?: boolean;
  onSubmit: (values: RecordFormValues) => void;
  isSubmitting?: boolean;
  isSuccess?: boolean;
}

export function VaccinationRecordForm({
  campaigns,
  isLoadingCampaigns,
  onSubmit,
  isSubmitting,
  isSuccess,
}: VaccinationRecordFormProps) {
  const activeCampaigns = campaigns.filter((c) => c.status === "active");

  const form = useForm<RecordFormValues>({
    resolver: zodResolver(recordFormSchema),
    defaultValues: {
      campaignId: "",
      date: new Date().toISOString().split("T")[0],
      location: "",
      dosesGiven: 0,
      healthcareWorkers: 1,
      notes: "",
    },
  });

  const handleSubmit = (values: RecordFormValues) => {
    onSubmit(values);
  };

  const handleReset = () => {
    form.reset();
  };

  if (isSuccess) {
    return (
      <Card className="max-w-3xl mx-auto">
        <CardContent className="p-12 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Record Saved Successfully!</h2>
          <p className="text-muted-foreground mb-6">
            The vaccination record has been added to the campaign.
          </p>
          <Button onClick={handleReset} data-testid="button-add-another-record">
            <ClipboardPlus className="mr-2 h-4 w-4" />
            Add Another Record
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ClipboardPlus className="h-5 w-5" />
          Record Vaccination Data
        </CardTitle>
        <CardDescription>
          Enter the details of the vaccination event to update campaign progress.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="campaignId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Campaign *</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={isLoadingCampaigns}
                  >
                    <FormControl>
                      <SelectTrigger data-testid="select-record-campaign">
                        <SelectValue
                          placeholder={
                            isLoadingCampaigns ? "Loading campaigns..." : "Select a campaign"
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {activeCampaigns.length === 0 ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">
                          No active campaigns available
                        </div>
                      ) : (
                        activeCampaigns.map((campaign) => (
                          <SelectItem key={campaign.id} value={campaign.id}>
                            {campaign.name} ({campaign.country})
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Only active campaigns can receive new vaccination records
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date *</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} data-testid="input-record-date" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., City Health Center"
                        {...field}
                        data-testid="input-record-location"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dosesGiven"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Doses Administered *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="e.g., 150"
                        {...field}
                        data-testid="input-record-doses"
                      />
                    </FormControl>
                    <FormDescription>Number of vaccine doses given</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="healthcareWorkers"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Healthcare Workers *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="e.g., 5"
                        {...field}
                        data-testid="input-record-workers"
                      />
                    </FormControl>
                    <FormDescription>Staff involved in this session</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Any additional observations or comments about this vaccination session..."
                      className="resize-none min-h-[100px]"
                      {...field}
                      data-testid="textarea-record-notes"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                data-testid="button-reset-record"
              >
                Reset Form
              </Button>
              <Button type="submit" disabled={isSubmitting} data-testid="button-submit-record">
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Record
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
