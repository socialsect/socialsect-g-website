export default function Loading() {
  return (
    <div className="min-h-[50vh] animate-pulse">
      <div className="container-editorial section-padding">
        <div className="max-w-3xl space-y-6">
          <div className="h-4 w-32 rounded bg-gray" />
          <div className="h-12 w-full max-w-xl rounded bg-gray" />
          <div className="h-4 w-full max-w-lg rounded bg-gray" />
          <div className="h-4 w-full max-w-md rounded bg-gray" />
        </div>
      </div>
    </div>
  );
}
