using Microsoft.EntityFrameworkCore;
using KangooApi.Models;

namespace KangooApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) 
            : base(options) { }
        public DbSet<Reservation> Reservations => Set<Reservation>();
    }
}
