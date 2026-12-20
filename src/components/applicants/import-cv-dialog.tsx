"use client";

import { useState, type ReactElement } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReusableDialog } from "@/components/shared/reusable-dialog";
import { useImportApplicant } from "@/hooks/mutations/applicants.mutations";

interface ImportCvDialogProps {
  jobId: string;
  jobTitle: string;
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ImportCvDialog({
  jobId,
  jobTitle,
  trigger,
  open,
  onOpenChange,
}: ImportCvDialogProps) {
  const [cvFile, setCvFile] = useState<File | null>(null);
  const importApplicant = useImportApplicant();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCvFile(e.target.files[0]);
    }
  };

  const handleImport = async () => {
    if (!cvFile) return;

    try {
      await importApplicant.mutateAsync({
        job: jobId,
        cv: cvFile,
      });
      setCvFile(null);
      onOpenChange?.(false);
    } catch (error) {
      console.error("Failed to import CV:", error);
    }
  };

  const handleDialogChange = (newOpen: boolean) => {
    if (!newOpen) {
      setCvFile(null);
    }
    onOpenChange?.(newOpen);
  };

  return (
    <ReusableDialog
      trigger={trigger}
      title="Import CV"
      description={`Upload a CV for the job: ${jobTitle}`}
      open={open}
      onOpenChange={handleDialogChange}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleDialogChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleImport}
            disabled={!cvFile || importApplicant.isPending}
          >
            {importApplicant.isPending ? "Importing..." : "Import CV"}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <label
            htmlFor="cv-upload"
            className="block text-sm font-medium text-text-primary"
          >
            CV File
          </label>
          <div className="mt-2">
            <input
              id="cv-upload"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
            <label
              htmlFor="cv-upload"
              className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border-default bg-surface-muted p-8 transition-colors hover:border-primary hover:bg-surface-muted/50 ${
                cvFile ? "border-primary bg-primary/5" : ""
              }`}
            >
              <Upload
                size={32}
                aria-hidden="true"
                className="mb-2 text-text-muted"
              />
              {cvFile ? (
                <p className="text-sm font-medium text-text-primary">
                  {cvFile.name}
                </p>
              ) : (
                <>
                  <p className="text-sm text-text-primary">
                    Click to upload or drag and drop
                  </p>
                  <p className="mt-1 text-xs text-text-muted">
                    PDF, DOC, DOCX (MAX. 10MB)
                  </p>
                </>
              )}
            </label>
          </div>
        </div>

        {importApplicant.isError && (
          <p className="text-sm text-destructive" role="alert">
            Failed to import CV. Please try again.
          </p>
        )}
      </div>
    </ReusableDialog>
  );
}
