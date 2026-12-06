import { useForm } from "react-hook-form";
import type { CarFormValues } from "../models/CarFormValues";

import { BodyType, getBodyTypeLabel, FuelType, getFuelTypeLabel } from '../models/Car'
import type { Feature } from "../models/Feature";

interface CarFormProps {
    onSubmit: (values: CarFormValues) => Promise<void>
    initialData?: CarFormValues
    features: Feature[]
    featuresPending: boolean
    isSaving: boolean
}

const blankValues: CarFormValues = {
    brand: "",
    model: "",
    doorsNumber: 5,
    luggageCapacity: 400,
    engineCapacity: 1600,
    fuelType: FuelType.Petrol,
    productionDate: "",
    averageFuelConsumption: 6.5,
    bodyType: BodyType.Hatchback,
    featureIds: [],
};

export default function CarForm({ onSubmit, initialData, features, featuresPending, isSaving }: CarFormProps) {
    const { register, handleSubmit, formState: { errors } } = useForm<CarFormValues>({
        defaultValues: initialData ?? blankValues
    })

        return (
        <form onSubmit={handleSubmit(onSubmit)} className="card p-4 app-car-form">
            <div className="mb-3">
                <label htmlFor="brand" className="form-label">Marka</label>
                <input
                    id="brand"
                    type="text"
                    className="form-control"
                    {...register("brand", { 
                        required: "Podaj markę.", 
                        minLength: { value: 2, message: "Marka musi mieć co najmniej 2 znaki." }
                    })}
                />
                {errors.brand && <p className="text-danger small mb-0">{errors.brand.message}</p>}
            </div>

            <div className="mb-3">
                <label htmlFor="model" className="form-label">Model</label>
                <input
                    id="model"
                    type="text"
                    className="form-control"
                    {...register("model", { required: "Podaj model." })}
                />
                {errors.model && <p className="text-danger small mb-0">{errors.model.message}</p>}
            </div>

            <div className="mb-3">
                <label htmlFor="doorsNumber" className="form-label">Liczba drzwi</label>
                <input
                    id="doorsNumber"
                    type="number"
                    className="form-control"
                    {...register("doorsNumber", { 
                        valueAsNumber: true, 
                        min: { value: 2, message: "Minimum 2 drzwi." }, 
                        max: { value: 5, message: "Maksimum 5 drzwi." },
                        required: "Podaj liczbę drzwi" 
                    })}
                />
                {errors.doorsNumber && (
                    <p className="text-danger small mb-0">{errors.doorsNumber.message}</p>
                )}
            </div>

            <div className="mb-3">
                <label htmlFor="luggageCapacity" className="form-label">
                    Pojemność bagażnika [l]
                </label>
                <input
                    id="luggageCapacity"
                    type="number"
                    className="form-control"
                    {...register("luggageCapacity", { 
                        valueAsNumber: true, 
                        required: "Podaj pojemność bagażnika",
                        min: { value: 0, message: "Wartość nie może być ujemna" } 
                    })}
                />
                {errors.luggageCapacity && (
                    <p className="text-danger small mb-0">{errors.luggageCapacity.message}</p>
                )}
            </div>

            <div className="mb-3">
                <label htmlFor="engineCapacity" className="form-label">
                    Pojemność silnika [cm³]
                </label>
                <input
                    id="engineCapacity"
                    type="number"
                    className="form-control"
                    {...register("engineCapacity", { 
                        valueAsNumber: true, 
                        required: "Podaj pojemność silnika",
                        min: { value: 1, message: "Wartość musi być dodatnia" } 
                    })}
                />
                {errors.engineCapacity && (
                    <p className="text-danger small mb-0">{errors.engineCapacity.message}</p>
                )}
            </div>

            <div className="mb-3">
                <label htmlFor="fuelType" className="form-label">Rodzaj paliwa</label>
                <select
                    id="fuelType"
                    className="form-select"
                    {...register("fuelType", { valueAsNumber: true })}
                >
                    <option value={FuelType.Petrol}>{getFuelTypeLabel(FuelType.Petrol)}</option>
                    <option value={FuelType.Diesel}>{getFuelTypeLabel(FuelType.Diesel)}</option>
                    <option value={FuelType.Hybrid}>{getFuelTypeLabel(FuelType.Hybrid)}</option>
                    <option value={FuelType.Electric}>{getFuelTypeLabel(FuelType.Electric)}</option>
                    <option value={FuelType.LPG}>{getFuelTypeLabel(FuelType.LPG)}</option>
                </select>
            </div>

            <div className="mb-3">
                <label htmlFor="productionDate" className="form-label">Data produkcji</label>
                <input
                    id="productionDate"
                    type="date"
                    className="form-control"
                    {...register("productionDate", { 
                        required: "Podaj datę produkcji." 
                    })}
                />
                {errors.productionDate && (
                    <p className="text-danger small mb-0">{errors.productionDate.message}</p>
                )}
            </div>

            <div className="mb-3">
                <label htmlFor="averageFuelConsumption" className="form-label">
                    Średnie spalanie [l/100 km]
                </label>
                <input
                    id="averageFuelConsumption"
                    type="number"
                    step={0.1}
                    className="form-control"
                    {...register("averageFuelConsumption", {
                        valueAsNumber: true,
                        required: "Podaj średnie spalanie.",
                        min: { value: 0.1, message: "Wartość musi być dodatnia" },
                    })}
                />
                {errors.averageFuelConsumption && (
                    <p className="text-danger small mb-0">{errors.averageFuelConsumption.message}</p>
                )}
            </div>

            <div className="mb-3">
                <label htmlFor="bodyType" className="form-label">Typ nadwozia</label>
                <select
                    id="bodyType"
                    className="form-select"
                    {...register("bodyType", { valueAsNumber: true })}
                >
                    <option value={BodyType.Hatchback}>
                        {getBodyTypeLabel(BodyType.Hatchback)}
                    </option>
                    <option value={BodyType.Sedan}>
                        {getBodyTypeLabel(BodyType.Sedan)}
                    </option>
                    <option value={BodyType.Kombi}>
                        {getBodyTypeLabel(BodyType.Kombi)}
                    </option>
                    <option value={BodyType.SUV}>
                        {getBodyTypeLabel(BodyType.SUV)}
                    </option>
                    <option value={BodyType.Roadster}>
                        {getBodyTypeLabel(BodyType.Roadster)}
                    </option>
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label">Wyposażenie</label>
                {featuresPending ? (
                    <p>Ładowanie wyposażenia...</p>
                ) : (
                    <div className="row">
                        {features.map((feature) => (
                            <div key={feature.id} className="col-md-6">
                                <label
                                    className="form-check"
                                    htmlFor={`feature-${feature.id}`}
                                >
                                    <input
                                        id={`feature-${feature.id}`}
                                        className="form-check-input"
                                        type="checkbox"
                                        value={feature.id}
                                        {...register("featureIds")}
                                    />
                                    <span className="form-check-label">{feature.name}</span>
                                </label>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <button
                type="submit"
                id="submitBtn"
                className="btn btn-primary"
                disabled={isSaving}
            >
                {isSaving
                    ? "Zapisywanie..."
                    : initialData
                      ? "Zapisz zmiany"
                      : "Dodaj samochód"}
            </button>
        </form>
    );
}