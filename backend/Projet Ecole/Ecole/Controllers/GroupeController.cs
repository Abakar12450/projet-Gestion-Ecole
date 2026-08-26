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
    public class GroupeController : ControllerBase
    {
        private readonly DataContext _context;

        public GroupeController(DataContext context)
        {
            _context = context;
        }

        // POST: api/Groupe/AjouterGroupe
        [HttpPost("AjouterGroupe")]
        public async Task<IActionResult> AjouterGroupe([FromBody] GroupeDTO groupeDTO)
        {
            if (groupeDTO == null)
            {
                return BadRequest("GroupeDTO is null.");
            }

            var groupe = new Groupe
            {
                Nom = groupeDTO.Nom,
                Capacite = groupeDTO.Capacite,
                FormationId = groupeDTO.FormationId
            };

            _context.Groupes.Add(groupe);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(ObtenirGroupeParId), new { id = groupe.Id }, groupeDTO);
        }

        // GET: api/Groupe/ListGroupe
        [HttpGet("ListGroupe")]
        public async Task<IActionResult> ObtenirTousLesGroupes()
        {
            var groupes = await _context.Groupes.ToListAsync();
            return Ok(groupes);
        }

        // GET: api/Groupe/GroupeById/{id}
        [HttpGet("GroupeById/{id}")]
        public async Task<IActionResult> ObtenirGroupeParId(int id)
        {
            var groupe = await _context.Groupes.FindAsync(id);
            if (groupe == null)
            {
                return NotFound();
            }

            var groupeDTO = new GroupeDTO
            {
                Id = groupe.Id,
                Nom = groupe.Nom,
                Capacite = groupe.Capacite,
                FormationId = groupe.FormationId
            };

            return Ok(groupeDTO);
        }

        // PUT: api/Groupe/ModifierGroupe/{id}
        [HttpPut("ModifierGroupe/{id}")]
        public async Task<IActionResult> ModifierGroupe(int id, [FromBody] GroupeDTO groupeDTO)
        {
            if (groupeDTO == null)
            {
                return BadRequest("GroupeDTO is null.");
            }

            var groupe = await _context.Groupes.FindAsync(id);
            if (groupe == null)
            {
                return NotFound();
            }

            groupe.Nom = groupeDTO.Nom;
            groupe.Capacite = groupeDTO.Capacite;
            groupe.FormationId = groupeDTO.FormationId;

            _context.Groupes.Update(groupe);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Groupe/SupprimerGroupe/{id}
        [HttpDelete("SupprimerGroupe/{id}")]
        public async Task<IActionResult> SupprimerGroupe(int id)
        {
            var groupe = await _context.Groupes.FindAsync(id);
            if (groupe == null)
            {
                return NotFound();
            }

            _context.Groupes.Remove(groupe);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // GET: api/Groupe/RechercherParNom?nom=NomGroupe
        [HttpGet("RechercherParNom")]
        public async Task<IActionResult> RechercherGroupeParNom(string nom)
        {
            var groupes = await _context.Groupes
                .Where(g => g.Nom.Contains(nom))
                .ToListAsync();

            return Ok(groupes);
        }
    }
}
