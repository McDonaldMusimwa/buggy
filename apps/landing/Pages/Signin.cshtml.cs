using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace Platform.Landing.Pages
{
    public class SigninModel : PageModel
    {
        public IActionResult OnGet() => Redirect("/app/");
    }
}
