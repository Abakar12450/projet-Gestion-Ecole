using Ecole.DTOs;
using Ecole.Models;
using Ecole.SqlData;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Ecole.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FormationsController : ControllerBase
    {
        private readonly DataContext _context;

        public FormationsController(DataContext context)
        {
            _context = context;
        }

        // GET: api/Formations
        [HttpGet]
        public async Task<ActionResult<IEnumerable<FormationDTO>>> GetFormations()
        {
            var formations = await _context.Formations
                .Select(f => new FormationDTO
                {
                    Id = f.Id,
                    Nom = f.Nom,
                    Description = f.Description,
                    TypeFormation = f.TypeFormation
                })
                .ToListAsync();

            return Ok(formations);
        }

        // GET: api/Formations/5
        [HttpGet("{id}")]
        public async Task<ActionResult<FormationDTO>> GetFormation(int id)
        {
            var formation = await _context.Formations
                .Where(f => f.Id == id)
                .Select(f => new FormationDTO
                {
                    Id = f.Id,
                    Nom = f.Nom,
                    Description = f.Description,
                    TypeFormation = f.TypeFormation
                })
                .FirstOrDefaultAsync();

            if (formation == null)
            {
                return NotFound();
            }

            return Ok(formation);
        }

        // POST: api/Formations
        [HttpPost]
        public async Task<ActionResult<FormationDTO>> CreateFormation(FormationDTO formationDTO)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var formation = new Formation
            {
                Nom = formationDTO.Nom,
                Description = formationDTO.Description,
                TypeFormation = formationDTO.TypeFormation
            };

            _context.Formations.Add(formation);
            await _context.SaveChangesAsync();

            formationDTO.Id = formation.Id;

            return CreatedAtAction(nameof(GetFormation), new { id = formationDTO.Id }, formationDTO);
        }

        // PUT: api/Formations/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateFormation(int id, FormationDTO formationDTO)
        {
            if (id != formationDTO.Id)
            {
                return BadRequest("ID mismatch");
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var formation = await _context.Formations.FindAsync(id);
            if (formation == null)
            {
                return NotFound();
            }

            formation.Nom = formationDTO.Nom;
            formation.Description = formationDTO.Description;
            formation.TypeFormation = formationDTO.TypeFormation;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!FormationExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // DELETE: api/Formations/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteFormation(int id)
        {
            var formation = await _context.Formations.FindAsync(id);
            if (formation == null)
            {
                return NotFound();
            }

            _context.Formations.Remove(formation);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // GET: api/Formations/search?nom=informatique
        [HttpGet("search")]
        public async Task<ActionResult<IEnumerable<FormationDTO>>> SearchFormations(
            [FromQuery] string? nom = null,
            [FromQuery] string? typeFormation = null)
        {
            var query = _context.Formations.AsQueryable();

            if (!string.IsNullOrEmpty(nom))
            {
                query = query.Where(f => f.Nom.Contains(nom));
            }

            if (!string.IsNullOrEmpty(typeFormation))
            {
                query = query.Where(f => f.TypeFormation.Contains(typeFormation));
            }

            var formations = await query
                .Select(f => new FormationDTO
                {
                    Id = f.Id,
                    Nom = f.Nom,
                    Description = f.Description,
                    TypeFormation = f.TypeFormation
                })
                .ToListAsync();

            return Ok(formations);
        }

        private bool FormationExists(int id)
        {
            return _context.Formations.Any(e => e.Id == id);
        }
    }
}