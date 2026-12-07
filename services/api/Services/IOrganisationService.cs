using Platform.Api.Contracts.Organisations;

namespace Platform.Api.Services;

public interface IOrganisationService
{
    Task<IReadOnlyList<OrganisationResponse>> GetAllAsync(CancellationToken cancellationToken);

    Task<OrganisationResponse?> GetByIdAsync(Guid id, CancellationToken cancellationToken);

    Task<OrganisationResponse?> CreateAsync(
        CreateOrganisationRequest request,
        CancellationToken cancellationToken);

    Task<OrganisationResponse?> UpdateAsync(
        Guid id,
        UpdateOrganisationRequest request,
        CancellationToken cancellationToken);

    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken);
}
