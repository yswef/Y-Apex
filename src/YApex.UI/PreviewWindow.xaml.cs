// © ENG.YSWEF — 170477919+yswef@users.noreply.github.com
using System.IO;
using System.Windows;
using Microsoft.Web.WebView2.Core;

namespace YApex.UI;

// This host deliberately exposes no privileged service or authentication bridge.
public partial class PreviewWindow : Window
{
    private const string Origin = "https://y-apex.local";
    private const string Policy = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
    private static readonly IReadOnlyDictionary<string, string> Assets = new Dictionary<string, string>(StringComparer.Ordinal)
    {
        ["/index.html"] = "text/html; charset=utf-8",
        ["/icon.png"] = "image/png",
        ["/style.css"] = "text/css; charset=utf-8",
        ["/app.mjs"] = "text/javascript; charset=utf-8",
        ["/data.mjs"] = "text/javascript; charset=utf-8"
    };

    public PreviewWindow() => InitializeComponent();

    private async void Window_Loaded(object sender, RoutedEventArgs e)
    {
        try
        {
            var profile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "YSWEF", "Y-Apex", "WebView2");
            var environment = await CoreWebView2Environment.CreateAsync(userDataFolder: profile);
            await Browser.EnsureCoreWebView2Async(environment);
            var core = Browser.CoreWebView2;
            core.Settings.AreDefaultContextMenusEnabled = false;
            core.Settings.AreDevToolsEnabled = false;
            core.Settings.IsWebMessageEnabled = false;
            core.NavigationStarting += (_, args) =>
            {
                if (!Uri.TryCreate(args.Uri, UriKind.Absolute, out var uri) ||
                    uri.Scheme != Uri.UriSchemeHttps || uri.Host != "y-apex.local" || !uri.IsDefaultPort ||
                    uri.AbsolutePath != "/index.html" || !string.IsNullOrEmpty(uri.Query))
                {
                    args.Cancel = true;
                }
            };
            core.NewWindowRequested += (_, args) => args.Handled = true;
            core.PermissionRequested += (_, args) => args.State = CoreWebView2PermissionState.Deny;
            core.DownloadStarting += (_, args) => args.Cancel = true;
            core.AddWebResourceRequestedFilter(Origin + "/*", CoreWebView2WebResourceContext.All, CoreWebView2WebResourceRequestSourceKinds.Document);
            core.WebResourceRequested += ServeAsset;
            Browser.Visibility = Visibility.Visible;
            StatusText.Visibility = Visibility.Collapsed;
            core.Navigate(Origin + "/index.html");
        }
        catch (Exception exception) when (exception is WebView2RuntimeNotFoundException or IOException or UnauthorizedAccessException or InvalidOperationException or System.Runtime.InteropServices.COMException)
        {
            StatusText.Text = "تعذر تشغيل المعاينة. تأكد من تثبيت Microsoft Edge WebView2 Runtime وإعادة تشغيل التطبيق. لم تُفتح الخدمة أو تُغيّر إعدادات الجهاز.";
        }
    }

    private void ServeAsset(object? sender, CoreWebView2WebResourceRequestedEventArgs args)
    {
        if (!Uri.TryCreate(args.Request.Uri, UriKind.Absolute, out var uri) ||
            uri.Scheme != Uri.UriSchemeHttps || uri.Host != "y-apex.local" || !uri.IsDefaultPort ||
            !string.IsNullOrEmpty(uri.Query) || args.Request.Method != "GET" ||
            !Assets.TryGetValue(uri.AbsolutePath, out var contentType))
        {
            args.Response = Browser.CoreWebView2.Environment.CreateWebResourceResponse(null, 404, "Not Found", "Cache-Control: no-store");
            return;
        }

        try
        {
            var path = Path.Combine(AppContext.BaseDirectory, "web", uri.AbsolutePath.TrimStart('/'));
            var stream = new MemoryStream(File.ReadAllBytes(path), writable: false);
            var headers = $"Content-Type: {contentType}\r\nContent-Security-Policy: {Policy}\r\nX-Content-Type-Options: nosniff\r\nCache-Control: no-store";
            args.Response = Browser.CoreWebView2.Environment.CreateWebResourceResponse(stream, 200, "OK", headers);
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException)
        {
            args.Response = Browser.CoreWebView2.Environment.CreateWebResourceResponse(null, 404, "Not Found", "Cache-Control: no-store");
        }
    }

    private void Window_Closed(object? sender, EventArgs e) => Browser.Dispose();
}
