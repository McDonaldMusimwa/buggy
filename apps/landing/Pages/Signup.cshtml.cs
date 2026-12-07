using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace Platform.Landing.Pages
{
    public class SignupModel : PageModel
    {
        public IActionResult OnGet() => Redirect("/app/signup");
    }
}
