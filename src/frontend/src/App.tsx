import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ChevronRight, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Car } from "./backend.d";
import { CarCard } from "./components/CarCard";
import { CarDetailModal } from "./components/CarDetailModal";
import { useGetCars, useGetCarsByEra } from "./hooks/useQueries";

const queryClient = new QueryClient();

const ERA_TABS = [
  { label: "All", value: "All" },
  { label: "1950s", value: "1950s" },
  { label: "1960s", value: "1960s" },
  { label: "1970s", value: "1970s" },
  { label: "1980s", value: "1980s" },
  { label: "1990s", value: "1990s" },
  { label: "2000s", value: "2000s" },
  { label: "2010s", value: "2010s" },
  { label: "2020s", value: "2020s" },
];

function F1App() {
  const [selectedEra, setSelectedEra] = useState("All");
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { data: allCars } = useGetCars();
  const { data: filteredCars, isLoading } = useGetCarsByEra(selectedEra);

  const cars = filteredCars ?? [];
  const totalCount = allCars?.length ?? 0;

  function handleViewHistory(car: Car) {
    setSelectedCar(car);
    setModalOpen(true);
  }

  function handleCloseModal() {
    setModalOpen(false);
    setTimeout(() => setSelectedCar(null), 300);
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-f1-red w-8 h-8 flex items-center justify-center rounded-sm font-display font-black text-white text-xs">
              F1
            </div>
            <div>
              <span className="font-display font-black text-lg text-foreground tracking-tight">
                F1 CARS
              </span>
              <span className="font-display font-light text-lg text-muted-foreground tracking-widest ml-2">
                SHOWCASE
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="text-f1-red font-bold">{totalCount}</span>
            <span>legendary machines</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-[420px] overflow-hidden">
        <img
          src="/assets/generated/f1-hero-banner.dim_1920x600.jpg"
          alt="F1 Racing"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        {/* Speed lines decoration */}
        <div className="absolute inset-0 speed-lines opacity-30" />

        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-f1-red font-semibold tracking-[0.3em] text-xs uppercase mb-3">
              The Ultimate Racing Archive
            </p>
            <h1 className="font-display font-black text-4xl md:text-6xl text-foreground leading-none mb-4">
              Where Legends
              <br />
              <span className="text-f1-red">Were Born</span>
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-md leading-relaxed">
              Explore the most iconic Formula 1 cars that defined eras,
              shattered records, and cemented their drivers' legacies in
              motorsport history.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-2 mt-6 text-muted-foreground text-sm"
          >
            <span>1950</span>
            <div className="flex-1 max-w-[200px] h-px bg-gradient-to-r from-border to-f1-red" />
            <span className="text-f1-red font-semibold">2024</span>
            <ChevronRight className="w-4 h-4 text-f1-red" />
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        {/* Era filter */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-f1-red rounded-full" />
            <h2 className="font-display font-bold text-lg text-foreground">
              Filter by Era
            </h2>
          </div>
          <Tabs
            value={selectedEra}
            onValueChange={setSelectedEra}
            data-ocid="era.tab"
          >
            <TabsList className="flex flex-wrap gap-1 h-auto bg-muted p-1 rounded-lg">
              {ERA_TABS.map((era) => (
                <TabsTrigger
                  key={era.value}
                  value={era.value}
                  className="text-xs font-semibold tracking-wide data-[state=active]:bg-f1-red data-[state=active]:text-white px-3 py-1.5 rounded-md"
                  data-ocid={`era.${era.value.toLowerCase()}.tab`}
                >
                  {era.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Car count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground text-sm">
            Showing{" "}
            <span className="text-foreground font-semibold">{cars.length}</span>{" "}
            {selectedEra === "All" ? "cars" : `cars from the ${selectedEra}`}
          </p>
        </div>

        {/* Loading state */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 gap-3"
              data-ocid="cars.loading_state"
            >
              <Loader2 className="w-8 h-8 text-f1-red animate-spin" />
              <p className="text-muted-foreground text-sm">Loading cars...</p>
            </motion.div>
          ) : cars.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 gap-3 text-center"
              data-ocid="cars.empty_state"
            >
              <div className="text-5xl mb-2">🏁</div>
              <p className="font-display font-bold text-lg text-foreground">
                No cars in this era
              </p>
              <p className="text-muted-foreground text-sm">
                Try selecting a different era or All.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={selectedEra}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {cars.map((car, idx) => (
                <CarCard
                  key={car.id.toString()}
                  car={car}
                  index={idx}
                  onViewHistory={handleViewHistory}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border">
        <div className="container mx-auto px-4 py-8">
          <div className="checkered-accent h-1 w-full rounded-full mb-6 opacity-40" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-f1-red w-6 h-6 flex items-center justify-center rounded-sm font-display font-black text-white text-[10px]">
                F1
              </div>
              <span className="font-display font-bold text-sm text-foreground">
                F1 Cars Showcase
              </span>
            </div>
            <p className="text-muted-foreground text-xs text-center">
              © {new Date().getFullYear()}. Built with ❤ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-f1-red hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Car detail modal */}
      <CarDetailModal
        car={selectedCar}
        open={modalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <F1App />
    </QueryClientProvider>
  );
}
