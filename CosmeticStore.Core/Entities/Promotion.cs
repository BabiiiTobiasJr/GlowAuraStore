namespace CosmeticStore.Core.Entities
{
    public class Promotion : BaseEntity
    {
        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }

        // % giảm giá (ví dụ: 10 = giảm 10%)
        public int DiscountPercent { get; set; }

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

        public bool IsActive { get; set; }
    }
}
