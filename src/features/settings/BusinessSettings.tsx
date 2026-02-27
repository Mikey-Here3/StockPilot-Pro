"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Check } from "lucide-react";
import { useSettingsStore } from "@/store/useSettingsStore";

export function BusinessSettings() {
  const { business, updateBusiness } = useSettingsStore();
  const [local, setLocal] = useState(business);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateBusiness(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputClass =
    "bg-white/[0.03] border-white/[0.08] text-white placeholder:text-surface-600 focus:border-brand-500/50";

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label className="text-surface-300">Business Name</Label>
          <Input
            value={local.businessName}
            onChange={(e) =>
              setLocal((s) => ({ ...s, businessName: e.target.value }))
            }
            className={inputClass}
          />
        </div>
        <div className="space-y-2">
          <Label className="text-surface-300">Email</Label>
          <Input
            type="email"
            value={local.email}
            onChange={(e) =>
              setLocal((s) => ({ ...s, email: e.target.value }))
            }
            className={inputClass}
          />
        </div>
        <div className="space-y-2">
          <Label className="text-surface-300">Phone</Label>
          <Input
            value={local.phone}
            onChange={(e) =>
              setLocal((s) => ({ ...s, phone: e.target.value }))
            }
            className={inputClass}
          />
        </div>
        <div className="space-y-2">
          <Label className="text-surface-300">Tax Rate (%)</Label>
          <Input
            type="number"
            step="0.1"
            min="0"
            max="100"
            value={local.taxRate}
            onChange={(e) =>
              setLocal((s) => ({
                ...s,
                taxRate: parseFloat(e.target.value) || 0,
              }))
            }
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-surface-300">Address</Label>
        <Input
          value={local.address}
          onChange={(e) =>
            setLocal((s) => ({ ...s, address: e.target.value }))
          }
          className={inputClass}
        />
      </div>

      <Button
        onClick={handleSave}
        className="bg-brand-600 hover:bg-brand-700 text-white"
      >
        {saved ? (
          <>
            <Check className="mr-2 h-4 w-4" /> Saved
          </>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" /> Save Changes
          </>
        )}
      </Button>
    </div>
  );
}