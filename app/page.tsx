const fechaBuild = new Date().toLocaleString("es-ES", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Europe/Madrid",
});

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 p-8">
      <h1 className="text-4xl font-bold">Hola, soy Fernanda</h1>
      <p className="text-lg">Esta página se construyó el {fechaBuild}.</p>
    </main>
  );
}