// © ENG.YSWEF — 170477919+yswef@users.noreply.github.com
using System.Windows;
using Application = System.Windows.Application;

namespace YApex.UI;

public partial class App : Application
{
    protected override void OnStartup(StartupEventArgs e)
    {
        base.OnStartup(e);
        var window = new PreviewWindow();
        MainWindow = window;
        window.Show();
    }
}
