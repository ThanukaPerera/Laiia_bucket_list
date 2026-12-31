import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type JoySelectProps<T extends string> = {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
};

export function JoySelect<T extends string>({ label, value, options, onChange }: JoySelectProps<T>) {
  return (
    <div className="my-[15px] flex flex-col gap-2 text-[11px]">
      <span aria-hidden>{label}</span>
      <Select
        value={value}
        onValueChange={(next) => {
          const option = options.find((item) => item === next);
          if (option) onChange(option);
        }}
      >
        <SelectTrigger
          aria-label={label}
          className="w-full rounded-xs bg-card px-3 text-xs data-[size=default]:h-[42px]"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {options.map((option) => (
            <SelectItem key={option} value={option} className="py-2 text-xs">
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
