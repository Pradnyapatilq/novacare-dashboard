import { Button } from "@/components/ui/button";
import { useAddCaseFromQR } from "@/hooks/useCaseActions";
import type { AddCaseRequest, BloodGroup, Condition } from "@/types/emergency";
import {
  AlertCircle,
  CheckCircle2,
  FileImage,
  Loader2,
  UploadCloud,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

interface QRPayload {
  name: string;
  bloodGroup: BloodGroup;
  condition: Condition;
  distanceKm: number;
  reason: string;
}

type UploadState = "idle" | "decoding" | "submitting" | "success" | "error";

type WindowWithJsQR = Window & {
  jsQR?: (
    data: Uint8ClampedArray,
    width: number,
    height: number,
  ) => { data: string } | null;
};

async function loadJsQR(): Promise<void> {
  if ((window as WindowWithJsQR).jsQR) return;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load jsQR"));
    document.head.appendChild(script);
  });
}

async function decodeQRFromImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("Canvas context unavailable"));
        return;
      }
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const jsQR = (window as WindowWithJsQR).jsQR;
      if (!jsQR) {
        reject(new Error("QR decoder not loaded"));
        return;
      }
      const result = jsQR(imageData.data, imageData.width, imageData.height);
      if (result) {
        resolve(result.data);
      } else {
        reject(new Error("No QR code found in image"));
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image"));
    };
    img.src = url;
  });
}

export function QRUploadSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<UploadState>("idle");
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const addCaseFromQR = useAddCaseFromQR();

  const processFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload a valid image file containing a QR code.");
        return;
      }
      setFileName(file.name);
      setState("decoding");

      try {
        await loadJsQR();
        const rawData = await decodeQRFromImage(file);

        let payload: QRPayload;
        try {
          payload = JSON.parse(rawData) as QRPayload;
        } catch {
          throw new Error("QR code does not contain valid JSON data");
        }

        if (!payload.name || !payload.bloodGroup || !payload.condition) {
          throw new Error("QR code is missing required patient fields");
        }

        setState("submitting");

        const req: AddCaseRequest = {
          patientName: payload.name,
          bloodGroup: payload.bloodGroup,
          condition: payload.condition,
          distanceKm: Number(payload.distanceKm) || 0,
          reason: payload.reason || "Via QR intake",
        };

        await addCaseFromQR.mutateAsync(req);
        setState("success");
        toast.success(`Emergency case added for ${payload.name}.`);
        setTimeout(() => {
          setState("idle");
          setFileName(null);
        }, 3000);
      } catch (err) {
        setState("error");
        const message = err instanceof Error ? err.message : "Unknown error";
        toast.error(`QR decode failed: ${message}`);
        setTimeout(() => {
          setState("idle");
          setFileName(null);
        }, 3000);
      }
    },
    [addCaseFromQR],
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const isProcessing = state === "decoding" || state === "submitting";

  const statusConfig: Record<
    UploadState,
    {
      icon: React.ReactNode;
      text: string;
      sub: string;
      border: string;
      bg: string;
    }
  > = {
    idle: {
      icon: <UploadCloud className="w-8 h-8 text-primary/60" />,
      text: "Drag & drop QR image here",
      sub: "or click to browse — supports PNG, JPG, WebP",
      border: "border-border hover:border-primary/40",
      bg: "bg-muted/30 hover:bg-primary/5",
    },
    decoding: {
      icon: <Loader2 className="w-8 h-8 text-primary animate-spin" />,
      text: "Decoding QR code…",
      sub: fileName ?? "Processing image",
      border: "border-primary/40",
      bg: "bg-primary/5",
    },
    submitting: {
      icon: <Loader2 className="w-8 h-8 text-primary animate-spin" />,
      text: "Adding patient to queue…",
      sub: "Communicating with backend",
      border: "border-primary/40",
      bg: "bg-primary/5",
    },
    success: {
      icon: <CheckCircle2 className="w-8 h-8 text-primary" />,
      text: "Case added successfully!",
      sub: "Patient has been added to the emergency queue",
      border: "border-primary/40",
      bg: "bg-primary/10",
    },
    error: {
      icon: <AlertCircle className="w-8 h-8 text-destructive" />,
      text: "Failed to process QR code",
      sub: "Please try again with a valid QR image",
      border: "border-destructive/40",
      bg: "bg-destructive/5",
    },
  };

  const config = statusConfig[state];

  return (
    <div data-ocid="qr-upload-section">
      <label
        htmlFor="qr-file-input"
        className={`relative w-full flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-8 transition-smooth cursor-pointer ${config.border} ${config.bg} ${dragOver ? "border-primary/60 bg-primary/10 scale-[1.01]" : ""} ${isProcessing ? "pointer-events-none opacity-80" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          id="qr-file-input"
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFileChange}
          disabled={isProcessing}
          data-ocid="qr-file-input"
        />

        <div className="flex flex-col items-center gap-2 text-center">
          {config.icon}
          <div>
            <p className="font-display font-600 text-foreground text-sm">
              {config.text}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              {config.sub}
            </p>
          </div>
        </div>

        {!isProcessing && state === "idle" && (
          <Button
            size="sm"
            variant="outline"
            type="button"
            className="mt-1 h-8 px-4 text-xs font-display font-600 border-primary/30 text-primary hover:bg-primary/10 hover:border-primary transition-smooth"
            onClick={(e) => e.stopPropagation()}
            data-ocid="qr-browse-btn"
          >
            <FileImage className="w-3.5 h-3.5 mr-1.5" />
            Browse Files
          </Button>
        )}
      </label>

      <p className="mt-2 text-xs text-muted-foreground font-body">
        QR must encode JSON with fields:{" "}
        <code className="font-mono bg-muted px-1 py-0.5 rounded text-xs">
          name
        </code>
        ,{" "}
        <code className="font-mono bg-muted px-1 py-0.5 rounded text-xs">
          bloodGroup
        </code>
        ,{" "}
        <code className="font-mono bg-muted px-1 py-0.5 rounded text-xs">
          condition
        </code>
        ,{" "}
        <code className="font-mono bg-muted px-1 py-0.5 rounded text-xs">
          distanceKm
        </code>
        ,{" "}
        <code className="font-mono bg-muted px-1 py-0.5 rounded text-xs">
          reason
        </code>
      </p>
    </div>
  );
}
