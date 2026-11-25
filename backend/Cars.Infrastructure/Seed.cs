

using Cars.Domain;
using Microsoft.EntityFrameworkCore;

namespace Cars.Infrastructure
{
    public class Seed
    {
        public static async Task SeedData(DataContext context)
        {
            if (await context.Cars.AnyAsync()) return;

            var cars = new List<Car>
            {
                new Car
                {
                    Brand = "Mazda",
                    Model = "CX-60",
                    DoorsNumber = 5,
                    LuggageCapacity = 570,
                    EngineCapacity = 2488,
                    FuelType = FuelType.Hybrid,
                    ProductionDate = DateTime.UtcNow.AddYears(-6),
                    AverageFuelConsumption = 1.5,
                    BodyType = BodyType.SUV
                },
                new Car
                {
                    Brand = "Renault",
                    Model = "Clio",
                    DoorsNumber = 5,
                    LuggageCapacity = 391,
                    EngineCapacity = 999,
                    FuelType = FuelType.Petrol,
                    ProductionDate = DateTime.UtcNow.AddYears(-4),
                    AverageFuelConsumption = 5.8,
                    BodyType = BodyType.Hatchback
                },

                new Car
                {
                    Brand = "Toyota",
                    Model = "Corolla",
                    DoorsNumber = 4,
                    LuggageCapacity = 471,
                    EngineCapacity = 1798,
                    FuelType = FuelType.Hybrid,
                    ProductionDate = DateTime.UtcNow.AddYears(-2),
                    AverageFuelConsumption = 4.7,
                    BodyType = BodyType.Sedan
                },
                new Car
                {
                    Brand = "Volkswagen",
                    Model = "Golf",
                    DoorsNumber = 5,
                    LuggageCapacity = 380,
                    EngineCapacity = 1395,
                    FuelType = FuelType.Petrol,
                    ProductionDate = DateTime.UtcNow.AddYears(-3),
                    AverageFuelConsumption = 6.2,
                    BodyType = BodyType.Hatchback
                },
                new Car
                {
                    Brand = "BMW",
                    Model = "X5",
                    DoorsNumber = 5,
                    LuggageCapacity = 650,
                    EngineCapacity = 2993,
                    FuelType = FuelType.Diesel,
                    ProductionDate = DateTime.UtcNow.AddYears(-5),
                    AverageFuelConsumption = 7.8,
                    BodyType = BodyType.SUV
                },
                new Car
                {
                    Brand= "Renault",
                    Model= "Twingo",
                    DoorsNumber = 3,
                    LuggageCapacity = 391,
                    EngineCapacity = 999,
                    FuelType = FuelType.Petrol,
                    ProductionDate = DateTime.UtcNow.AddYears(-4),
                    AverageFuelConsumption = 5.8,
                    BodyType = BodyType.Hatchback
                }
            };

            await context.Cars.AddRangeAsync(cars);
            await context.SaveChangesAsync();
        }
    }
}
