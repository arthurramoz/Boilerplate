export type RecursiveNormalize<T> = T extends readonly (infer Item)[]
  ? RecursiveNormalize<Item>[]
  : T extends { data: infer Data }
  ? RecursiveNormalize<Data>
  : T extends { attributes: infer Attributes extends object }
  ? RecursiveNormalize<Attributes> & Omit<T, 'attributes'>
  : T extends object
  ? { [K in keyof T]: RecursiveNormalize<T[K]> }
  : T;

const normalize = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(normalize);
  if (value === null || typeof value !== 'object') return value;

  const record = value as Record<string, unknown>;
  if ('data' in record) return normalize(record.data);
  const { attributes, ...fields } = record;
  const entries =
    attributes && typeof attributes === 'object' && !Array.isArray(attributes)
      ? { ...attributes, ...fields }
      : record;

  return Object.fromEntries(
    Object.entries(entries).map(([key, item]) => [key, normalize(item)]),
  );
};

export const normalizeStrapi = <T>(value: T): RecursiveNormalize<T> =>
  normalize(value) as RecursiveNormalize<T>;
