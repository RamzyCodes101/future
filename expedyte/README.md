# Expedyte Nova homepage (UK football academies)

- `index.html`: the whole page, no build step
- `images/`: photos used on the page
- `contact.php`: emails the enquiry form to hello@expedytenova.com

## Going live on Bluehost
1. In File Manager, open the site's folder (usually `public_html`) and download a backup of what is there.
2. Upload `index.html`, `contact.php` and the `images` folder, replacing the old `index.html`.
3. Send a test enquiry and check it arrives, including the spam folder.

The form needs PHP 8 or newer with `mail()`. It will not send on static hosts such as Vercel.
If sending fails, visitors are told so and offered a pre-filled email.
