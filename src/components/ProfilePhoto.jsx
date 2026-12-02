const photos = import.meta.glob("../assets/profile.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const PHOTO = Object.values(photos)[0] ?? null;

export default function ProfilePhoto({ className = "" }) {
  if (!PHOTO) return null;
  return (
    <img
      src={PHOTO}
      alt="Utkarsh Khandelwal"
      width="320"
      height="320"
      className={`aspect-square rounded-full object-cover ring-4 ring-red-600/80 shadow-2xl ${className}`}
    />
  );
}
