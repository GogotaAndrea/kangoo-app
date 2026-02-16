namespace KangooApi.Models
{
    public class Reservation
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public DateTime Date { get; set; }
        public TimeSpan Time { get; set; }
        public int ShoePairNumber { get; set; }
        public string Status { get; set; } = "activa";
    }
}
