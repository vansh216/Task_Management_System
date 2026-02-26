export default function Blobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="blob1 absolute -top-32 -left-24 w-[500px] h-[500px] rounded-full bg-brand opacity-15 blur-[120px]" />
      <div className="blob2 absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-purple opacity-15 blur-[120px]" />
      <div className="blob3 absolute top-[40%] left-[55%] w-[280px] h-[280px] rounded-full bg-danger opacity-15 blur-[100px]" />
    </div>
  );
}