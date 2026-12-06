import { useNavigate } from 'react-router'
import CarForm from '../components/CarForm'
import { createCar, getFeatures } from '../services/carService'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { CarFormValues } from '../models/CarFormValues'
import { queryKeys } from '../queries/queryKeys'


export default function CreateCarPage() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const { data: features = [], isPending: featuresPending } = useQuery({
        queryKey: queryKeys.features,
        queryFn: ({ signal }) => getFeatures(signal),
    });

    const createMutation = useMutation({
        mutationFn: createCar,
        onSuccess: (createCar) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.cars })
            navigate(`/cars/${createCar.id}`)
        }
    })

    async function onSubmit(values: CarFormValues) {
        createMutation.mutate(values)
    }
    
    return (
        <section className="d-flex flex-column align-items-center">
            <h1>Dodaj nowy samochód</h1>
            {createMutation.isError && (
                <p className="alert alert-danger w-100" role="alert">
                    {createMutation.error.message}
                </p>
            )}
            <CarForm 
                onSubmit={onSubmit}
                features={features}
                featuresPending={featuresPending}
                isSaving={createMutation.isPending} 
            />
        </section>
    )
}