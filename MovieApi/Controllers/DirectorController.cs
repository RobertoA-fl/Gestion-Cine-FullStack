using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MovieApi.Data;
using MovieApi.Models;
namespace MovieApi.Controllers;

[Route("api/[controller]")]
[ApiController]

public class DirectorController : ControllerBase
{
    private readonly AppDbContext _context;

    public DirectorController(AppDbContext context)
    {
        _context = context;
    }

    //OBTENER DATOS (READ). Este metodo es para ver la lista completa de los registros
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Director>>> GetDirectors()
    {
        return await _context.Directors.ToListAsync();
    }

    //OBTENER DATOS (READ). Este metodo es para ver los registros por id.
    [HttpGet("{id}")]
    public async Task<ActionResult<Director>> GetDirector(int id)
    {
        var director = await _context.Directors.FindAsync(id);
        if (director == null) return NotFound();
        return director;
    }

    // CREAR DATOS (CREATE).
    [HttpPost]
    public async Task<ActionResult> PostDirector(Director director)
    {
        _context.Directors.Add(director);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetDirectors), new { id= director.Id }, director);
    }

    //ACTUALIZAR (UPDATE).
    [HttpPut("{id}")]
    public async Task<ActionResult> PutDirector(int id, Director director)
    {
        if(id != director.Id) return BadRequest();
        _context.Entry(director).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    //ELIMINAR (DELETE).
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteDirector(int id)
    {
        var director = await _context.Directors.FindAsync(id);
        if(director == null) return NotFound();
        _context.Directors.Remove(director);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}