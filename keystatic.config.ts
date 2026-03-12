import { config, fields, collection, singleton } from "@keystatic/core";

const REPO_OWNER = process.env.KEYSTATIC_GITHUB_REPO_OWNER;
const REPO_NAME = process.env.KEYSTATIC_GITHUB_REPO_NAME;

export default config({
  storage: {
    kind: "github",
    repo: `${REPO_OWNER}/${REPO_NAME}`,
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
  singletons: {
    partners: singleton({
      label: "Comercios Aliados",
      format: { data: "json" },
      path: "src/data/partners",
      schema: {
        items: fields.array(
          fields.object({
            id: fields.text({
              label: "ID",
              validation: {
                isRequired: true,
              },
            }),
            name: fields.text({
              label: "Nombre",
              validation: {
                isRequired: true,
              },
            }),
            description: fields.text({
              label: "Descripción",
              validation: {
                isRequired: true,
              },
            }),
            categories: fields.array(
              fields.select({
                label: "Categorías",
                options: [
                  { label: "Deporte", value: "deporte" },
                  { label: "Arte", value: "arte" },
                  { label: "Música", value: "música" },
                  { label: "Idioma", value: "idioma" },
                  { label: "Ciencia", value: "ciencia" },
                ],
                defaultValue: "deporte",
              }),
            ),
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
            contact: fields.object({
              whatsapp: fields.text({
                label: "WhatsApp",
              }),
              email: fields.text({
                label: "Email",
              }),
              website: fields.text({
                label: "Sitio web",
              }),
            }),
            logo: fields.url({
              label: "Logo",
              validation: {
                isRequired: true,
              },
            }),
          }),
          {
            label: "Aliados",
            itemLabel: (props) => props.fields.name.value,
          },
        ),
      },
    }),
  },
  ui: {
    brand: {
      name: "Riza",
    },
  },
});
