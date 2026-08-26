using Ecole.DTOs;
using Ecole.Models;
using Ecole.SqlData;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Ecole.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmploiTempsController : ControllerBase
    {
        private readonly DataContext _context;

        public EmploiTempsController(DataContext context)
        {
            _context = context;
        }

        // GET: api/EmploiTemps
        [HttpGet]
        public async Task<ActionResult<IEnumerable<EmploiTempsDTO>>> GetEmploiTemps()
        {
            var emploiTemps = await _context.EmploiTemps
                .Include(et => et.Utilisateurs)
                .Include(et => et.Matiere)
                .Include(et => et.Groupe)
                .Include(et => et.Enseignant)
                .Select(et => new EmploiTempsDTO
                {
                    Id = et.Id,
                    Jour = et.Jour,
                    HeureDebut = et.HeureDebut,
                    HeureFin = et.HeureFin,
                    UtilisateurId = et.UtilisateurId,
                    UtilisateurNom = et.UtilisateurNom, // Adaptez selon votre propriété
                    MatiereId = et.MatiereId,
                    MatiereNom = et.Matiere.Nom,
                    GroupeId = et.GroupeId,
                    GroupeNom = et.Groupe.Nom
                })
                .ToListAsync();

            return Ok(emploiTemps);
        }

        // GET: api/EmploiTemps/5
        [HttpGet("{id}")]
        public async Task<ActionResult<EmploiTempsDTO>> GetEmploiTemps(int id)
        {
            var emploiTemps = await _context.EmploiTemps
                .Include(et => et.Utilisateurs)
                .Include(et => et.Matiere)
                .Include(et => et.Groupe)
                .Include(et => et.Enseignant)
                .Where(et => et.Id == id)
                .Select(et => new EmploiTempsDTO
                {
                    Id = et.Id,
                    Jour = et.Jour,
                    HeureDebut = et.HeureDebut,
                    HeureFin = et.HeureFin,
                    UtilisateurId = et.UtilisateurId,
                    UtilisateurNom = et.UtilisateurNom,
                    MatiereId = et.MatiereId,
                    MatiereNom = et.Matiere.Nom,
                    GroupeId = et.GroupeId,
                    GroupeNom = et.Groupe.Nom
                })
                .FirstOrDefaultAsync();

            if (emploiTemps == null)
            {
                return NotFound();
            }

            return Ok(emploiTemps);
        }

        // GET: api/EmploiTemps/utilisateur/{userId}
        [HttpGet("utilisateur/{userId}")]
        public async Task<ActionResult<IEnumerable<EmploiTempsDTO>>> GetEmploiTempsByUser(string userId)
        {
            var emploiTemps = await _context.EmploiTemps
                .Include(et => et.Utilisateurs)
                .Include(et => et.Matiere)
                .Include(et => et.Groupe)
                .Include(et => et.Enseignant)
                .Where(et => et.UtilisateurId == userId)
                .Select(et => new EmploiTempsDTO
                {
                    Id = et.Id,
                    Jour = et.Jour,
                    HeureDebut = et.HeureDebut,
                    HeureFin = et.HeureFin,
                    UtilisateurId = et.UtilisateurId,
                    UtilisateurNom = et.UtilisateurNom,
                    MatiereId = et.MatiereId,
                    MatiereNom = et.Matiere.Nom,
                    GroupeId = et.GroupeId,
                    GroupeNom = et.Groupe.Nom
                })
                .ToListAsync();

            return Ok(emploiTemps);
        }

        // GET: api/EmploiTemps/groupe/{groupeId}
        [HttpGet("groupe/{groupeId}")]
        public async Task<ActionResult<IEnumerable<EmploiTempsDTO>>> GetEmploiTempsByGroupe(int groupeId)
        {
            var emploiTemps = await _context.EmploiTemps
                .Include(et => et.Utilisateurs)
                .Include(et => et.Matiere)
                .Include(et => et.Groupe)
                .Include(et => et.Enseignant)
                .Where(et => et.GroupeId == groupeId)
                .Select(et => new EmploiTempsDTO
                {
                    Id = et.Id,
                    Jour = et.Jour,
                    HeureDebut = et.HeureDebut,
                    HeureFin = et.HeureFin,
                    UtilisateurId = et.UtilisateurId,
                    UtilisateurNom = et.UtilisateurNom,
                    MatiereId = et.MatiereId,
                    MatiereNom = et.Matiere.Nom,
                    GroupeId = et.GroupeId,
                    GroupeNom = et.Groupe.Nom
                })
                .ToListAsync();

            return Ok(emploiTemps);
        }

        
        // POST: api/EmploiTemps
        [HttpPost]
        public async Task<ActionResult<EmploiTempsDTO>> CreateEmploiTemps(EmploiTempsDTO emploiTempsDTO)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Vérifier les conflits d'horaire
            var conflit = await _context.EmploiTemps
                .AnyAsync(et => et.Jour == emploiTempsDTO.Jour &&
                               et.UtilisateurId == emploiTempsDTO.UtilisateurId &&
                               ((et.HeureDebut <= emploiTempsDTO.HeureFin && et.HeureFin >= emploiTempsDTO.HeureDebut) ||
                                (emploiTempsDTO.HeureDebut <= et.HeureFin && emploiTempsDTO.HeureFin >= et.HeureDebut)));

            if (conflit)
            {
                return BadRequest("Conflit d'horaire détecté pour cet utilisateur");
            }

            var emploiTemps = new EmploiTemps
            {
                Jour = emploiTempsDTO.Jour,
                HeureDebut = emploiTempsDTO.HeureDebut,
                HeureFin = emploiTempsDTO.HeureFin,
                UtilisateurId = emploiTempsDTO.UtilisateurId,
                MatiereId = emploiTempsDTO.MatiereId,
                GroupeId = emploiTempsDTO.GroupeId
            };

            _context.EmploiTemps.Add(emploiTemps);
            await _context.SaveChangesAsync();

            // Récupérer l'entité avec les relations pour retourner le DTO complet
            var result = await _context.EmploiTemps
                .Include(et => et.Utilisateurs)
                .Include(et => et.Matiere)
                .Include(et => et.Groupe)
                .Include(et => et.Enseignant)
                .Where(et => et.Id == emploiTemps.Id)
                .Select(et => new EmploiTempsDTO
                {
                    Id = et.Id,
                    Jour = et.Jour,
                    HeureDebut = et.HeureDebut,
                    HeureFin = et.HeureFin,
                    UtilisateurId = et.UtilisateurId,
                    UtilisateurNom = et.UtilisateurNom,
                    MatiereId = et.MatiereId,
                    MatiereNom = et.Matiere.Nom,
                    GroupeId = et.GroupeId,
                    GroupeNom = et.Groupe.Nom
                })
                .FirstOrDefaultAsync();

            return CreatedAtAction(nameof(GetEmploiTemps), new { id = result.Id }, result);
        }

        // PUT: api/EmploiTemps/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEmploiTemps(int id, EmploiTempsDTO emploiTempsDTO)
        {
            if (id != emploiTempsDTO.Id)
            {
                return BadRequest();
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var emploiTemps = await _context.EmploiTemps.FindAsync(id);
            if (emploiTemps == null)
            {
                return NotFound();
            }

            // Vérifier les conflits d'horaire (exclure l'entrée actuelle)
            var conflit = await _context.EmploiTemps
                .AnyAsync(et => et.Id != id &&
                               et.Jour == emploiTempsDTO.Jour &&
                               et.UtilisateurId == emploiTempsDTO.UtilisateurId &&
                               ((et.HeureDebut <= emploiTempsDTO.HeureFin && et.HeureFin >= emploiTempsDTO.HeureDebut) ||
                                (emploiTempsDTO.HeureDebut <= et.HeureFin && emploiTempsDTO.HeureFin >= et.HeureDebut)));

            if (conflit)
            {
                return BadRequest("Conflit d'horaire détecté pour cet utilisateur");
            }

            emploiTemps.Jour = emploiTempsDTO.Jour;
            emploiTemps.HeureDebut = emploiTempsDTO.HeureDebut;
            emploiTemps.HeureFin = emploiTempsDTO.HeureFin;
            emploiTemps.UtilisateurId = emploiTempsDTO.UtilisateurId;
            emploiTemps.MatiereId = emploiTempsDTO.MatiereId;
            emploiTemps.GroupeId = emploiTempsDTO.GroupeId;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!EmploiTempsExists(id))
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

        // DELETE: api/EmploiTemps/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEmploiTemps(int id)
        {
            var emploiTemps = await _context.EmploiTemps.FindAsync(id);
            if (emploiTemps == null)
            {
                return NotFound();
            }

            _context.EmploiTemps.Remove(emploiTemps);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool EmploiTempsExists(int id)
        {
            return _context.EmploiTemps.Any(e => e.Id == id);
        }
    }
}