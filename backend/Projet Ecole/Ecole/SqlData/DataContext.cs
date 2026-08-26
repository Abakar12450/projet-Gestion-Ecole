using Ecole.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;

namespace Ecole.SqlData
{
    public class DataContext : IdentityDbContext<Utilisateur>
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }

        // Déclaration des DbSet
        public DbSet<Disponibilite> Disponibilites { get; set; }
        public DbSet<Calendrier> Calendriers { get; set; }
        public DbSet<EmploiTemps> EmploiTemps { get; set; }
        public DbSet<Formation> Formations { get; set; }
        public DbSet<Groupe> Groupes { get; set; }
        public DbSet<Matiere> Matieres { get; set; }
        public DbSet<Specialite> Specialites { get; set; }
        public DbSet<Semestre> Semestres { get; set; }
        public DbSet<Compte> Comptes { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            // Appliquer la configuration des rôles
            builder.ApplyConfiguration(new RoleConfiguration());

            // Configuration de l'héritage TPH (Table Per Hierarchy)
            builder.Entity<Utilisateur>()
                .HasDiscriminator<string>("TypeUtilisateur")
                .HasValue<Utilisateur>("Utilisateur")
                .HasValue<Enseignant>("Enseignant");

            // Configuration de la relation many-to-many entre Enseignant et Groupe
            builder.Entity<Enseignant>()
                .HasMany(e => e.GroupesEnseignes)
                .WithMany(g => g.Enseignants)
                .UsingEntity<Dictionary<string, object>>(
                    "EnseignantGroupes",
                    j => j.HasOne<Groupe>().WithMany().HasForeignKey("GroupeId"),
                    j => j.HasOne<Enseignant>().WithMany().HasForeignKey("EnseignantId"),
                    j =>
                    {
                        j.ToTable("EnseignantGroupes");
                        j.HasKey("EnseignantId", "GroupeId");
                    });

            // Configuration de la relation many-to-many entre Enseignant et Matiere
            builder.Entity<Enseignant>()
                .HasMany(e => e.MatieresEnseignees)
                .WithMany(m => m.Enseignants)
                .UsingEntity<Dictionary<string, object>>(
                    "EnseignantMatieres",
                    j => j.HasOne<Matiere>().WithMany().HasForeignKey("MatiereId"),
                    j => j.HasOne<Enseignant>().WithMany().HasForeignKey("EnseignantId"),
                    j =>
                    {
                        j.ToTable("EnseignantMatieres");
                        j.HasKey("EnseignantId", "MatiereId");
                    });

            // Configuration de Disponibilite
            builder.Entity<Disponibilite>(entity =>
            {
                entity.ToTable("Disponibilites");
                entity.HasKey(d => d.Id);

                entity.HasOne(d => d.Utilisateur)
                    .WithMany(u => u.Disponibilites)
                    .HasForeignKey(d => d.UtilisateurId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuration de Calendrier
            builder.Entity<Calendrier>(entity =>
            {
                entity.ToTable("Calendriers");
                entity.HasKey(c => c.Id);

                entity.HasOne(c => c.Formation)
                    .WithMany()
                    .HasForeignKey(c => c.FormationId)
                    .OnDelete(DeleteBehavior.SetNull);

                entity.HasOne(c => c.Specialite)
                    .WithMany(s => s.Calendriers)
                    .HasForeignKey(c => c.SpecialiteId)
                    .OnDelete(DeleteBehavior.SetNull);
            });

            // Configuration de EmploiTemps
            builder.Entity<EmploiTemps>(entity =>
            {
                entity.ToTable("EmploiTemps");
                entity.HasKey(e => e.Id);

                entity.HasOne(e => e.Groupe)
                    .WithMany(g => g.EmploiTemps)
                    .HasForeignKey(e => e.GroupeId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.Matiere)
                    .WithMany(m => m.EmploiTemps)
                    .HasForeignKey(e => e.MatiereId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.Enseignant)
                    .WithMany(en => en.EmploiTemps)
                    .HasForeignKey(e => e.UtilisateurId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuration de Formation
            builder.Entity<Formation>(entity =>
            {
                entity.ToTable("Formations");
                entity.HasKey(f => f.Id);
            });

            // Configuration de Groupe
            builder.Entity<Groupe>(entity =>
            {
                entity.ToTable("Groupes");
                entity.HasKey(g => g.Id);

                // Relation avec Formation
                entity.HasOne(g => g.Formation)
                    .WithMany(f => f.Groupes)
                    .HasForeignKey(g => g.FormationId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuration de Matiere
            builder.Entity<Matiere>(entity =>
            {
                entity.ToTable("Matieres");
                entity.HasKey(m => m.Id);

                // Relation avec Specialite
                entity.HasOne(m => m.Specialite)
                    .WithMany(s => s.Matieres)
                    .HasForeignKey(m => m.SpecialiteId)
                    .OnDelete(DeleteBehavior.Cascade);

                // Relation avec Semestre
                entity.HasOne(m => m.Semestre)
                    .WithMany(s => s.Matieres)
                    .HasForeignKey(m => m.SemestreId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuration de Specialite
            builder.Entity<Specialite>(entity =>
            {
                entity.ToTable("Specialites");
                entity.HasKey(s => s.Id);

                entity.HasOne(s => s.Formation)
                    .WithMany()
                    .HasForeignKey(s => s.FormationId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuration de Semestre
            builder.Entity<Semestre>(entity =>
            {
                entity.ToTable("Semestres");
                entity.HasKey(s => s.Id);

                // Relation avec Formation
                entity.HasOne(s => s.Formation)
                    .WithMany(f => f.Semestres)
                    .HasForeignKey(s => s.FormationId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuration de Compte
            builder.Entity<Compte>(entity =>
            {
                entity.ToTable("Comptes");
                entity.HasKey(c => c.Id);

                entity.HasOne(c => c.Utilisateur)
                    .WithOne(u => u.Compte)
                    .HasForeignKey<Compte>(c => c.UtilisateurId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuration du nom des tables Identity
            builder.Entity<IdentityUserClaim<string>>().ToTable("UserClaims");
            builder.Entity<IdentityUserLogin<string>>().ToTable("UserLogins");
            builder.Entity<IdentityUserToken<string>>().ToTable("UserTokens");
            builder.Entity<IdentityRoleClaim<string>>().ToTable("RoleClaims");
        }
    }
}