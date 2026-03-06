import { LuArrowRight, LuBaby, LuMapPin } from "react-icons/lu";
import { Card, CardBody, CardImage } from "../base/Card";
import { Button } from "../base/Button";

const CATEGORY_LABELS: Record<string, string> = {
  deporte: "Deporte",
  arte: "Arte",
  música: "Música",
  idioma: "Idioma",
  ciencia: "Ciencia",
};

export interface ActivityData {
  title: string;
  category: "deporte" | "arte" | "música" | "idioma" | "ciencia";
  type: string;
  school_name: string;
  location: { city: string; address: string };
  age_range: { min: number; max?: number };
  base_price: number;
  image: string;
}

export interface ActivityCardProps {
  activity: { id: string; slug?: string; data: ActivityData };
}

export function ActivityCard({ activity }: ActivityCardProps) {
  const { data } = activity;
  const categoryLabel = CATEGORY_LABELS[data.category] ?? data.category;
  const ageRangeText = data.age_range.max
    ? `${data.age_range.min} a ${data.age_range.max} años`
    : `+${data.age_range.min} años`;

  return (
    <Card>
      <CardImage>
        <img
          alt={data.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={data.image}
        />
        <div className="absolute top-4 left-4">
          <span className="bg-success-600 rounded-2xl px-3 py-1.5 text-[10px] font-bold tracking-wider text-stone-50 uppercase shadow-lg">
            Clase de prueba GRATIS
          </span>
        </div>
      </CardImage>
      <CardBody>
        <div className="mb-2 flex items-center gap-2">
          <span className="bg-success-50 text-success-600 rounded-2xl px-2 py-0.5 text-xs font-bold">
            {categoryLabel}
          </span>
        </div>
        <h3 className="group-hover:text-success-600 mb-2 text-lg font-bold text-stone-800 transition-colors">
          {data.title}
        </h3>
        <div className="mb-6 space-y-1">
          <div className="flex items-center gap-2 text-sm text-stone-500">
            <LuMapPin className="text-lg" />
            <span>{data.location.city}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-stone-500">
            <LuBaby className="text-lg" />
            <span>{ageRangeText}</span>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4">
          <div>
            <p className="text-[10px] font-bold text-stone-400 uppercase">
              Desde
            </p>
            <p className="text-xl font-bold text-stone-800">
              {Number(data.base_price).toLocaleString("es-CO", {
                style: "currency",
                currency: "COP",
                minimumFractionDigits: 0,
              })}
              <span className="text-sm font-medium text-stone-500">/mes</span>
            </p>
          </div>
          <Button
            variant="filled"
            href={`/activities/${activity.slug ?? activity.id}`}
            external={false}
            size="sm"
            className="bg-success-600/10 text-success-600 hover:bg-success-700 active:bg-success-700 rounded-xl transition-colors hover:cursor-pointer hover:text-stone-50 active:text-stone-50"
          >
            <LuArrowRight className="text-lg" />
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
