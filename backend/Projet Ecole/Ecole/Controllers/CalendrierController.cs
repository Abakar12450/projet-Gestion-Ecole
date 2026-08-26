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
    public class CalendrierController : ControllerBase
    {
        private readonly DataContext _context;

        public CalendrierController(DataContext context)
        {
            _context = context;
        }

        // Ajoute un nouvel événement de calendrier
        [HttpPost("AjouterCalendrier")]
        public async Task<IActionResult> AjouterCalendrier([FromBody] CalendrierDTO calendrierDTO)
        {
            if (calendrierDTO == null)
            {
                return BadRequest("Les données du calendrier sont requises.");
            }

            // Mappe le DTO vers l'entité de modèle
            var calendrier = new Calendrier
            {
                Titre = calendrierDTO.Titre,
                DateDebut = calendrierDTO.DateDebut,
                DateFin = calendrierDTO.DateFin,
                Description = calendrierDTO.Description
            };

            _context.Calendriers.Add(calendrier);
            await _context.SaveChangesAsync();

            return Ok(calendrier);
        }

        // Récupère tous les événements de calendrier
        [HttpGet("ListCalendrier")]
        public async Task<IActionResult> ObtenirTousLesCalendriers()
        {
            var calendriers = await _context.Calendriers.ToListAsync();
            return Ok(calendriers);
        }

        // Récupère un événement de calendrier par son ID
        [HttpGet("CalendrierById/{id}")]
        public async Task<IActionResult> ObtenirCalendrierParId(int id)
        {
            var calendrier = await _context.Calendriers.FindAsync(id);

            if (calendrier == null)
            {
                return NotFound($"Aucun événement trouvé avec l'ID {id}.");
            }

            return Ok(calendrier);
        }

        // Met à jour un événement de calendrier existant
        [HttpPut("ModifierCalendrier/{id}")]
        public async Task<IActionResult> ModifierCalendrier(int id, [FromBody] CalendrierDTO calendrierDTO)
        {
            if (calendrierDTO == null || id != calendrierDTO.Id)
            {
                return BadRequest("Les données de l'événement ou l'ID ne correspondent pas.");
            }

            var calendrier = await _context.Calendriers.FindAsync(id);

            if (calendrier == null)
            {
                return NotFound($"Aucun événement trouvé avec l'ID {id}.");
            }

            // Met à jour les propriétés
            calendrier.Titre = calendrierDTO.Titre;
            calendrier.DateDebut = calendrierDTO.DateDebut;
            calendrier.DateFin = calendrierDTO.DateFin;
            calendrier.Description = calendrierDTO.Description;

            _context.Calendriers.Update(calendrier);
            await _context.SaveChangesAsync();

            return Ok(calendrier);
        }

        // Supprime un événement de calendrier par son ID
        [HttpDelete("SupprimerCalendrier/{id}")]
        public async Task<IActionResult> SupprimerCalendrier(int id)
        {
            var calendrier = await _context.Calendriers.FindAsync(id);

            if (calendrier == null)
            {
                return NotFound($"Aucun événement trouvé avec l'ID {id}.");
            }

            _context.Calendriers.Remove(calendrier);
            await _context.SaveChangesAsync();

            return Ok($"L'événement avec l'ID {id} a été supprimé.");
        }

        // Recherche des événements par titre
        [HttpGet("RechercherParTitre")]
        public async Task<IActionResult> RechercherParTitre(string titre)
        {
            if (string.IsNullOrWhiteSpace(titre))
            {
                return BadRequest("Le titre de recherche ne peut pas être vide.");
            }

            var resultats = await _context.Calendriers
                .Where(c => c.Titre.ToLower().Contains(titre.ToLower()))
                .ToListAsync();

            if (!resultats.Any())
            {
                return NotFound($"Aucun événement trouvé contenant le titre '{titre}'.");
            }

            return Ok(resultats);
        }
    }
}