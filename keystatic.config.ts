import { config, fields, collection } from "@keystatic/core";

export default config({
  storage: {
    kind: "local",
  },
  collections: {
    activities: collection({
      label: "Actividades",
      format: { contentField: "body" },
      slugField: "slug",
      path: "src/data/activities/*",
      template: "src/data/templates/activity",
      schema: {
        slug: fields.text({
          label: "Slug",
          validation: {
            isRequired: true,
          },
        }),
        title: fields.text({
          label: "Título",
          validation: {
            isRequired: true,
          },
        }),
        category: fields.select({
          label: "Categoría",
          options: [
            { label: "Deporte", value: "deporte" },
            { label: "Arte", value: "arte" },
            { label: "Música", value: "música" },
            { label: "Idioma", value: "idioma" },
            { label: "Ciencia", value: "ciencia" },
          ],
          defaultValue: "deporte",
        }),
        type: fields.text({
          label: "Tipo",
          validation: {
            isRequired: true,
          },
        }),
        school_name: fields.text({
          label: "Nombre de la escuela",
          validation: {
            isRequired: true,
          },
        }),
        location: fields.object(
          {
            city: fields.text({
              label: "Ciudad",
              validation: {
                isRequired: true,
              },
            }),
            address: fields.text({
              label: "Dirección",
              validation: {
                isRequired: true,
              },
            }),
          },
          {
            label: "Ubicación",
          },
        ),
        age_range: fields.object(
          {
            min: fields.number({
              label: "Mínimo",
              validation: {
                isRequired: true,
              },
            }),
            max: fields.number({
              label: "Máximo",
            }),
          },
          {
            label: "Rango de edad",
          },
        ),
        base_price: fields.number({
          label: "Precio base (COP)",
          validation: {
            isRequired: true,
          },
        }),
        image: fields.url({
          label: "URL de la imagen",
          validation: {
            isRequired: true,
          },
        }),
        body: fields.markdoc({
          label: "Descripción",
        }),
      },
    }),
  },
});
