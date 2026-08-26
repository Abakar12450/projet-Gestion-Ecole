using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Ecole.DTOs;
using Ecole.Models;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

namespace Ecole.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<Utilisateur> _userManager;
        private readonly SignInManager<Utilisateur> _signInManager;
        private readonly IWebHostEnvironment _environment;

        public AuthController(
            UserManager<Utilisateur> userManager,
            SignInManager<Utilisateur> signInManager,
            IWebHostEnvironment environment)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _environment = environment;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromForm] RegisterDTO model)
        {
            try
            {
                // Vérifier si l'email existe déjà
                var existingUser = await _userManager.FindByEmailAsync(model.Email);
                if (existingUser != null)
                {
                    return BadRequest(new { message = "Un utilisateur avec cet email existe déjà" });
                }

                // Gérer le fichier uploadé
                string fileName = null;
                string filePath = null;

                if (model.File != null && model.File.Length > 0)
                {
                    var uploadsFolder = Path.Combine(_environment.WebRootPath, "uploads", "profiles");
                    if (!Directory.Exists(uploadsFolder))
                    {
                        Directory.CreateDirectory(uploadsFolder);
                    }

                    fileName = $"{Guid.NewGuid()}_{model.File.FileName}";
                    filePath = Path.Combine(uploadsFolder, fileName);

                    using (var stream = new FileStream(filePath, FileMode.Create))
                    {
                        await model.File.CopyToAsync(stream);
                    }
                }

                // Créer l'utilisateur
                var user = new Utilisateur
                {
                    UserName = model.Email,
                    Email = model.Email,
                    Nom = model.Nom,
                    Prenom = model.Prenom,
                    Experience = model.Experience,
                    Adresse = model.Adresse,
                    Specialite = model.Specialite,
                    DateInscription = DateTime.UtcNow,
                    FileName = fileName,
                    LogoFilePath = fileName != null ? $"/uploads/profiles/{fileName}" : null
                };

                var result = await _userManager.CreateAsync(user, model.MotDePasse);

                if (result.Succeeded)
                {
                    // Ajouter le rôle à l'utilisateur
                    await _userManager.AddToRoleAsync(user, model.Role);

                    // Ajouter le claim de rôle pour faciliter l'accès depuis le front
                    await _userManager.AddClaimAsync(user, new Claim(ClaimTypes.Role, model.Role));

                    return Ok(new AuthResponseDTO
                    {
                        Id = user.Id,
                        Email = user.Email,
                        Nom = user.Nom,
                        Prenom = user.Prenom,
                        Role = model.Role,
                        LogoFilePath = user.LogoFilePath,
                        DateInscription = user.DateInscription
                    });
                }

                return BadRequest(new { errors = result.Errors.Select(e => e.Description) });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Erreur lors de l'inscription", error = ex.Message });
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDTO model)
        {
            try
            {
                var user = await _userManager.FindByEmailAsync(model.Email);
                if (user == null)
                {
                    return BadRequest(new { message = "Email ou mot de passe incorrect" });
                }

                var result = await _signInManager.PasswordSignInAsync(
                    user.UserName, model.MotDePasse, false, false);

                if (result.Succeeded)
                {
                    // Récupérer les rôles de l'utilisateur
                    var roles = await _userManager.GetRolesAsync(user);

                    return Ok(new AuthResponseDTO
                    {
                        Id = user.Id,
                        Email = user.Email,
                        Nom = user.Nom,
                        Prenom = user.Prenom,
                        Role = roles.FirstOrDefault(),
                        LogoFilePath = user.LogoFilePath,
                        DateInscription = user.DateInscription
                    });
                }

                return BadRequest(new { message = "Email ou mot de passe incorrect" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Erreur lors de la connexion", error = ex.Message });
            }
        }

        [HttpPost("logout")]
        [Authorize]
        public async Task<IActionResult> Logout()
        {
            try
            {
                await _signInManager.SignOutAsync();
                return Ok(new { message = "Déconnexion réussie" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Erreur lors de la déconnexion", error = ex.Message });
            }
        }

        [HttpGet("me")]
        [Authorize]
        public async Task<IActionResult> GetCurrentUser()
        {
            try
            {
                var user = await _userManager.GetUserAsync(User);
                if (user == null)
                {
                    return NotFound(new { message = "Utilisateur non trouvé" });
                }

                var roles = await _userManager.GetRolesAsync(user);

                return Ok(new AuthResponseDTO
                {
                    Id = user.Id,
                    Email = user.Email,
                    Nom = user.Nom,
                    Prenom = user.Prenom,
                    Role = roles.FirstOrDefault(),
                    LogoFilePath = user.LogoFilePath,
                    DateInscription = user.DateInscription
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Erreur lors de la récupération de l'utilisateur", error = ex.Message });
            }
        }
    }
}