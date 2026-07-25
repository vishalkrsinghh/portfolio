// className={cn("rounded-xl", active && "bg-blue-500")}
// className={`rounded-xl ${active ? "bg-blue-500" : ""}`}
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
