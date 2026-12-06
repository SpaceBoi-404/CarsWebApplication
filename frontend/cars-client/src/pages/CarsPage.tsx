import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import CarCard  from '../components/CarCard'
import { getCars, deleteCar } from '../services/carService'

import { useCarUiStore } from '../store/useCarUiStore'
import { useAuthStore } from '../store/useAuthStore'
import { queryKeys } from '../queries/queryKeys'

export default function CarsPage() {
    const queryClient = useQueryClient()
    
    const { data: cars = [], isPending, isError, error } = useQuery({
        queryKey: queryKeys.cars,
        queryFn: ({ signal }) => getCars(signal)
    })

    const user = useAuthStore((state) => state.user)

    const searchTerm = useCarUiStore((state) => state.searchTerm)
    const setSearchTerm = useCarUiStore((state) => state.setSearchTerm)
    const showFavoritesOnly = useCarUiStore((state) => state.showFavoritesOnly)
    const setShowFavoritesOnly = useCarUiStore((state) => state.setShowFavoritesOnly)
    const favoriteCarIdsByUser = useCarUiStore((state) => state.favoriteCarIdsByUser)
    const favoriteCarIds  = user ? favoriteCarIdsByUser[user.id] ?? [] : []
    const removeFavorite = useCarUiStore((state) => state.removeFavorite)

    const deleteMutation = useMutation({
        mutationFn: deleteCar,
        onSuccess: (_data, deleteCarId) => {
            if (user) removeFavorite(user.id, deleteCarId)
            queryClient.invalidateQueries({ queryKey: queryKeys.cars })
        }
    })

    const normalizedSearch = searchTerm.trim().toLowerCase()
    const visibleCars = cars.filter((car) => {
        const matchesSearch = car.brand.toLowerCase().includes(normalizedSearch)
            || car.model.toLowerCase().includes(normalizedSearch)
        
        const matchesFavorite = !showFavoritesOnly || favoriteCarIds.includes(car.id)

        return (matchesSearch && matchesFavorite)
    })

    async function handleDelete(id: string) {
        const confirmed = window.confirm(`Czy napewno chcesz usunąć wybrany samochód?`)
        if (!confirmed) return

        deleteMutation.mutate(id)
    }
    
    if (isPending) {
        return <p>Ładowanie danych...</p>
    }

    if (isError) {
        return (
            <section>
                <h1>Lista samochodów</h1>
                <p className='alert alert-danger' role="alert">{error.message}</p>
            </section>
        )
    }

    if (cars.length === 0) {
        return <p >Nie znaleziono samochodów.</p>
    }

    return (
        <section className='d-flex flex-column align-items-center gap-3'>
            <h1>Lista samochodów</h1>

            {deleteMutation.isError && (
                <p className='alert alert-danger w-100' role="alert">{deleteMutation.error.message}</p>
            )}

            <div className='d-flex align-items-center flex-wrap gap-3 w-100 mb-3'>
                <input type="search" placeholder='Szukaj po marce lub modelu...'
                    className="form-control w-auto flex-grow-1"
                    value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
                <label className='form-check d-flex align-items-center gap-2 mb-0'>
                    <input className="form-check-input mt-0" type="checkbox" checked={showFavoritesOnly}
                        onChange={(event) => setShowFavoritesOnly(event.target.checked)}
                    />
                    Tylko ulubione
                </label>
            </div>
            <div className='row row-cols-1 row-cols-md-2 row-cols-xxl-3 g-3 w-100'>
                {visibleCars.map((car) => (
                    <div className="col" key={car.id}>
                        <CarCard car={car} onDelete={handleDelete} />
                    </div>
                ))}
            </div>
        </section>
    )
}