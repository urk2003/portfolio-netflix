const photos = import.meta.glob("../assets/profile.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const PHOTO = Object.values(photos)[0] ?? null;

export default function ProfilePhoto({ className = "", style }) {
  if (!PHOTO) return null;
  return (
    <img
      src={PHOTO}
      alt="Utkarsh Khandelwal"
      width="320"
      height="320"
      style={style}
      className={`aspect-square rounded-full object-cover ring-2 ring-white/15 ring-offset-4 ring-offset-[#141414] shadow-[0_0_0_1px_rgba(229,9,20,0.6),0_30px_80px_-10px_rgba(229,9,20,0.35)] ${className}`}
    />
  );
}
