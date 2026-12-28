using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using HtmlAgilityPack;
using Markdig;
using Markdig.Extensions.AutoIdentifiers;
using Xunit;

public class LinkTests
{
    [Theory]
    [InlineData("../Moved.md", false)]
    [InlineData("../moved.md#old", false)]
    [InlineData("../moved.md?view=1#new", true)]
    [InlineData("../%C3%B6.html", true)]
    [InlineData("../../moved.md", false)]
    public void ResolvesTargetsRelativeToSource(string link, bool expected)
    {
        var files = new Dictionary<string, HashSet<string>> { ["moved.md"] = ["new"], ["ö.html"] = [] };
        Assert.Equal(expected, Exists(files, "notes/index.md", link));
    }

    static bool Exists(Dictionary<string, HashSet<string>> files, string source, string link)
    {
        var parts = link.Split('#', 2);
        var path = Uri.UnescapeDataString(parts[0].Split('?')[0]);
        var segments = source.Split('/').ToList();
        if (path.StartsWith('/')) segments.Clear();
        else if (path.Length > 0) segments.RemoveAt(segments.Count - 1);

        foreach (var segment in path.Split('/'))
        {
            if (segment is "" or ".") continue;
            if (segment != "..") segments.Add(segment);
            else if (segments.Count == 0) return false;
            else segments.RemoveAt(segments.Count - 1);
        }

        var target = string.Join('/', segments);
        if (!files.TryGetValue(target, out var ids))
            return parts.Length == 1 && (target == "" || files.Keys.Any(f => f.StartsWith(target + "/", StringComparison.Ordinal)));

        return parts.Length == 1 || parts[1] == "" || ids.Contains(Uri.UnescapeDataString(parts[1]));
    }

    static readonly string Root = Path.GetFullPath("../../../../../", AppContext.BaseDirectory);
    static readonly string Site = Path.Combine(Root, "docs", "_site");

    static string[] RepositoryFiles()
    {
        using var git = Process.Start(new ProcessStartInfo("git", "ls-files -co -z --exclude-standard")
        {
            WorkingDirectory = Root,
            RedirectStandardOutput = true,
            StandardOutputEncoding = Encoding.UTF8
        })!;
        var output = git.StandardOutput.ReadToEnd();
        git.WaitForExit();
        Assert.Equal(0, git.ExitCode);
        return output.Split('\0', StringSplitOptions.RemoveEmptyEntries)
            .Where(file => File.Exists(Path.Combine(Root, file))).ToArray();
    }

    static IEnumerable<string> SiteFiles()
    {
        // Old HTML can survive an incremental build. Only accept current manifest entries.
        using var manifest = JsonDocument.Parse(File.ReadAllText(Path.Combine(Site, "manifest.json")));
        foreach (var entry in manifest.RootElement.GetProperty("files").EnumerateArray())
            foreach (var output in entry.GetProperty("output").EnumerateObject())
                yield return output.Value.GetProperty("relative_path").GetString()!;

        foreach (var asset in Directory.EnumerateFiles(Path.Combine(Site, "public"), "*", SearchOption.AllDirectories))
            yield return Path.GetRelativePath(Site, asset).Replace('\\', '/');
        yield return "favicon.ico";
        yield return "logo.svg";
    }

    static IEnumerable<string> Navigation(JsonElement node)
    {
        if (!node.TryGetProperty("items", out var items)) yield break;
        foreach (var item in items.EnumerateArray())
        {
            foreach (var key in new[] { "href", "topicHref", "tocHref" })
                if (item.TryGetProperty(key, out var value)) yield return value.GetString()!;
            foreach (var link in Navigation(item)) yield return link;
        }
    }

    [Theory]
    [InlineData(true)]
    [InlineData(false)]
    public async Task CheckLinks(bool generatedSite)
    {
        var root = generatedSite ? Site : Root;
        var files = (generatedSite ? SiteFiles() : RepositoryFiles()).Distinct()
            .ToDictionary(file => file, _ => new HashSet<string>());
        var pipeline = new MarkdownPipelineBuilder().UseAutoIdentifiers(AutoIdentifierOptions.GitHub)
            .UseAdvancedExtensions().Build();
        var links = new HashSet<(string Source, string Link)>();
        foreach (var (file, ids) in files)
        {
            var path = Path.Combine(root, file);
            Assert.True(File.Exists(path), $"Missing file: {file}");
            if (generatedSite && Path.GetFileName(file) == "toc.json")
            {
                using var toc = JsonDocument.Parse(File.ReadAllText(path));
                foreach (var link in Navigation(toc.RootElement)) links.Add((file, link));
            }
            var markdown = file.EndsWith(".md", StringComparison.OrdinalIgnoreCase);
            if (!markdown && !file.EndsWith(".html", StringComparison.OrdinalIgnoreCase)) continue;
            var raw = File.ReadAllText(path);
            var doc = new HtmlDocument();
            doc.LoadHtml(markdown ? Markdown.ToHtml(raw, pipeline) : raw);
            foreach (var node in doc.DocumentNode.Descendants())
            {
                if (node.Id.Length > 0) ids.Add(node.Id);
                if (!generatedSite && !markdown) continue;
                foreach (var attr in node.Attributes.Where(a => a.Name is "href" or "src"))
                    links.Add((file, WebUtility.HtmlDecode(attr.Value)));
            }
        }

        Assert.NotEmpty(links);
        var errors = new List<string>();
        var checkedUrls = new Dictionary<string, string?>();
        using var client = new HttpClient { Timeout = TimeSpan.FromSeconds(15) };
        foreach (var (source, link) in links)
        {
            if (Uri.TryCreate(link, UriKind.Absolute, out var url) && !url.IsFile)
            {
                if (url.Scheme is not ("http" or "https")) continue;
                var flag = url.IsLoopback ? "CHECK_PREVIEWS" : "CHECK_EXTERNAL";
                if (Environment.GetEnvironmentVariable(flag) != "1") continue;
                if (!checkedUrls.ContainsKey(link))
                {
                    try
                    {
                        using var response = await client.GetAsync(url, HttpCompletionOption.ResponseHeadersRead);
                        checkedUrls[link] = response.IsSuccessStatusCode ? null : response.StatusCode.ToString();
                    }
                    catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException)
                    {
                        checkedUrls[link] = ex.Message;
                    }
                }
                if (checkedUrls[link] is string reason) errors.Add($"{source} -> {link} ({reason})");
            }
            else if (!Exists(files, source, link)) errors.Add($"{source} -> {link}");
        }
        Assert.True(errors.Count == 0, string.Join(Environment.NewLine, errors));
    }
}
