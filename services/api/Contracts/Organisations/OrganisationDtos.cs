using System.ComponentModel.DataAnnotations;

namespace Platform.Api.Contracts.Organisations;

/// <summary>Payload for creating an organisation for an owner.</summary>
public sealed record CreateOrganisationRequest
{
    [Required, MaxLength(200)]
    public required string Name { get; init; }

    [Required]
    public required Guid OwnerId { get; init; }
}

/// <summary>Payload for updating an organisation and its owner.</summary>
public sealed record UpdateOrganisationRequest
{
    [Required, MaxLength(200)]
    public required string Name { get; init; }

    [Required]
    public required Guid OwnerId { get; init; }
}

/// <summary>Represents an organisation returned by the API.</summary>
public sealed record OrganisationResponse(Guid Id, string Name, Guid OwnerId);
