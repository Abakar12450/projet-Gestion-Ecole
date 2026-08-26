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
    [Route("api/[controller]")]
    [ApiController]
    public class MatieresController : ControllerBase
    {
        private readonly DataContext _context;

        public MatieresController(DataContext context)
        {
            _context = context;
        }

        // GET: api/Matieres
        [HttpGet]
        public async Task<ActionResult<IEnumerable<MatiereDTO>>> GetMatieres()
        {
            var matieres = await _context.Matieres
                .Select(m => new MatiereDTO
                {
                    Id = m.Id,
                    Nom = m.Nom,
                    Code = m.Code,
                    SpecialiteId = m.SpecialiteId,
                    SemestreId = m.SemestreId
                })
                .ToListAsync();

            return Ok(matieres);
        }

        // GET: api/Matieres/5
        [HttpGet("{id}")]
        public async Task<ActionResult<MatiereDTO>> GetMatiere(int id)
        {
            var matiere = await _context.Matieres
                .Where(m => m.Id == id)
                .Select(m => new MatiereDTO
                {
                    Id = m.Id,
                    Nom = m.Nom,
                    Code = m.Code,
                    SpecialiteId = m.SpecialiteId,
                    SemestreId = m.SemestreId
                })
                .FirstOrDefaultAsync();

            if (matiere == null)
            {
                return NotFound();
            }

            return Ok(matiere);
        }

        // POST: api/Matieres
        [HttpPost]
        public async Task<ActionResult<MatiereDTO>> PostMatiere(MatiereDTO matiereDTO)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Vérifier si la spécialité existe
            var specialiteExists = await _context.Specialites.AnyAsync(s => s.Id == matiereDTO.SpecialiteId);
            if (!specialiteExists)
            {
                return BadRequest("La spécialité spécifiée n'existe pas.");
            }

            // Vérifier si le semestre existe
            var semestreExists = await _context.Semestres.AnyAsync(s => s.Id == matiereDTO.SemestreId);
            if (!semestreExists)
            {
                return BadRequest("Le semestre spécifié n'existe pas.");
            }

            var matiere = new Matiere
            {
                Nom = matiereDTO.Nom,
                Code = matiereDTO.Code,
                SpecialiteId = matiereDTO.SpecialiteId,
                SemestreId = matiereDTO.SemestreId
            };

            _context.Matieres.Add(matiere);
            await _context.SaveChangesAsync();

            // Retourner le DTO avec l'ID généré
            matiereDTO.Id = matiere.Id;

            return CreatedAtAction(nameof(GetMatiere), new { id = matiere.Id }, matiereDTO);
        }

        // PUT: api/Matieres/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutMatiere(int id, MatiereDTO matiereDTO)
        {
            if (id != matiereDTO.Id)
            {
                return BadRequest("ID de la matière ne correspond pas.");
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var matiere = await _context.Matieres.FindAsync(id);
            if (matiere == null)
            {
                return NotFound();
            }

            // Vérifier si la spécialité existe
            var specialiteExists = await _context.Specialites.AnyAsync(s => s.Id == matiereDTO.SpecialiteId);
            if (!specialiteExists)
            {
                return BadRequest("La spécialité spécifiée n'existe pas.");
            }

            // Vérifier si le semestre existe
            var semestreExists = await _context.Semestres.AnyAsync(s => s.Id == matiereDTO.SemestreId);
            if (!semestreExists)
            {
                return BadRequest("Le semestre spécifié n'existe pas.");
            }

            matiere.Nom = matiereDTO.Nom;
            matiere.Code = matiereDTO.Code;
            matiere.SpecialiteId = matiereDTO.SpecialiteId;
            matiere.SemestreId = matiereDTO.SemestreId;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!MatiereExists(id))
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

        // DELETE: api/Matieres/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMatiere(int id)
        {
            var matiere = await _context.Matieres.FindAsync(id);
            if (matiere == null)
            {
                return NotFound();
            }

            _context.Matieres.Remove(matiere);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool MatiereExists(int id)
        {
            return _context.Matieres.Any(e => e.Id == id);
        }

        // GET: api/Matieres/specialite/5
        [HttpGet("specialite/{specialiteId}")]
        public async Task<ActionResult<IEnumerable<MatiereDTO>>> GetMatieresBySpecialite(int specialiteId)
        {
            var matieres = await _context.Matieres
                .Where(m => m.SpecialiteId == specialiteId)
                .Select(m => new MatiereDTO
                {
                    Id = m.Id,
                    Nom = m.Nom,
                    Code = m.Code,
                    SpecialiteId = m.SpecialiteId,
                    SemestreId = m.SemestreId
                })
                .ToListAsync();

            return Ok(matieres);
        }

        // GET: api/Matieres/semestre/5
        [HttpGet("semestre/{semestreId}")]
        public async Task<ActionResult<IEnumerable<MatiereDTO>>> GetMatieresBySemestre(int semestreId)
        {
            var matieres = await _context.Matieres
                .Where(m => m.SemestreId == semestreId)
                .Select(m => new MatiereDTO
                {
                    Id = m.Id,
                    Nom = m.Nom,
                    Code = m.Code,
                    SpecialiteId = m.SpecialiteId,
                    SemestreId = m.SemestreId
                })
                .ToListAsync();

            return Ok(matieres);
        }
    }
}