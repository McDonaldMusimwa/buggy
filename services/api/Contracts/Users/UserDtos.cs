using System.ComponentModel.DataAnnotations;

namespace Platform.Api.Contracts.Users;

/// <summary>Payload for creating a user.</summary>
public sealed record CreateUserRequest
{
    [Required, MaxLength(100)]
    public required string FirstName { get; init; }

    [Required, MaxLength(100)]
    public required string LastName { get; init; }

    [Required, EmailAddress, MaxLength(254)]
    public required string Email { get; init; }

    [Required, MinLength(8), MaxLength(128)]
    public required string Password { get; init; }

    public bool IsOwner { get; init; }
}

/// <summary>Payload for updating a user's profile and owner status.</summary>
public sealed record UpdateUserRequest
{
    [Required, MaxLength(100)]
    public required string FirstName { get; init; }

    [Required, MaxLength(100)]
    public required string LastName { get; init; }

    [Required, EmailAddress, MaxLength(254)]
    public required string Email { get; init; }

    [MinLength(8), MaxLength(128)]
    public string? Password { get; init; }

    public required bool IsOwner { get; init; }
}

/// <summary>Represents a user returned by the API.</summary>
public sealed record UserResponse(
    Guid Id,
    string FirstName,
    string LastName,
    string Email,
    bool IsOwner);
