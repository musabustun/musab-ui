import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const SRC =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#338ef7"/><stop offset="1" stop-color="#7828c8"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="32" cy="25" r="11" fill="#fff" fill-opacity=".9"/><path d="M10 64c2-14 12-22 22-22s20 8 22 22z" fill="#fff" fill-opacity=".9"/></svg>',
  )

export default function AvatarImageDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg">
        <AvatarImage src={SRC} alt="Musab Üstün" />
        <AvatarFallback>MÜ</AvatarFallback>
      </Avatar>
      {/* Broken source: the fallback is shown instead. */}
      <Avatar size="lg">
        <AvatarImage src="/does-not-exist.png" alt="Ayşe Yılmaz" />
        <AvatarFallback>AY</AvatarFallback>
      </Avatar>
      <Avatar size="lg" ring>
        <AvatarFallback>EK</AvatarFallback>
      </Avatar>
    </div>
  )
}
