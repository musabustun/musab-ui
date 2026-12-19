import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"

const PEOPLE = ["MÜ", "AY", "EK", "CD", "ZT", "BK"]

export default function AvatarGroupDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <AvatarGroup max={4}>
        {PEOPLE.map((p) => (
          <Avatar key={p}><AvatarFallback>{p}</AvatarFallback></Avatar>
        ))}
      </AvatarGroup>
      <AvatarGroup size="sm" max={3}>
        {PEOPLE.map((p) => (
          <Avatar key={p} size="sm"><AvatarFallback>{p}</AvatarFallback></Avatar>
        ))}
      </AvatarGroup>
    </div>
  )
}
