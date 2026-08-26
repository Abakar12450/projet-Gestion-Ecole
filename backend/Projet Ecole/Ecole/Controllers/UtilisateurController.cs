using Ecole.DTOs;
using Ecole.Models;
using Ecole.SqlData;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;

namespace Ecole.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UtilisateursController : ControllerBase
    {
        private readonly DataContext _context;
        private readonly UserManager<Utilisateur> _userManager;

        public UtilisateursController(DataContext context, UserManager<Utilisateur> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        // POST: api/Utilisateurs/AjouterUtilisateur
        [HttpPost("AjouterUtilisateur")]
        public async Task<IActionResult> AjouterUtilisateur([FromForm] UtilisateurDTO utilisateurDTO)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Validation de l'email
            if (string.IsNullOrEmpty(utilisateurDTO.Email))
            {
                return BadRequest("L'email est requis");
            }

            // Gestion du fichier
            string fileName = null;
            if (utilisateurDTO.File != null)
            {
                if (utilisateurDTO.File.Length > (10 * 1024 * 1024))
                    return BadRequest(new { msg = "maxFileSize" });

                fileName = Guid.NewGuid().ToString() + Path.GetExtension(utilisateurDTO.File.FileName);
                var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images", "logo", fileName);

                using (var fileStream = new FileStream(filePath, FileMode.Create))
                {
                    await utilisateurDTO.File.CopyToAsync(fileStream);
                }
            }

            var user = new Utilisateur
            {
                UserName = utilisateurDTO.Email,
                Email = utilisateurDTO.Email,
                Nom = utilisateurDTO.Nom,
                Prenom = utilisateurDTO.Prenom,
                Experience = utilisateurDTO.Experience,
                DateInscription = utilisateurDTO.DateInscription,
                Adresse = utilisateurDTO.Adresse,
                FileName = fileName,
                LogoFilePath = fileName != null ? Path.Combine("images", "logo", fileName) : null,
                Specialite = utilisateurDTO.Specialite
            };

            var result = await _userManager.CreateAsync(user);
            if (!result.Succeeded)
            {
                return BadRequest(result.Errors);
            }

            // Retournez le DTO avec l'ID généré
            utilisateurDTO.Id = user.Id;
            return CreatedAtAction(nameof(ObtenirUtilisateurParId), new { id = user.Id }, utilisateurDTO);
        }

        // GET: api/Utilisateurs/ListUtilisateur
        [HttpGet("ListUtilisateur")]
        public async Task<IActionResult> ObtenirTousLesUtilisateurs()
        {
            var utilisateurs = await _context.Users
                .Select(u => new UtilisateurDTO
                {
                    Id = u.Id, // Ajouté
                    Email = u.Email, // Ajouté
                    Nom = u.Nom,
                    Prenom = u.Prenom,
                    Experience = u.Experience,
                    DateInscription = u.DateInscription,
                    Adresse = u.Adresse,
                    FileName = u.FileName,
                    LogoFilePath = u.LogoFilePath,
                    Specialite = u.Specialite
                })
                .ToListAsync();

            return Ok(utilisateurs);
        }

        // GET: api/Utilisateurs/UtilisateurById/{id}
        [HttpGet("UtilisateurById/{id}")]
        public async Task<IActionResult> ObtenirUtilisateurParId(string id)
        {
            var user = await _userManager.FindByIdAsync(id);
            if (user == null)
            {
                return NotFound($"Utilisateur avec ID {id} non trouvé");
            }

            var utilisateurDTO = new UtilisateurDTO
            {
                Id = user.Id, // Ajouté
                Email = user.Email, // Ajouté
                Nom = user.Nom,
                Prenom = user.Prenom,
                Experience = user.Experience,
                DateInscription = user.DateInscription,
                Adresse = user.Adresse,
                FileName = user.FileName,
                LogoFilePath = user.LogoFilePath,
                Specialite = user.Specialite
            };

            return Ok(utilisateurDTO);
        }

        // PUT: api/Utilisateurs/ModifierUtilisateur/{id}
        [HttpPut("ModifierUtilisateur/{id}")]
        public async Task<IActionResult> ModifierUtilisateur(string id, [FromBody] UtilisateurDTO utilisateurDTO)
        {
            if (id != utilisateurDTO.Id)
            {
                return BadRequest("ID incohérent");
            }

            var user = await _userManager.FindByIdAsync(id);
            if (user == null)
            {
                return NotFound($"Utilisateur avec ID {id} non trouvé");
            }

            // Mettez à jour les propriétés
            user.Nom = utilisateurDTO.Nom;
            user.Prenom = utilisateurDTO.Prenom;
            user.Email = utilisateurDTO.Email; // Ajouté
            user.UserName = utilisateurDTO.Email; // Ajouté
            user.Experience = utilisateurDTO.Experience;
            user.Adresse = utilisateurDTO.Adresse;
            user.Specialite = utilisateurDTO.Specialite;

            var result = await _userManager.UpdateAsync(user);
            if (!result.Succeeded)
            {
                return BadRequest(result.Errors);
            }

            return NoContent();
        }

        // DELETE: api/Utilisateurs/SupprimerUtilisateur/{id}
        [HttpDelete("SupprimerUtilisateur/{id}")]
        public async Task<IActionResult> SupprimerUtilisateur(string id)
        {
            var user = await _userManager.FindByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }

            var result = await _userManager.DeleteAsync(user);
            if (!result.Succeeded)
            {
                return BadRequest(result.Errors);
            }

            return NoContent();
        }

        // GET: api/Utilisateurs/RechercherParNom?nom=Dupont
        [HttpGet("RechercherParNom")]
        public async Task<IActionResult> RechercherUtilisateurParNom(string nom)
        {
            var utilisateurs = await _context.Users
                .Where(u => u.Nom.Contains(nom) || u.Prenom.Contains(nom))
                .Select(u => new UtilisateurDTO
                {
                    Nom = u.Nom,
                    Prenom = u.Prenom,
                    Experience = u.Experience,
                    DateInscription = u.DateInscription,
                    Adresse = u.Adresse,
                    FileName = u.FileName,
                    LogoFilePath = u.LogoFilePath,
                    Specialite = u.Specialite
                })
                .ToListAsync();

            if (!utilisateurs.Any())
            {
                return NotFound();
            }

            return Ok(utilisateurs);
        }
    }
}