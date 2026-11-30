import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Info } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  DISTRIBUTION_METHODS,
  EXTERNAL_SUPABASE_TARGET,
  isExternalSupabaseConfigured,
  subscriptionSignupSchema,
  type DistributionMethod,
  type SubscriptionSignupValues,
} from "@/lib/chanukah-rules";

export function SignupForm() {
  const [validatedSubmission, setValidatedSubmission] = useState<SubscriptionSignupValues | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SubscriptionSignupValues>({
    resolver: zodResolver(subscriptionSignupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      distributionMethod: "home_delivery",
      address: "",
    },
  });

  const selectedMethod = watch("distributionMethod");
  const isHomeDelivery = selectedMethod === "home_delivery";

  function onSubmit(values: SubscriptionSignupValues) {
    const cleaned: SubscriptionSignupValues = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim().toLowerCase(),
      distributionMethod: values.distributionMethod,
      ...(values.distributionMethod === "home_delivery" && values.address
        ? { address: values.address.trim() }
        : {}),
    };

    setValidatedSubmission(cleaned);

    if (!isExternalSupabaseConfigured()) {
      toast.info("Form validated — connect your external Supabase project to save subscriptions.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="firstName">First name</Label>
          <Input
            id="firstName"
            autoComplete="given-name"
            placeholder="David"
            aria-invalid={Boolean(errors.firstName)}
            {...register("firstName")}
          />
          {errors.firstName && (
            <p className="text-xs text-destructive">{errors.firstName.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="lastName">Last name</Label>
          <Input
            id="lastName"
            autoComplete="family-name"
            placeholder="Cohen"
            aria-invalid={Boolean(errors.lastName)}
            {...register("lastName")}
          />
          {errors.lastName && (
            <p className="text-xs text-destructive">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="reader@example.com"
          aria-invalid={Boolean(errors.email)}
          {...register("email")}
        />
        <p className="text-xs text-muted-foreground">
          One subscription per email address. Used for subscriber sign-in and edition access.
        </p>
        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
      </div>

      <div className="space-y-2.5">
        <Label>Distribution method</Label>
        <RadioGroup
          value={selectedMethod}
          onValueChange={(value) => {
            setValue("distributionMethod", value as DistributionMethod, { shouldValidate: true });
            if (value !== "home_delivery") {
              setValue("address", "", { shouldValidate: false });
            }
          }}
          className="grid gap-2.5"
        >
          {DISTRIBUTION_METHODS.map((method) => (
            <label
              key={method.id}
              htmlFor={`dist-${method.id}`}
              className={`flex cursor-pointer items-start gap-3 rounded-md border p-3.5 transition-colors ${
                selectedMethod === method.id
                  ? "border-primary bg-secondary/70"
                  : "border-border bg-card hover:bg-secondary/40"
              }`}
            >
              <RadioGroupItem value={method.id} id={`dist-${method.id}`} className="mt-0.5" />
              <div className="space-y-0.5">
                <span className="block text-sm font-semibold text-foreground">{method.label}</span>
                <span className="block text-xs text-muted-foreground">{method.summary}</span>
              </div>
            </label>
          ))}
        </RadioGroup>
      </div>

      {isHomeDelivery && (
        <div className="space-y-1.5">
          <Label htmlFor="address">Home delivery street address</Label>
          <Input
            id="address"
            autoComplete="street-address"
            placeholder="124 Maple Avenue, Apt 3B"
            aria-invalid={Boolean(errors.address)}
            {...register("address")}
          />
          <p className="text-xs text-muted-foreground">
            Required only for Home Delivery. Pickup subscribers do not need to enter an address.
          </p>
          {errors.address && <p className="text-xs text-destructive">{errors.address.message}</p>}
        </div>
      )}

      <Button type="submit" size="lg" className="w-full">
        Subscribe Free to Chanukah Series 2026
      </Button>

      <p className="flex items-start gap-2 text-xs text-muted-foreground">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
        <span>
          Automatic enrollment with no payment and no approval wait. You can switch distribution
          methods anytime before Chanukah begins on Friday, Dec 4, 2026.
        </span>
      </p>

      {validatedSubmission && !isExternalSupabaseConfigured() && (
        <div
          role="status"
          className="rounded-md border border-candlelight/60 bg-candlelight-soft p-4 text-sm"
        >
          <p className="flex items-center gap-2 font-semibold text-foreground">
            <CheckCircle2 className="h-4 w-4 text-status-warning" aria-hidden="true" />
            Details validated — awaiting external Supabase connection
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            No subscription was created yet because external Supabase project{" "}
            <code className="font-mono text-foreground">{EXTERNAL_SUPABASE_TARGET.projectRef}</code>{" "}
            is not connected. Once connected via{" "}
            <strong>Settings → General → External Supabase → Connect</strong>, this form will check
            for duplicate emails and activate{" "}
            <span className="font-medium text-foreground">{validatedSubmission.email}</span>{" "}
            immediately.
          </p>
        </div>
      )}
    </form>
  );
}