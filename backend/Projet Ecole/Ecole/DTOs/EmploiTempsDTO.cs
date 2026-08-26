namespace Ecole.DTOs
{
    public class EmploiTempsDTO
    {
        public int Id { get; set; }
        public string Jour { get; set; }
        public TimeSpan HeureDebut { get; set; }
        public TimeSpan HeureFin { get; set; }
        public string UtilisateurId { get; set; }
        public string UtilisateurNom { get; set; }
        public string MatiereNom { get; set; }
        public int MatiereId { get; set; }
        public string GroupeNom { get; set; }
        public int GroupeId { get; set; }
    }
}
