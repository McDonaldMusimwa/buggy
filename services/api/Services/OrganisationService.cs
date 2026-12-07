using Microsoft.EntityFrameworkCore;
using Platform.Api.Contracts.Organisations;
using Platform.Api.Data;
using Platform.Api.Models;

namespace Platform.Api.Services;

public sealed class OrganisationService(AppDbContext dbContext) : IOrganisationService
{
    public async Task<IReadOnlyList<OrganisationResponse>> GetAllAsync(
        CancellationToken cancellationToken)
    {
        return await dbContext.Organisations
            .AsNoTracking()
            .OrderBy(organisation => organisation.Name)
            .Select(organisation => new OrganisationResponse(
                organisation.Id,
                organisation.Name,
                organisation.OwnerId))
            .ToListAsync(cancellationToken);
    }

    public async Task<OrganisationResponse?> GetByIdAsync(
        Guid id,
        CancellationToken cancellationToken)
    {
        return await dbContext.Organisations
            .AsNoTracking()
            .Where(organisation => organisation.Id == id)
            .Select(organisation => new OrganisationResponse(
                organisation.Id,
                organisation.Name,
                organisation.OwnerId))
            .FirstOrDefaultAsync(cancellationToken);
    }

    public async Task<OrganisationResponse?> CreateAsync(
        CreateOrganisationRequest request,
        CancellationToken cancellationToken)
    {
        var owner = await GetEligibleOwnerAsync(request.OwnerId, cancellationToken);
        if (owner is null)
        {
            return null;
        }

        var organisation = new Organisation
        {
            Id = Guid.NewGuid(),
            Name = request.Name.Trim(),
            OwnerId = owner.Id
        };

        dbContext.Organisations.Add(organisation);
        await dbContext.SaveChangesAsync(cancellationToken);
        return ToResponse(organisation);
    }

    public async Task<OrganisationResponse?> UpdateAsync(
        Guid id,
        UpdateOrganisationRequest request,
        CancellationToken cancellationToken)
    {
        var organisation = await dbContext.Organisations.FindAsync([id], cancellationToken);
        if (organisation is null)
        {
            return null;
        }

        var owner = await GetEligibleOwnerAsync(request.OwnerId, cancellationToken);
        if (owner is null)
        {
            return null;
        }

        organisation.Name = request.Name.Trim();
        organisation.OwnerId = owner.Id;
        await dbContext.SaveChangesAsync(cancellationToken);
        return ToResponse(organisation);
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var organisation = await dbContext.Organisations.FindAsync([id], cancellationToken);
        if (organisation is null)
        {
            return false;
        }

        dbContext.Organisations.Remove(organisation);
        await dbContext.SaveChangesAsync(cancellationToken);
        return true;
    }

    private async Task<User?> GetEligibleOwnerAsync(Guid ownerId, CancellationToken cancellationToken)
    {
        var owner = await dbContext.Users
            .FirstOrDefaultAsync(user => user.Id == ownerId, cancellationToken);
        if (owner is not null && !owner.IsOwner)
        {
            throw new ApiConflictException("The selected user is not an organisation owner.");
        }

        return owner;
    }

    private static OrganisationResponse ToResponse(Organisation organisation) =>
        new(organisation.Id, organisation.Name, organisation.OwnerId);
}
