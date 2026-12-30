
export default function DashboardPage() {
  return (
    <div className="flex min-h-full w-full items-center justify-center bg-[#FAFAFA] px-6">
      <div className="max-w-xl text-center">

        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-3xl">
            🐾
          </div>
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          PetHut Administration
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Welcome to PetHut
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
          Your workspace for managing and overseeing the PetHut
          marketplace. Select a section from the sidebar to get started.
        </p>

        <div className="mx-auto mt-8 h-1 w-12 rounded-full bg-primary" />

      </div>
    </div>
  );
}
