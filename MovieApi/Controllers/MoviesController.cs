using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MovieApi.Models;
using MovieApi.Data;

namespace MovieApi.Controllers;

[Route("api/[controller]")]
[ApiController]
public class MoviesController : ControllerBase
{
    private readonly AppDbContext _context;

    public MoviesController(AppDbContext context)
    {
        _context = context;
    }

    //OBTENER DATOS (READ). Este metodo es para obtener los datos por id
    [HttpGet("{id}")]
    public async Task<ActionResult<Movie>> GetMovie(int id)
    {
        var movie = await _context.Movies.FindAsync(id);

        if (movie == null)
        {
            return NotFound(new { message = "La película con ID " + id + " no existe." });
        }

        return movie;
    }

    //OBTENER DATOS (READ). Este metodo es para obtener los registros completos de la tabla
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Movie>>> GetMovies()
    {
        return await _context.Movies.ToListAsync();
    }

    //CREAR DATOS (CREATE).
    [HttpPost]
    public async Task<ActionResult<Movie>> PostMovie(Movie movie)
    {
        movie.Director = null; // Mantenemos el bypass para la FK
        try 
        {
            _context.Movies.Add(movie);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetMovies), new { id = movie.Id }, movie);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = "Error al guardar", error = ex.InnerException?.Message ?? ex.Message });
        }
    }

    // ACTIUALIZAR DATOS (UPDATE)
    [HttpPut("{id}")]
    public async Task<IActionResult> PutMovie(int id, Movie movie)
    {
        if (id != movie.Id) return BadRequest("El ID no coincide");

        movie.Director = null; // Bypass también aquí
        _context.Entry(movie).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!_context.Movies.Any(e => e.Id == id)) return NotFound();
            else throw;
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = "Error al actualizar", error = ex.InnerException?.Message ?? ex.Message });
        }

        return NoContent();
    }

    //BORRAR DATOS (DELETE).
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteMovie(int id)
    {
        var movie = await _context.Movies.FindAsync(id);
        if (movie == null) return NotFound();

        _context.Movies.Remove(movie);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}