# Google Direct Links

When you copy a Google search result link, you get the destination URL.
The link keeps its query parameters and any link to a section of the page.

![Example of a Google redirect and the destination URL you get when you copy the link](images/example.png)

## How to use

1. Search for something on Google.
2. Right-click a result title.
3. In Chrome, select **Copy link address**. In Firefox, select **Copy Link**.
4. Paste the link where you want to share it.

## Settings

There are no settings.

## Where it runs and what it can access

The script runs on Google Search results at `https://www.google.com/search`
and `https://www.google.com.br/search`. It skips embedded frames. It can read
and change the link you right-click. It needs no special permissions.
Your browser handles the clipboard.

## Limitations

The script recognizes Google `/url` links with an HTTP or HTTPS destination
in the `url` or `q` parameter. It leaves other redirect formats alone.
If you open the result from the same menu, the browser uses the direct link
too. The destination site can still redirect you.

## Privacy

The script stores nothing and makes no network requests.

[Changelog](https://github.com/yyyyyyyan/userscripts/blob/main/scripts/google-direct-links/CHANGELOG.md)
· [Get help](https://github.com/yyyyyyyan/userscripts/issues)
