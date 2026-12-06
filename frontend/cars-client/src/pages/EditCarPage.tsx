import { Link, useNavigate, useParams } from 'react-router'
import CarForm from '../components/CarForm'
import type { CarFormValues } from '../models/CarFormValues'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '../queries/queryKeys'
import { getCarById, getFeatures, upadteCar } from '../services/carService'
import { formatDateForInput } from '../models/Car'

export default function EditCarPage() {
    const { id } = useParams()
    const carId = id ?? ''
    const navigate = useNavigate()

    const queryClient = useQueryClient()

    const { data: car, isPending: isCarPending, isError: isCarError, error: carError } = useQuery({
        queryKey: queryKeys.car(carId),
        queryFn: ({ signal }) => getCarById(carId, signal),
        enabled: Boolean(id)
    })

    const { data: features = [], isPending: areFeaturesPending, error: featuresError } = useQuery({
        queryKey: queryKeys.features,
        queryFn: ({ signal }) => getFeatures(signal)
    })

    const updateMutation = useMutation({
        mutationFn: (values: CarFormValues) => upadteCar(carId, values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.cars })
            queryClient.invalidateQueries({ queryKey: queryKeys.car(carId) })
            navigate(`/cars/${carId}`)
        }
    })

    async function onSubmit(values: CarFormValues): Promise<void> {
        updateMutation.mutate(values)
    }

    if (featuresError) {
        return <p className="alert alert-danger text-center w-100" role="alert">{featuresError.message}</p>;
    }

    if (!id) {
        return (
            <section className="d-flex flex-column align-items-center">
                <h1>Błąd</h1>
                <p className='alert alert-danger' role="alert">Brak identyfikatora samochodu.</p>
                <Link to='/cars' className='btn btn-secondary'>Wróć do listy</Link>
            </section>
        )
    }

    if (isCarPending) {
        return <p className="text-center w-100">Ładowanie samochodu...</p>
    }

    if (isCarError) {
        return (
            <section className="d-flex flex-column align-items-center">
                <h1>Błąd</h1>
                <p className='alert alert-danger' role="alert">{carError.message}</p>
                <Link to='/cars' className='btn btn-secondary'>Wróć do listy</Link>
            </section>
        )
    }

    if (!car) {
        return (
            <section className="d-flex flex-column align-items-center">
                <h1>Błąd</h1>
                <p className='alert alert-danger' role="alert">Nie znaleziono samochodu</p>
                <Link to='/cars' className='btn btn-secondary'>Wróć do listy</Link>
            </section>
        )
    }
    
    const initialData: CarFormValues = {
        brand: car.brand,
        model: car.model,
        doorsNumber: car.doorsNumber,
        luggageCapacity: car.luggageCapacity,
        engineCapacity: car.engineCapacity,
        fuelType: car.fuelType,
        productionDate: formatDateForInput(car.productionDate),
        averageFuelConsumption: car.averageFuelConsumption,
        bodyType: car.bodyType,
        featureIds: car.features.map((feature) => feature.id)
    }

    return (
        <section className="d-flex flex-column align-items-center">
            <h1>Edytuj samochód</h1>
            {updateMutation.isError && (
                <p className="alert alert-danger" role="alert">{updateMutation.error.message}</p>
            )}
            <CarForm 
                key={carId}
                onSubmit={onSubmit} 
                initialData={initialData} 
                features={features}
                featuresPending={areFeaturesPending}
                isSaving={updateMutation.isPending}
            />
            <Link to='/cars' className='btn btn-secondary mt-3'>Wróć do listy samochodów</Link>
        </section>
    )
}