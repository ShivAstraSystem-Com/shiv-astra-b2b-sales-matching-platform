import { ALL_FONTS } from "@/lib/fonts";

interface FontSelectorProps {
    value?: string;
    onChange: (value: string) => void;
    label?: string;
    className?: string;
}

export function FontSelector({ value, onChange, label = "Font", className = "" }: FontSelectorProps) {
    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            <label className="text-xs font-semibold text-gray-500 uppercase">{label}</label>
            <select
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                className="w-full text-sm border rounded p-1.5 focus:ring-1 focus:ring-blue-500 bg-white"
            >
                <option value="">Default (Global Theme)</option>
                {ALL_FONTS.map((font) => (
                    <option key={font} value={font}>
                        {font}
                    </option>
                ))}
            </select>
        </div>
    );
}
