using Cars.Domain;
using Cars.Application.Cars.DTOs;
using Cars.Infrastructure;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Cars.Application.Cars.Mappers;

namespace Cars.Application.Cars
{
    public class Details
    {
        public class Query : IRequest<CarDto?>
        {
            public Guid Id { get; set; }
        }

        public class Handler : IRequestHandler<Query, CarDto?>
        {
            private readonly DataContext _context;
            public Handler(DataContext context)
            {
                _context = context;
            }
            public async Task<CarDto?> Handle(Query request, CancellationToken cancellationToken)
            {
                Car? car = await _context.Cars
                    .AsNoTracking()
                    .Include(x => x.Features)
                    .Include(x => x.Photos)
                    .FirstOrDefaultAsync(x => x.Id == request.Id, cancellationToken);
                
                if (car is null) return null;

                return CarMapper.ToDto(car);
            }
        }
    }
}
