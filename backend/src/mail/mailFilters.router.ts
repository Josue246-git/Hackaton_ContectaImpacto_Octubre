import { Hono } from "hono";
import { addMailFilter, getMailFilters, saveMailFilters } from "./mail.storage";
import { AddMailFilterRequestSchema } from "./mail.model";

const mailFiltersRouter = new Hono()

mailFiltersRouter.get('/', async (c) => {
    const filters = await getMailFilters();
    return c.json(filters);
})

mailFiltersRouter.post('/', async (c) => {
    const bodyRaw = await c.req.json();
    const result = AddMailFilterRequestSchema.safeParse(bodyRaw);

    if (!result.success) {
        return c.json({ error: 'Datos inválidos', details: result.error.errors }, 400);
    }

    await addMailFilter(result.data.email);
    return c.json({ message: 'Filtro de correo creado' });
})

mailFiltersRouter.delete('/:id', async (c) => {
    const id = c.req.param('id').replace(/"/g, '');
    const filters = await getMailFilters();
    const updatedFilters = filters.filter((filter) => filter !== id);
    await saveMailFilters(updatedFilters);
    return c.json({ message: `Filtro ${id} eliminado` })
})

export { mailFiltersRouter }