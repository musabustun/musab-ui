import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function AvatarSizes() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm"><AvatarFallback>MU</AvatarFallback></Avatar>
      <Avatar size="md"><AvatarFallback>AY</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>EK</AvatarFallback></Avatar>
    </div>
  )
}
