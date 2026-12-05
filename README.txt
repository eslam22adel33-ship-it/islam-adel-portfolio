ISLAM ADEL PORTFOLIO - UPLOAD GUIDE

1. Upload the CONTENTS of this folder (not the folder itself) to your host's
   public folder (usually public_html or www). index.html must sit at the top level.
2. Make sure the hidden file .htaccess is uploaded too (enable "show hidden files"
   in your file manager). It is only needed on Apache hosts. On Netlify, Vercel or
   GitHub Pages you can skip it.
3. Open your domain and check that the logo and styles load.

ADD YOUR LINKS
Open js/main.js and fill in the LINKS object at the top (email, LinkedIn, GitHub,
CV, project code and demo links). Empty values keep the matching button disabled.

CV FILE
Put your CV PDF in the assets folder (for example assets/Islam-Adel-CV.pdf),
then set cv:"assets/Islam-Adel-CV.pdf" in js/main.js.

FOLDER STRUCTURE
index.html      main page
404.html        error page
css/style.css   all styling
js/main.js      links, menu, scroll effects
assets/         logo and icons
robots.txt      search engine rules
.htaccess       Apache cache and error settings
