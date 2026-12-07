namespace Platform.Api.Services;

public sealed class ApiConflictException(string message, Exception? innerException = null)
    : Exception(message, innerException)
{
}
