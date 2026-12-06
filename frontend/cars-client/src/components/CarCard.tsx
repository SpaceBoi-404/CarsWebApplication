import { Link } from 'react-router'
import { formatDateForDisplay, type Car } from '../models/Car'
import { useCarUiStore } from '../store/useCarUiStore'
import { useAuthStore } from '../store/useAuthStore'

interface CarCardProps {
    car: Car
    onDelete: (id: string) => void
}

export default function CarCard({ car, onDelete }: CarCardProps) {
    const user = useAuthStore((state) => state.user)
    const favoriteCarIdsByUser = useCarUiStore((state) => state.favoriteCarIdsByUser)
    const favoriteCarIds  = user ? favoriteCarIdsByUser[user.id] ?? [] : []
    const isFavorite = favoriteCarIds.includes(car.id)
    const toggleFavorite = useCarUiStore((state) => state.toggleFavorite)
    const isAdmin = user?.roles.includes('Admin')

    return (
        <article className='card h-100 p-3'>
            <h3 className="card-title h5">{car.brand} {car.model}</h3>
            <p className="card-text">Data produkcji: {formatDateForDisplay(car.productionDate)}</p>

            <div className='d-flex flex-wrap justify-content-center gap-2 mt-auto'>
                <Link to={`/cars/${car.id}`} className='btn btn-secondary flex-fill'>Szczegóły</Link>
                <Link to={`/cars/${car.id}/edit`} className='btn btn-secondary flex-fill'>Edytuj</Link>

                <button type='button' className='btn btn-secondary flex-fill' onClick={() => onDelete(car.id)} hidden={!isAdmin}>Usuń</button>
                <button type='button' 
                    className={isFavorite ? 'btn btn-primary flex-fill' : 'btn btn-secondary flex-fill'}
                    onClick={() => {if (user) toggleFavorite(user.id, car.id)}}
                >
                    {isFavorite ? 'Ulubiony' : 'Ulubione'}    
                </button>
            </div>
        </article>
    )
}