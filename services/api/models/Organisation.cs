using System.ComponentModel.DataAnnotations;

namespace Platform.Api.Models;

public class Organisation
{
    public Guid Id { get; set; }

    [Required]
    [MaxLength(200)]
    public string Name { get; set; } = string.Empty;

    public Guid OwnerId { get; set; }

    public User Owner { get; set; } = null!;
}