namespace Ecole.DTOs
{
    public class CalendrierDTO
    {
        public int Id { get; set; }
        public string Titre { get; set; }
        public DateTime DateDebut { get; set; }
        public DateTime DateFin { get; set; }
        public string Description { get; set; }
        public int FormationId { get; set; }
        public int? SpecialiteId { get; set; }
    }
}
