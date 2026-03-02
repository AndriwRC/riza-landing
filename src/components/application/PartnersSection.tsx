import { useMemo, useState } from "react";
import { LuMapPin } from "react-icons/lu";
import { Card, CardBody, CardImage } from "../base/Card";
import { Select } from "../base/Select";

const CATEGORY_LABELS: Record<string, string> = {
  deporte: "Deporte",
  arte: "Arte",
  música: "Música",
  idioma: "Idioma",
  ciencia: "Ciencia",
};

interface PartnerData {
  id: string;
  name: string;
  description: string;
  categories: string[];
  location: { city: string; address: string };
  contact?: {
    whatsapp?: string;
    email?: string;
    website?: string;
  };
  logo: string;
}

interface PartnerEntry {
  id: string;
  data: PartnerData;
}

interface PartnersSectionProps {
  partners: PartnerEntry[];
}

function PartnersSection({ partners }: PartnersSectionProps) {
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");

  const cities = useMemo(() => {
    const unique = [
      ...new Set(partners.map((p) => p.data.location.city)),
    ].sort();
    return [
      { value: "", label: "Todas las ciudades" },
      ...unique.map((c) => ({ value: c, label: c })),
    ];
  }, [partners]);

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

  const filteredPartners = useMemo(
    () =>
      partners.filter(
        (p) =>
          (city === "" || p.data.location.city === city) &&
          (category === "" || p.data.categories.includes(category)),
      ),
    [partners, city, category],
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
          </div>
        </div>
      </section>
      <section className="container mx-auto px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-800 md:text-2xl">
            Comercios encontrados{" "}
            <span className="ml-2 text-lg font-medium text-stone-600">
              ({filteredPartners.length})
            </span>
          </h2>
        </div>
        <div className="mx-auto grid max-w-2xs grid-cols-1 gap-8 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPartners.map((partner) => {
            const { data } = partner;
            return (
              <Card key={partner.id} interactive={false}>
                <CardImage>
                  <img
                    alt={data.name}
                    className="h-full w-full object-contain bg-stone-100 p-4 transition-transform duration-500"
                    src={data.logo}
                  />
                </CardImage>
                <CardBody>
                  <div className="mb-2 flex flex-wrap items-center gap-1">
                    {data.categories.map((cat) => (
                      <span
                        key={cat}
                        className="bg-success-50 text-success-600 rounded-2xl px-2 py-0.5 text-xs font-bold"
                      >
                        {CATEGORY_LABELS[cat] ?? cat}
                      </span>
                    ))}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-stone-800">
                    {data.name}
                  </h3>
                  <p className="mb-4 text-sm text-stone-600">{data.description}</p>
                  <div className="mb-4 space-y-1">
                    <div className="flex items-center gap-2 text-sm text-stone-500">
                      <LuMapPin className="text-lg shrink-0" />
                      <span>{data.location.city}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-stone-500">
                      <LuMapPin className="mt-0.5 text-lg shrink-0" />
                      <span>{data.location.address}</span>
                    </div>
                  </div>
                  {data.contact && (
                    <div className="mt-auto space-y-1 border-t border-stone-100 pt-4 text-xs text-stone-500">
                      {data.contact.website && (
                        <p>
                          <a
                            href={data.contact.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-success-600 hover:underline"
                          >
                            {data.contact.website}
                          </a>
                        </p>
                      )}
                      {data.contact.email && (
                        <p>{data.contact.email}</p>
                      )}
                      {data.contact.whatsapp && (
                        <p>WhatsApp: {data.contact.whatsapp}</p>
                      )}
                    </div>
                  )}
                </CardBody>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default PartnersSection;
