"use client";

import React, { useCallback, useMemo, useState } from "react";
import { Copy, Download, ImagePlus, RefreshCw } from "lucide-react";

import ColorPicker from "@/components/common/ColorPicker";

const PRESET_HEX: { label: string; value: string }[] = [
  { label: "Deep navy", value: "#1a1a2e" },
  { label: "Ocean", value: "#16213e" },
  { label: "Purple dusk", value: "#2d1b4e" },
  { label: "Steel blue", value: "#1b2838" },
  { label: "Warm brown", value: "#2c1810" },
  { label: "Charcoal", value: "#0c0c0c" },
];

type ContentType = "advice" | "programatic" | "quotable" | "zenquotes" | "stoic" | "";

function buildImagePath(bg: string, type: ContentType, bust?: number): string {
  const params = new URLSearchParams();
  if (bg) params.set("bg", bg);
  if (type) params.set("type", type);
  if (bust != null) params.set("_", String(bust));
  const qs = params.toString();
  return `/api/image${qs ? `?${qs}` : ""}`;
}

export default function ImageConfigurator() {
  const [hexValue, setHexValue] = useState("#1a1a2e");
  const [contentType, setContentType] = useState<ContentType>("");
  const [copied, setCopied] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const bgParam = useMemo(() => hexValue, [hexValue]);

  const imagePath = useMemo(() => buildImagePath(bgParam, contentType), [bgParam, contentType]);

  const generatePreview = useCallback(() => {
    setPreviewUrl(buildImagePath(bgParam, contentType, Date.now()));
  }, [bgParam, contentType]);

  const copyUrl = useCallback(async () => {
    const fullUrl = typeof window !== "undefined" ? `${window.location.origin}${imagePath}` : imagePath;
    await navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [imagePath]);

  const downloadImage = useCallback(() => {
    const a = document.createElement("a");
    a.href = imagePath;
    a.download = "wallpaper.png";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.click();
  }, [imagePath]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black uppercase tracking-tight text-neo-black md:text-5xl">Wallpaper Configurator</h1>
        <p className="mt-3 text-sm font-bold uppercase tracking-wide text-neo-black/70">Customize and preview your wallpaper</p>
      </div>

      <div className="space-y-6 border-2 border-neo-black bg-white p-6 shadow-neo-md">
        <ColorPicker label="Background color" value={hexValue} onChange={setHexValue} presets={PRESET_HEX} />

        <div>
          <label className="mb-2 block text-sm font-black uppercase tracking-wide text-neo-black">Content type</label>
          <select
            value={contentType}
            onChange={(e) => setContentType(e.target.value as ContentType)}
            className="w-full border-2 border-neo-black bg-white p-2.5 text-sm font-bold outline-none focus:shadow-neo-sm"
          >
            <option value="">Random (default)</option>
            <option value="advice">Advice</option>
            <option value="programatic">Programming quote</option>
            <option value="quotable">Inspirational quote</option>
            <option value="zenquotes">Wisdom quote</option>
            <option value="stoic">Philosophy quote</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={generatePreview}
            className="flex items-center gap-2 border-2 border-neo-black bg-neo-yellow px-5 py-2.5 text-sm font-black uppercase shadow-neo-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-md"
          >
            <ImagePlus className="h-4 w-4" />
            Generate preview
          </button>
          <button
            type="button"
            onClick={copyUrl}
            className="flex items-center gap-2 border-2 border-neo-black bg-neo-lime px-5 py-2.5 text-sm font-black uppercase shadow-neo-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-md"
          >
            {copied ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy URL
              </>
            )}
          </button>
          <button
            type="button"
            onClick={downloadImage}
            className="flex items-center gap-2 border-2 border-neo-black bg-white px-5 py-2.5 text-sm font-black uppercase shadow-neo-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-md"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
        </div>
      </div>

      <div className="mt-8">
        <p className="mb-3 text-sm font-black uppercase tracking-wide text-neo-black">Preview</p>
        <div className="overflow-hidden border-2 border-neo-black bg-neo-cream shadow-neo-md">
          {previewUrl ? (
            <img src={previewUrl} alt="Wallpaper preview" className="w-full object-contain" style={{ maxHeight: "70vh" }} />
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 border-2 border-dashed border-neo-black/30">
              <ImagePlus className="h-14 w-14 text-neo-black/50" />
              <p className="text-sm font-bold uppercase text-neo-black/60 text-center w-full">Click &quot;Generate preview&quot; to see your wallpaper</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
