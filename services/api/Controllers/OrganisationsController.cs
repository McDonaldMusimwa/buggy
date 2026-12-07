using Microsoft.AspNetCore.Mvc;
using Platform.Api.Contracts.Organisations;
using Platform.Api.Services;

namespace Platform.Api.Controllers;

[ApiController]
[Route("api/organisations")]
public sealed class OrganisationsController(IOrganisationService organisationService) : ControllerBase
{
    /// <summary>Returns all organisations and their owner IDs.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<OrganisationResponse>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<OrganisationResponse>>> GetAll(
        CancellationToken cancellationToken)
    {
        return Ok(await organisationService.GetAllAsync(cancellationToken));
    }

    /// <summary>Returns an organisation by ID.</summary>
    [HttpGet("{id:guid}")]
    [ProducesResponseType(typeof(OrganisationResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<OrganisationResponse>> GetById(
        Guid id,
        CancellationToken cancellationToken)
    {
        var organisation = await organisationService.GetByIdAsync(id, cancellationToken);
        return organisation is null ? NotFound() : Ok(organisation);
    }

    /// <summary>Creates an organisation owned by a user with owner status enabled.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(OrganisationResponse), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<OrganisationResponse>> Create(
        CreateOrganisationRequest request,
        CancellationToken cancellationToken)
    {
        var organisation = await organisationService.CreateAsync(request, cancellationToken);
        return organisation is null
            ? NotFound()
            : CreatedAtAction(nameof(GetById), new { id = organisation.Id }, organisation);
    }

    /// <summary>Updates an organisation's name and owner.</summary>
    [HttpPut("{id:guid}")]
    [ProducesResponseType(typeof(OrganisationResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<OrganisationResponse>> Update(
        Guid id,
        UpdateOrganisationRequest request,
        CancellationToken cancellationToken)
    {
        var organisation = await organisationService.UpdateAsync(id, request, cancellationToken);
        return organisation is null ? NotFound() : Ok(organisation);
    }

    /// <summary>Deletes an organisation.</summary>
    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        var deleted = await organisationService.DeleteAsync(id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }
}
