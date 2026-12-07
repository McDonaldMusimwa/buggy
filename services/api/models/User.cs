using System.ComponentModel.DataAnnotations;

namespace Platform.Api.Models;

public class User
{
    public Guid Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string LastName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(254)]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string PasswordHash { get; set; } = string.Empty;

    public bool IsOwner { get; set; }

    public ICollection<Organisation> OwnedOrganisations { get; set; } = new List<Organisation>();
}