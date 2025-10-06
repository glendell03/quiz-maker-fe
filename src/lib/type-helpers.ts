export type WithRelations<
    TBase,
    TRelations extends Record<string, unknown>,
> = TBase & TRelations;
