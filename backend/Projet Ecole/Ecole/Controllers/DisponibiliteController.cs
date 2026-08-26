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
    public class DisponibiliteController : ControllerBase // Correction de l'orthographe ici
    {
        private readonly DataContext _context;

        public DisponibiliteController(DataContext context)
        {
            _context = context;
        }

        // POST: api/Disponibilite/AjouterDisponibilite
        [HttpPost("AjouterDisponibilite")]
        public async Task<IActionResult> AjouterDisponibilite([FromBody] DisponibiliteDTO disponibiliteDTO) // Correction de l'orthographe ici
        {
            var disponibilite = new Disponibilite // Correction de l'orthographe ici
            {
                DateDebut = disponibiliteDTO.DateDebut,
                DateFin = disponibiliteDTO.DateFin,
                Statut = disponibiliteDTO.Statut,
                UtilisateurId = disponibiliteDTO.UtilisateurId
            };

            _context.Disponibilites.Add(disponibilite);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(ObtenirDisponibiliteParId), new { id = disponibilite.Id }, disponibiliteDTO);
        }
        // GET: api/Disponibilite/ListDisponibilite
        [HttpGet("ListDisponibilite")]
        public async Task<IActionResult> ObtenirToutesLesDisponibilites()
        {
            var disponibilites = await _context.Disponibilites
                .Select(d => new DisponibiliteDTO
                {
                    Id = d.Id,
                    DateDebut = d.DateDebut,
                    DateFin = d.DateFin,
                    Statut = d.Statut,
                    UtilisateurId = d.UtilisateurId
                })
                .ToListAsync();

            return Ok(disponibilites);
        }


        // GET: api/Disponibilite/DisponibiliteById/{id}
        [HttpGet("DisponibiliteById/{id}")]
        public async Task<IActionResult> ObtenirDisponibiliteParId(int id)
        {
            var disponibilite = await _context.Disponibilites.FindAsync(id);
            if (disponibilite == null)
            {
                return NotFound();
            }

            var disponibiliteDTO = new DisponibiliteDTO
            {
                Id = disponibilite.Id,
                DateDebut = disponibilite.DateDebut,
                DateFin = disponibilite.DateFin,
                Statut = disponibilite.Statut,
                UtilisateurId = disponibilite.UtilisateurId
            };

            return Ok(disponibiliteDTO);
        }

        // PUT: api/Disponibilite/ModifierDisponibilite/{id}
        [HttpPut("ModifierDisponibilite/{id}")]
        public async Task<IActionResult> ModifierDisponibilite(int id, [FromBody] DisponibiliteDTO disponibiliteDTO) // Correction de l'orthographe ici
        {
            var disponibilite = await _context.Disponibilites.FindAsync(id);
            if (disponibilite == null)
            {
                return NotFound();
            }

            disponibilite.DateDebut = disponibiliteDTO.DateDebut;
            disponibilite.DateFin = disponibiliteDTO.DateFin;
            disponibilite.Statut = disponibiliteDTO.Statut;
            disponibilite.UtilisateurId = disponibiliteDTO.UtilisateurId;

            _context.Disponibilites.Update(disponibilite);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Disponibilite/SupprimerDisponibilite/{id}
        [HttpDelete("SupprimerDisponibilite/{id}")]
        public async Task<IActionResult> SupprimerDisponibilite(int id)
        {
            var disponibilite = await _context.Disponibilites.FindAsync(id);
            if (disponibilite == null)
            {
                return NotFound();
            }

            _context.Disponibilites.Remove(disponibilite);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // GET: api/Disponibilite/RechercherParStatut?statut=Disponible
        [HttpGet("RechercherParStatut")]
        public async Task<IActionResult> RechercherDisponibiliteParStatut(string statut)
        {
            var disponibilites = await _context.Disponibilites
                .Where(d => d.Statut == statut)
                .ToListAsync();

            var disponibilitesDTO = disponibilites.Select(d => new DisponibiliteDTO
            {
                Id = d.Id,
                DateDebut = d.DateDebut,
                DateFin = d.DateFin,
                Statut = d.Statut,
                UtilisateurId = d.UtilisateurId
            }).ToList();

            return Ok(disponibilitesDTO);
        }
    }
}
