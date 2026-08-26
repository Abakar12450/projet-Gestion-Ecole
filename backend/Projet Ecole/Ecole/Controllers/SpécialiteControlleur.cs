using Ecole.DTOs;
using Ecole.Models;
using Ecole.SqlData;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;

namespace Ecole.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SpecialiteController : ControllerBase
    {
        private readonly DataContext _context;

        public SpecialiteController(DataContext context)
        {
            _context = context;
        }

        // POST: api/Specialite/AjouterSpecialite
        [HttpPost("AjouterSpecialite")]
        public async Task<IActionResult> AjouterSpecialite([FromBody] SpecialiteDTO specialiteDTO)
        {
            if (specialiteDTO == null)
            {
                return BadRequest("SpecialiteDTO is null.");
            }

            // Check if the FormationId exists
            var formationExists = await _context.Formations.AnyAsync(f => f.Id == specialiteDTO.FormationId);
            if (!formationExists)
            {
                return BadRequest("The specified FormationId does not exist.");
            }

            var specialite = new Specialite
            {
                Nom = specialiteDTO.Nom,
                Description = specialiteDTO.Description,
                FormationId = specialiteDTO.FormationId // Set the FormationId
            };

            _context.Specialites.Add(specialite);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(ObtenirToutesLesSpecialites), new { id = specialite.Id }, specialiteDTO);
        }

        // GET: api/Specialite/ListSpecialite
        [HttpGet("ListSpecialite")]
        public async Task<IActionResult> ObtenirToutesLesSpecialites()
        {
            var specialites = await _context.Specialites.ToListAsync();
            return Ok(specialites);
        }

        // PUT: api/Specialite/ModifierSpecialite/{id}
        [HttpPut("ModifierSpecialite/{id}")]
        public async Task<IActionResult> ModifierSpecialite(int id, [FromBody] SpecialiteDTO specialiteDTO)
        {
            if (specialiteDTO == null)
            {
                return BadRequest("SpecialiteDTO is null.");
            }

            var specialite = await _context.Specialites.FindAsync(id);
            if (specialite == null)
            {
                return NotFound();
            }

            // Check if the FormationId exists
            var formationExists = await _context.Formations.AnyAsync(f => f.Id == specialiteDTO.FormationId);
            if (!formationExists)
            {
                return BadRequest("The specified FormationId does not exist.");
            }

            specialite.Nom = specialiteDTO.Nom;
            specialite.Description = specialiteDTO.Description;
            specialite.FormationId = specialiteDTO.FormationId; // Update the FormationId

            _context.Specialites.Update(specialite);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Specialite/SupprimerSpecialite/{id}
        [HttpDelete("SupprimerSpecialite/{id}")]
        public async Task<IActionResult> SupprimerSpecialite(int id)
        {
            var specialite = await _context.Specialites.FindAsync(id);
            if (specialite == null)
            {
                return NotFound();
            }

            _context.Specialites.Remove(specialite);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // GET: api/Specialite/RechercherParNom?nom=SpecialiteName
        [HttpGet("RechercherParNom")]
        public async Task<IActionResult> RechercherSpecialiteParNom(string nom)
        {
            var specialites = await _context.Specialites
                .Where(s => s.Nom.Contains(nom))
                .ToListAsync();

            return Ok(specialites);
        }
    }
}
