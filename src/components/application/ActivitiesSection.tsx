import { useMemo, useState } from "react";
import { LuSearch } from "react-icons/lu";
import { Select } from "../base/Select";
import { ActivityCard, type ActivityData } from "../ui/ActivityCard";

const CATEGORY_LABELS: Record<string, string> = {
  deporte: "Deporte",
  arte: "Arte",
  música: "Música",
  idioma: "Idioma",
  ciencia: "Ciencia",
};

export interface SerializedActivity {
  id: string;
  slug?: string;
  data: ActivityData;
}

interface ActivitiesSectionProps {
  activities: SerializedActivity[];
}

function ActivitiesSection({ activities }: ActivitiesSectionProps) {
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");

  const cities = useMemo(() => {
    const unique = [
      ...new Set(activities.map((a) => a.data.location.city)),
    ].sort();
    return [
      { value: "", label: "Todas las ciudades" },
      ...unique.map((c) => ({ value: c, label: c })),
    ];
  }, [activities]);

  const categoryOptions = useMemo(
    () => [
      { value: "", label: "Todas las categorías" },
      ...Object.keys(CATEGORY_LABELS).map((key) => ({
        value: key,
        label: CATEGORY_LABELS[key],
      })),
    ],
    [],
  );

  const filteredActivities = useMemo(
    () =>
      activities.filter(
        (a) =>
          (city === "" || a.data.location.city === city) &&
          (category === "" || a.data.category === category),
      ),
    [activities, city, category],
  );

  return (
    <>
      <section className="bg-warning-50/80 relative z-40 border-b border-stone-600/10 backdrop-blur-md md:sticky md:top-[80px]">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col items-center justify-between gap-4 xl:flex-row">
            <div className="flex w-full flex-wrap items-center justify-between gap-4 lg:w-auto lg:gap-8">
              <div className="flex w-full items-center justify-between gap-2 md:w-fit">
                <label
                  htmlFor="city"
                  className="text-sm font-medium text-stone-600"
                >
                  Ciudad:
                </label>
                <Select
                  className="w-52 md:w-64"
                  id="city"
                  value={city}
                  options={cities}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div className="flex w-full items-center justify-between gap-2 md:w-fit">
                <label
                  htmlFor="category"
                  className="text-sm font-medium text-stone-600"
                >
                  Categoría:
                </label>
                <Select
                  className="w-52 md:w-64"
                  id="category"
                  value={category}
                  options={categoryOptions}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>
            </div>
            <div className="flex w-full items-center gap-4 xl:w-auto">
              <div className="relative grow">
                <LuSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-stone-600" />
                <input
                  className="focus:ring-success-600 w-full rounded-2xl border-none bg-stone-100 py-3 pr-4 pl-12 text-sm font-medium text-stone-600 outline-none focus:ring-2 xl:w-80"
                  placeholder="Busca por nombre o club"
                  type="text"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-800 md:text-2xl">
            Actividades encontradas{" "}
            <span className="ml-2 text-lg font-medium text-stone-600">
              ({filteredActivities.length})
            </span>
          </h2>
        </div>
        <div className="mx-auto grid max-w-2xs grid-cols-1 gap-8 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredActivities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </section>
    </>
  );
}

export default ActivitiesSection;
