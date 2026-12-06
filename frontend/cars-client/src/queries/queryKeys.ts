export const queryKeys = {
    cars: ['cars'] as const,
    car: (id: string) => ['cars', id] as const,
    features: ['features'] as const
}