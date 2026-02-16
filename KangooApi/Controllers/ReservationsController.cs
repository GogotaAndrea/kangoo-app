using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using KangooApi.Data;
using KangooApi.Models;

namespace KangooApi.Controllers;
[ApiController]
[Route("api/[controller]")]
public class ReservationsController : ControllerBase
{
    private readonly AppDbContext _db;
    public ReservationsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> Get() => 
        Ok(await _db.Reservations.ToListAsync());

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Reservation r)
    {
        _db.Reservations.Add(r);
        await _db.SaveChangesAsync();
        return Ok(r);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] Reservation r)
    {
        var existing = await _db.Reservations.FindAsync(id);
        if (existing == null) return NotFound();

        existing.Name = r.Name;
        existing.Email = r.Email;
        existing.Date = r.Date;
        existing.Time = r.Time;
        existing.ShoePairNumber = r.ShoePairNumber;
        existing.Status = r.Status;

        await _db.SaveChangesAsync();
        return Ok(existing);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var r = await _db.Reservations.FindAsync(id);
        if (r == null) return NotFound();

        _db.Reservations.Remove(r);
        await _db.SaveChangesAsync();
        return Ok();
    }
}
