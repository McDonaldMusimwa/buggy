using Microsoft.AspNetCore.Mvc;

namespace Platform.Api.Controllers;

[ApiController]
public sealed class AuthController : ControllerBase
{
    [HttpPost("/signin")]
    public IActionResult SignIn() => Ok(new { status = "ok" });

    [HttpPost("/signup")]
    public IActionResult SignUp() => Ok(new { status = "ok" });

    [HttpPost("/signout")]
    public IActionResult SignOutUser() => Ok(new { status = "ok" });

    [HttpPost("/forgot-password")]
    public IActionResult ForgotPassword() => Ok(new { status = "ok" });

    [HttpPost("/reset-password")]
    public IActionResult ResetPassword() => Ok(new { status = "ok" });

    [HttpPost("/change-password")]
    public IActionResult ChangePassword() => Ok(new { status = "ok" });
}
