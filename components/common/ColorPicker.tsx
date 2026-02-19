"use client";

import React from "react";
import { twMerge } from "tailwind-merge";

export type ColorPreset = { label: string; value: string };

const HEX_REGEX = /^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/;

export function isValidHex(v: string): boolean {
  return HEX_REGEX.test(v.trim());
}

function normalizeHex(v: string): string {
  const match = v.trim().match(HEX_REGEX);
  if (!match) return v;
  const hex = match[1];
  const full = hex.length === 3 ? hex.replace(/(.)/g, "$1$1") : hex;
  return `#${full}`;
}

type ColorPickerProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  presets?: ColorPreset[];
  className?: string;
  inputClassName?: string;
};

export default function ColorPicker({ value, onChange, label, presets, className, inputClassName }: ColorPickerProps) {
  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleBlur = () => {
    if (value && isValidHex(value)) {
      onChange(normalizeHex(value));
    }
  };

  return (
    <div className={twMerge("flex flex-col", className)}>
      {label && <label className="mb-2 block text-sm font-black uppercase tracking-wide text-neo-black">{label}</label>}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={value}
            onChange={handleHexChange}
            onBlur={handleBlur}
            placeholder="#1a1a2e"
            className={twMerge(
              "w-full border-2 border-neo-black bg-white p-2.5 font-mono text-sm outline-none transition-shadow focus:shadow-neo-sm",
              isValidHex(value) || value === "" ? "" : "border-red-500",
              inputClassName
            )}
          />
          <input
            type="color"
            value={isValidHex(value) ? normalizeHex(value) : "#1a1a2e"}
            onChange={handleColorChange}
            className="h-10 w-14 cursor-pointer border-2 border-neo-black p-0.5"
          />
        </div>
        {presets && presets.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => onChange(preset.value)}
                className={twMerge(
                  "border-2 border-neo-black px-3 py-2 text-xs font-bold uppercase transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-sm",
                  value === preset.value ? "border-4 shadow-neo-sm" : ""
                )}
                style={{ backgroundColor: preset.value, color: "#e8d5b7" }}
                title={preset.value}
              >
                {preset.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
