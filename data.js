/* ============================================================
   data.js — ALL educational content lives here.
   Edit this one file to add lessons or dictionary terms.
   American English throughout the prose.
   The site works fully offline: no external links, no CDN.
   ============================================================ */

const LESSONS = [
  /* ================= HTML — Beginner ================= */
  {
    id: "html-b1", lang: "HTML", level: "Beginner", title: "What is HTML? Your first page",
    explanation: "HTML is the skeleton of every web page. It doesn't do math or move things — it labels pieces of text so the browser knows what they are: a heading, a paragraph, a button. You wrap content in TAGS, written like <tag> ... </tag>, and the browser displays each labeled piece sensibly by default.",
    concepts: ["Tags open and close: <p> ... </p>", "Indentation (spaces at the start of a line) is just for humans reading the code", "Most pages follow the same skeleton: doctype, html, head, body"],
    code: `<!DOCTYPE html>            <!-- Tells the browser: this is a modern web page -->
<html>
  <head>
    <title>My First Page</title>  <!-- Words shown in the browser tab -->
  </head>
  <body>
    <!-- Everything visible goes inside <body> -->
    <h1>Hello, world!</h1>        <!-- A big heading -->
    <p>I just built my first web page.</p>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, world!</h1>
    <p>I just built my first web page.</p>
  </body>
</html>`,
    challenge: "Change the heading text to your name, and add a second paragraph underneath it. Watch the preview update as you type.",
    hint: "A paragraph looks like: <p>Some words here.</p>"
  },
  {
    id: "html-b2", lang: "HTML", level: "Beginner", title: "Headings, links, and images",
    explanation: "Headings run from <h1> (biggest, ideally once per page) down to <h6> (smallest). Links use <a> with an href attribute — extra information inside the opening tag that says WHERE to go. Images use <img> with src (the picture's address) and alt (a text description, important for screen readers).",
    concepts: ["Attributes live inside the opening tag: <a href=\"...\">", "<img> is self-closing — it needs no </img>", "alt text describes the image for people who cannot see it"],
    code: `<!DOCTYPE html>
<html>
  <body>
    <h1>My Favorite Things</h1>
    <h2>Food</h2>
    <p>I love trying new recipes on weekends.</p>

    <!-- A link: href says where to go -->
    <p>Visit <a href="https://example.com">example.com</a> to learn more.</p>

    <!-- An image: src = picture address, alt = description -->
    <img src="https://picsum.photos/300/180" alt="A random scenic photo" width="300">
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body>
    <h1>My Favorite Things</h1>
    <h2>Food</h2>
    <p>I love trying new recipes on weekends.</p>
    <p>Visit <a href="https://example.com">example.com</a> to learn more.</p>
    <img src="https://picsum.photos/300/180" alt="A random scenic photo" width="300">
  </body>
</html>`,
    challenge: "Add an <h2> section about a hobby, with one paragraph under it. Then change the link text so it doesn't simply repeat the web address.",
    hint: "The word between <a ...> and </a> is what the visitor clicks."
  },
  {
    id: "html-b3", lang: "HTML", level: "Beginner", title: "Lists and buttons",
    explanation: "Lists come in two varieties: <ul> for bullet points and <ol> for numbered steps, with each item wrapped in <li>. Buttons use <button> — alone they merely look clickable; JavaScript (coming soon!) is what makes them DO something. Good HTML describes meaning, not appearance.",
    concepts: ["<ul> = unordered list (bullets), <ol> = ordered list (1, 2, 3)", "Every item in a list is an <li>", "<button> labels an action: Save, Go, Start"],
    code: `<!DOCTYPE html>
<html>
  <body>
    <h1>How to make a cup of tea</h1>

    <!-- Numbered steps -->
    <ol>
      <li>Boil the kettle</li>
      <li>Pour water over the tea bag</li>
      <li>Wait 3 minutes, then remove the bag</li>
    </ol>

    <!-- Bullet list -->
    <h2>Shopping list</h2>
    <ul>
      <li>Tea bags</li>
      <li>Milk</li>
      <li>Biscuits</li>
    </ul>

    <button>Start brewing</button>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body>
    <h1>How to make a cup of tea</h1>
    <ol>
      <li>Boil the kettle</li>
      <li>Pour water over the tea bag</li>
      <li>Wait 3 minutes, then remove the bag</li>
    </ol>
    <ul>
      <li>Tea bags</li>
      <li>Milk</li>
      <li>Biscuits</li>
    </ul>
    <button>Start brewing</button>
  </body>
</html>`,
    challenge: "Turn the page into your own recipe or morning routine: a numbered list of steps and a bullet list of things you need.",
    hint: "Copy an existing <li>...</li> line and change the words inside."
  },

  /* ================= HTML — Intermediate ================= */
  {
    id: "html-i1", lang: "HTML", level: "Intermediate", title: "Forms: collecting input from visitors",
    explanation: "Forms are how websites collect information: names, messages, search boxes. A <form> wraps the controls; <label> describes each one (clicking the label focuses its field — great for accessibility); <input> holds typed values, with a type such as text, email, or password; <textarea> allows longer messages. The name attribute tells the server what each answer is called.",
    concepts: ["Every input needs a <label> matched by for/id", "type=\"email\" gets free validation from the browser", "The name attribute is the key the server receives"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1>Contact us</h1>
    <form>
      <!-- A label linked to its input by for/id -->
      <label for="name">Your name</label><br>
      <input id="name" name="name" type="text" placeholder="e.g. Alex Morgan"><br><br>

      <label for="email">Email address</label><br>
      <input id="email" name="email" type="email" placeholder="you@example.com"><br><br>

      <label for="topic">I'm interested in</label><br>
      <select id="topic" name="topic">
        <option>Lessons</option>
        <option>Mentoring</option>
        <option>Something else</option>
      </select><br><br>

      <label for="msg">Your message</label><br>
      <textarea id="msg" name="message" rows="4" cols="32"></textarea><br><br>

      <button type="submit">Send message</button>
    </form>
    <p style="color:#64748b">Try submitting with an invalid email — the browser complains for free.</p>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1>Contact us</h1>
    <form>
      <label for="name">Your name</label><br>
      <input id="name" name="name" type="text" placeholder="e.g. Alex Morgan"><br><br>
      <label for="email">Email address</label><br>
      <input id="email" name="email" type="email" placeholder="you@example.com"><br><br>
      <label for="topic">I'm interested in</label><br>
      <select id="topic" name="topic">
        <option>Lessons</option><option>Mentoring</option><option>Something else</option>
      </select><br><br>
      <label for="msg">Your message</label><br>
      <textarea id="msg" name="message" rows="4" cols="32"></textarea><br><br>
      <button type="submit">Send message</button>
    </form>
  </body>
</html>`,
    challenge: "Add a checkbox labeled “Email me updates”, and make the name field required so empty submissions are blocked.",
    hint: "required is a boolean attribute — just writing the word switches it on: <input ... required>."
  },
  {
    id: "html-i2", lang: "HTML", level: "Intermediate", title: "Tables and semantic landmarks",
    explanation: "Tables use <table> for rows (<tr>) of cells (<td>), with <th> for header cells. But the bigger idea here is SEMANTIC HTML: tags like <header>, <nav>, <main>, <section>, <article> and <footer> describe what each region MEANS. Search engines and screen readers love them, and your code becomes much easier to navigate.",
    concepts: ["<th> = header cell (bold, centered by default); <td> = data cell", "<main> should appear once per page and holds the unique content", "Semantic tags replace piles of anonymous <div>s"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <header>
      <h1>Class Timetable</h1>
      <nav><a href="#">This week</a> · <a href="#">Next week</a></nav>
    </header>
    <main>
      <table border="1" style="border-collapse: collapse;">
        <tr><th>Day</th><th>Time</th><th>Lesson</th></tr>
        <tr><td>Monday</td><td>10:00</td><td>HTML basics</td></tr>
        <tr><td>Wednesday</td><td>10:00</td><td>CSS colors</td></tr>
        <tr><td>Friday</td><td>14:00</td><td>Python loops</td></tr>
      </table>
    </main>
    <footer style="margin-top:16px;color:#64748b">
      <p>CodeSprout Timetable — all lessons free.</p>
    </footer>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <header>
      <h1>Class Timetable</h1>
      <nav><a href="#">This week</a> · <a href="#">Next week</a></nav>
    </header>
    <main>
      <table border="1" style="border-collapse: collapse;">
        <tr><th>Day</th><th>Time</th><th>Lesson</th></tr>
        <tr><td>Monday</td><td>10:00</td><td>HTML basics</td></tr>
        <tr><td>Wednesday</td><td>10:00</td><td>CSS colors</td></tr>
        <tr><td>Friday</td><td>14:00</td><td>Python loops</td></tr>
      </table>
    </main>
    <footer style="margin-top:16px;color:#64748b"><p>CodeSprout Timetable — all lessons free.</p></footer>
  </body>
</html>`,
    challenge: "Wrap the table in a <section> with a heading above it, and add a Saturday row. Notice how the landmarks make the page structure obvious.",
    hint: "A row is one <tr>...</tr> with three cells inside it."
  },
  {
    id: "html-i3", lang: "HTML", level: "Intermediate", title: "Metadata and accessibility essentials",
    explanation: "The <head> is the control panel of the page: <meta charset> so accented characters display correctly, the viewport meta so phones scale pages sensibly, <title> for the tab and search engines, and a meta description for search results. Accessibility basics — alt text, labels, real headings in order, and sensible link text — are not extras; they are how many visitors experience your page.",
    concepts: ["<meta charset=\"utf-8\"> prevents garbled characters", "The viewport meta makes pages behave on phones", "Link text should make sense alone: “our prices”, not “click here”"],
    code: `<!DOCTYPE html>
<html lang="en-US">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Free beginner coding lessons that work offline.">
    <title>CodeSprout — Learn to Code</title>
  </head>
  <body style="font-family: sans-serif; padding: 20px; max-width: 560px;">
    <h1>Welcome to CodeSprout</h1>
    <p>Short, friendly lessons in HTML, CSS, JavaScript and Python.</p>
    <!-- Good link text describes the destination on its own -->
    <p>Start with <a href="#">the HTML beginner lessons</a>.</p>
    <!-- Meaningful alt text -->
    <img src="https://picsum.photos/480/260" alt="Sunlight over green hills, used as a decorative banner" width="480">
    <p style="color:#64748b">Resize this preview narrow — the viewport meta keeps the layout sane on small screens.</p>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html lang="en-US">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Free beginner coding lessons that work offline.">
    <title>CodeSprout — Learn to Code</title>
  </head>
  <body style="font-family: sans-serif; padding: 20px; max-width: 560px;">
    <h1>Welcome to CodeSprout</h1>
    <p>Short, friendly lessons in HTML, CSS, JavaScript and Python.</p>
    <p>Start with <a href="#">the HTML beginner lessons</a>.</p>
    <img src="https://picsum.photos/480/260" alt="Sunlight over green hills, used as a decorative banner" width="480">
  </body>
</html>`,
    challenge: "Break the page on purpose: remove the viewport meta and see nothing change here in the desktop-size preview (then add it back). Change the title and check the preview tab text in your browser's real tab bar when you open the file locally.",
    hint: "The title lives in <head>, not <body> — it's the page's name tag, not visible content."
  },

  /* ================= HTML — Advanced ================= */
  {
    id: "html-a1", lang: "HTML", level: "Advanced", title: "Canvas and SVG: drawing with code",
    explanation: "HTML can draw, not just write. SVG describes shapes with vector math in markup — crisp at any size and styleable with CSS. Canvas is a bitmap you paint on with JavaScript. Choose SVG for logos and icons (static, semantic), Canvas for games and charts (thousands of moving pixels). This example does both: an SVG badge and a canvas that JavaScript draws on.",
    concepts: ["SVG elements: <circle>, <rect>, <text> with x/y coordinates", "Canvas needs JavaScript (getContext('2d')) to draw anything", "SVG scales cleanly; canvas pixels blur when enlarged"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1>Drawing with code</h1>

    <!-- SVG: vector shapes described in markup -->
    <svg width="260" height="120" role="img" aria-label="A sunrise over hills">
      <circle cx="200" cy="45" r="26" fill="#f59e0b"></circle>
      <rect x="0" y="70" width="260" height="50" fill="#bbf7d0"></rect>
      <text x="10" y="100" font-size="16" fill="#14532d">SVG hills</text>
    </svg>

    <!-- Canvas: a blank bitmap JavaScript paints on -->
    <canvas id="art" width="260" height="120" style="border:1px solid #cbd5e1"></canvas>

    <script>
      const ctx = document.getElementById("art").getContext("2d");
      ctx.fillStyle = "#0ea5e9";          // blue sky
      ctx.fillRect(0, 0, 260, 120);
      ctx.fillStyle = "#fde68a";          // a sun
      ctx.beginPath();
      ctx.arc(60, 45, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#166534";          // hills
      ctx.fillRect(0, 85, 260, 35);
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1>Drawing with code</h1>
    <svg width="260" height="120" role="img" aria-label="A sunrise over hills">
      <circle cx="200" cy="45" r="26" fill="#f59e0b"></circle>
      <rect x="0" y="70" width="260" height="50" fill="#bbf7d0"></rect>
      <text x="10" y="100" font-size="16" fill="#14532d">SVG hills</text>
    </svg>
    <canvas id="art" width="260" height="120" style="border:1px solid #cbd5e1"></canvas>
    <script>
      const ctx = document.getElementById("art").getContext("2d");
      ctx.fillStyle = "#0ea5e9";
      ctx.fillRect(0, 0, 260, 120);
      ctx.fillStyle = "#fde68a";
      ctx.beginPath(); ctx.arc(60, 45, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#166534";
      ctx.fillRect(0, 85, 260, 35);
    </script>
  </body>
</html>`,
    challenge: "Move the SVG sun to the left and make it bigger (increase r). Then change the canvas sun's color and position, and add a second circle as a cloud.",
    hint: "Canvas uses a coordinate grid from the top-left corner: bigger x = further right, bigger y = further down."
  },
  {
    id: "html-a2", lang: "HTML", level: "Advanced", title: "Web storage, templates, and details",
    explanation: "Pages can remember things between visits using localStorage — a small key-value store in the browser (this very site uses it for your progress and API key). The <template> element holds reusable markup that stays invisible until JavaScript clones it. And <details>/<summary> gives you a working accordion with zero JavaScript.",
    concepts: ["localStorage.setItem(key, value) persists across visits; values are strings", "<template> content is inert until cloned with .content.cloneNode(true)", "<details> + <summary> = a native expandable section"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; max-width: 480px;">
    <h1>Remembering you</h1>
    <p>Type your name and press Save — then refresh the page.</p>
    <input id="name" placeholder="Your name">
    <button id="save">Save</button>
    <p id="hello"></p>

    <!-- A template: reusable markup, hidden until cloned -->
    <template id="cardTpl">
      <article style="border:1px solid #cbd5e1;border-radius:10px;padding:12px;margin-top:10px">
        <strong>A cloned card</strong>
        <p>Made from a template by JavaScript.</p>
      </article>
    </template>
    <div id="cards"></div>

    <!-- No-JavaScript accordion -->
    <details style="margin-top:16px">
      <summary>Click to expand (no JS needed)</summary>
      <p>Native HTML toggles this open and closed.</p>
    </details>

    <script>
      const input = document.getElementById("name");
      const hello = document.getElementById("hello");
      const saved = localStorage.getItem("visitorName");
      if (saved) { hello.textContent = "Welcome back, " + saved + "!"; input.value = saved; }

      document.getElementById("save").addEventListener("click", () => {
        localStorage.setItem("visitorName", input.value);
        hello.textContent = "Saved — welcome, " + input.value + "!";
      });

      const clone = document.getElementById("cardTpl").content.cloneNode(true);
      document.getElementById("cards").appendChild(clone);
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; max-width: 480px;">
    <h1>Remembering you</h1>
    <p>Type your name and press Save — then refresh the page.</p>
    <input id="name" placeholder="Your name">
    <button id="save">Save</button>
    <p id="hello"></p>
    <template id="cardTpl">
      <article style="border:1px solid #cbd5e1;border-radius:10px;padding:12px;margin-top:10px">
        <strong>A cloned card</strong><p>Made from a template by JavaScript.</p>
      </article>
    </template>
    <div id="cards"></div>
    <details style="margin-top:16px">
      <summary>Click to expand (no JS needed)</summary>
      <p>Native HTML toggles this open and closed.</p>
    </details>
    <script>
      const input = document.getElementById("name");
      const hello = document.getElementById("hello");
      const saved = localStorage.getItem("visitorName");
      if (saved) { hello.textContent = "Welcome back, " + saved + "!"; input.value = saved; }
      document.getElementById("save").addEventListener("click", () => {
        localStorage.setItem("visitorName", input.value);
        hello.textContent = "Saved — welcome, " + input.value + "!";
      });
      const clone = document.getElementById("cardTpl").content.cloneNode(true);
      document.getElementById("cards").appendChild(clone);
    </script>
  </body>
</html>`,
    challenge: "Clone the template card twice more (call appendChild twice with fresh clones), and add a second <details> block with your own question and answer.",
    hint: "Each clone needs its own cloneNode(true) call — you can't append the same node twice."
  },
  {
    id: "html-a3", lang: "HTML", level: "Advanced", title: "Video, audio, and structured data",
    explanation: "Modern HTML pages can embed media natively: <video> and <audio> with controls, captions tracks for accessibility, and multiple <source> files so every browser finds a format it can play. JSON-LD structured data (a <script type=\"application/ld+json\"> block) helps search engines understand what your organization or article is about — invisible to visitors, valuable to crawlers.",
    concepts: ["Provide captions with <track kind=\"captions\"> for accessibility", "controls=\"\" gives free play/pause UI", "JSON-LD describes your content to search engines in a standard format"],
    code: `<!DOCTYPE html>
<html lang="en-US">
  <head>
    <title>Media & Metadata</title>
    <!-- Structured data: invisible, but search engines read it -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "CodeSprout Beginner Coding",
      "description": "Friendly offline lessons in HTML, CSS, JavaScript and Python."
    }
    </script>
  </head>
  <body style="font-family: sans-serif; padding: 20px; max-width: 560px;">
    <h1>Video, properly</h1>
    <video controls width="480" poster="https://picsum.photos/480/270">
      <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4">
      <track kind="captions" srclang="en-US" label="English" src="">
      Your browser cannot play this video — the poster above is a still frame.
    </video>
    <p>Captions, a poster frame, and a fallback message make media robust for everyone.</p>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html lang="en-US">
  <head>
    <title>Media & Metadata</title>
    <script type="application/ld+json">
    { "@context": "https://schema.org", "@type": "Course", "name": "CodeSprout Beginner Coding", "description": "Friendly offline lessons in HTML, CSS, JavaScript and Python." }
    </script>
  </head>
  <body style="font-family: sans-serif; padding: 20px; max-width: 560px;">
    <h1>Video, properly</h1>
    <video controls width="480" poster="https://picsum.photos/480/270">
      <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4">
      Your browser cannot play this video — the poster above is a still frame.
    </video>
    <p>Captions, a poster frame, and a fallback message make media robust for everyone.</p>
  </body>
</html>`,
    challenge: "Edit the JSON-LD: change the course name and description. Then remove the poster attribute and notice what the video area looks like before playback.",
    hint: "JSON needs double quotes around keys and string values, and commas between properties."
  },

  /* ================= CSS — Beginner ================= */
  {
    id: "css-b1", lang: "CSS", level: "Beginner", title: "Color and text with CSS",
    explanation: "CSS is the styling layer: colors, sizes, spacing. The pattern is SELECTOR { property: value; }. You choose an element (like p for paragraphs) and set properties on it. Put CSS in a <style> box in the head while learning — later you'll move it to its own .css file. Try changing colors and font sizes in the playground.",
    concepts: ["Selector = who to style; property: value = how", "color changes text color; background-color changes the box behind it", "font-size controls text size — try px, or the relative rem"],
    code: `<!DOCTYPE html>
<html>
  <head>
    <style>
      /* Everything inside <style> is CSS */
      body {
        font-family: sans-serif;
        background-color: #eef4ff;   /* pale blue page */
        padding: 20px;
      }
      h1 {
        color: #1d4ed8;              /* blue heading text */
        font-size: 32px;
      }
      p {
        color: #334155;              /* soft dark gray text */
        font-size: 17px;
        line-height: 1.6;            /* space between lines */
      }
    </style>
  </head>
  <body>
    <h1>A styled page</h1>
    <p>Same HTML as before — but now it looks designed.</p>
    <p>Change the hex colors above and watch this page change instantly.</p>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background-color: #eef4ff; padding: 20px; }
      h1 { color: #1d4ed8; font-size: 32px; }
      p { color: #334155; font-size: 17px; line-height: 1.6; }
    </style>
  </head>
  <body>
    <h1>A styled page</h1>
    <p>Same HTML as before — but now it looks designed.</p>
    <p>Change the hex colors above and watch this page change instantly.</p>
  </body>
</html>`,
    challenge: "Pick a color scheme you like: change the page background, heading color, and make the heading 40px. Bonus: center the heading with text-align: center.",
    hint: "Hex colors look like #1d4ed8 — a few to remember: #ff0000 is red, #000000 is black, #ffffff is white."
  },
  {
    id: "css-b2", lang: "CSS", level: "Beginner", title: "The box model: spacing like a pro",
    explanation: "Every element on a page lives in a rectangle — its BOX. From the inside out: content, then padding (space inside the box), then border, then margin (space outside the box). Once you see boxes, layout stops being mysterious: everything is boxes with breathing room between them.",
    concepts: ["padding = breathing room INSIDE the box", "margin = personal space OUTSIDE the box", "border draws a line around the box; border-radius rounds the corners"],
    code: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; }
      .card {
        background: white;
        border: 2px solid #cbd5e1;
        border-radius: 12px;     /* rounded corners */
        padding: 20px;           /* space inside the card */
        margin: 16px 0;          /* space above & below */
        max-width: 420px;
      }
      h2 { margin-top: 0; }      /* tighten the top gap */
      button {
        background: #0f766e;
        color: white;
        border: none;
        padding: 10px 18px;      /* 10px top/bottom, 18px sides */
        border-radius: 8px;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h2>Card one</h2>
      <p>Padding pushes this text away from the card edges.</p>
      <button>A button</button>
    </div>
    <div class="card">
      <h2>Card two</h2>
      <p>Margin keeps the cards from touching each other.</p>
    </div>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; }
      .card { background: white; border: 2px solid #cbd5e1; border-radius: 12px; padding: 20px; margin: 16px 0; max-width: 420px; }
      h2 { margin-top: 0; }
      button { background: #0f766e; color: white; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; }
    </style>
  </head>
  <body>
    <div class="card"><h2>Card one</h2><p>Padding pushes this text away from the card edges.</p><button>A button</button></div>
    <div class="card"><h2>Card two</h2><p>Margin keeps the cards from touching each other.</p></div>
  </body>
</html>`,
    challenge: "Make the cards taller and rounder: increase padding to 32px and border-radius to 24px. Then give the button a new color and a thicker border.",
    hint: "class=\"card\" in HTML connects to .card in CSS — the dot means class."
  },
  {
    id: "css-b3", lang: "CSS", level: "Beginner", title: "Selectors and specificity",
    explanation: "Selectors choose what to style: element (p), class (.card), id (#title), and combinations (.card p). When rules clash, SPECIFICITY decides the winner: id beats class beats element, and later rules win ties. Think of it as a pecking order — the more specific description always wins, which is why precise selectors are a superpower.",
    concepts: [".class styles a group; #id styles one unique element", "Specificity: id > class > element; equal specificity → the later rule wins", "Descendant selectors like .card p target paragraphs inside cards only"],
    code: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; }
      p { color: #334155; }                  /* every paragraph */
      .note { color: #64748b; }              /* class beats element */
      #special { color: #b91c1c; }           /* id beats class */
      .card p { font-size: 15px; }           /* paragraphs inside .card */
      .card p strong { color: #0f766e; }     /* descendants, two levels deep */
      a:hover { color: #b91c1c; }            /* pseudo-class: mouse over */
    </style>
  </head>
  <body>
    <h1>Specificity in action</h1>
    <p>Plain paragraph — element rule applies.</p>
    <p class="note">Class note — greyer, because .note outranks p.</p>
    <p class="note" id="special">Id special — red wins over both.</p>
    <div class="card" style="border:1px solid #e2e8f0;padding:14px;border-radius:10px;background:white">
      <p>Inside a card, with <strong>teal bold text</strong> from the deepest selector.</p>
    </div>
    <p><a href="#">Hover over this link</a> to see :hover work.</p>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; }
      p { color: #334155; }
      .note { color: #64748b; }
      #special { color: #b91c1c; }
      .card p { font-size: 15px; }
      .card p strong { color: #0f766e; }
      a:hover { color: #b91c1c; }
    </style>
  </head>
  <body>
    <h1>Specificity in action</h1>
    <p>Plain paragraph — element rule applies.</p>
    <p class="note">Class note — greyer, because .note outranks p.</p>
    <p class="note" id="special">Id special — red wins over both.</p>
    <div class="card" style="border:1px solid #e2e8f0;padding:14px;border-radius:10px;background:white">
      <p>Inside a card, with <strong>teal bold text</strong> from the deepest selector.</p>
    </div>
    <p><a href="#">Hover over this link</a> to see :hover work.</p>
  </body>
</html>`,
    challenge: "Add a new class rule .loud that makes text 22px and bold, apply it to the second paragraph, then try to predict: will #special still win on the third paragraph?",
    hint: "An id outranks any class, no matter the order — so the special paragraph stays red."
  },

  /* ================= CSS — Intermediate ================= */
  {
    id: "css-i1", lang: "CSS", level: "Intermediate", title: "Flexbox: lining things up",
    explanation: "Flexbox is CSS's tool for arranging elements in a row or column and spacing them out. You turn a container into a flex container with display: flex, then its direct children become flexible items. justify-content spreads them along the row; align-items centers them up-and-down.",
    concepts: ["display: flex turns a parent into a flex container", "justify-content spreads items horizontally (space-between, center…)", "align-items centers items vertically; gap adds even spacing"],
    code: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; }
      .navbar {
        display: flex;                    /* lay children in a row */
        justify-content: space-between;   /* first left, last right */
        align-items: center;              /* line up vertically */
        background: #0f172a;
        color: white;
        padding: 14px 20px;
        border-radius: 12px;
      }
      .links { display: flex; gap: 16px; }  /* even 16px gaps */
      .links a { color: #e2e8f0; text-decoration: none; }
      .row { display: flex; gap: 12px; margin-top: 16px; }
      .chip {
        flex: 1;                          /* each chip takes equal width */
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 16px;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <nav class="navbar">
      <strong>My Site</strong>
      <div class="links"><a href="#">Home</a><a href="#">About</a><a href="#">Contact</a></div>
    </nav>
    <div class="row">
      <div class="chip">One</div><div class="chip">Two</div><div class="chip">Three</div>
    </div>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; }
      .navbar { display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: white; padding: 14px 20px; border-radius: 12px; }
      .links { display: flex; gap: 16px; }
      .links a { color: #e2e8f0; text-decoration: none; }
      .row { display: flex; gap: 12px; margin-top: 16px; }
      .chip { flex: 1; background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; text-align: center; }
    </style>
  </head>
  <body>
    <nav class="navbar">
      <strong>My Site</strong>
      <div class="links"><a href="#">Home</a><a href="#">About</a><a href="#">Contact</a></div>
    </nav>
    <div class="row"><div class="chip">One</div><div class="chip">Two</div><div class="chip">Three</div></div>
  </body>
</html>`,
    challenge: "Add a fourth chip to the row. Then change justify-content on the navbar to center and see how everything moves.",
    hint: "Copy a whole <div class=\"chip\">...</div> line. The chips share width equally thanks to flex: 1."
  },
  {
    id: "css-i2", lang: "CSS", level: "Intermediate", title: "CSS Grid: designing in two dimensions",
    explanation: "Flexbox arranges things along ONE axis (a row, or a column). Grid arranges them in TWO dimensions at once — rows AND columns — like a spreadsheet you control. You define columns with grid-template-columns, sizes such as 1fr (fraction), and place items with grid-column. Most page layouts become simple once you think in grids.",
    concepts: ["display: grid + grid-template-columns defines the tracks", "1fr = one flexible share of leftover space", "gap spaces rows and columns together"],
    code: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; }
      .gallery {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;   /* three equal columns */
        gap: 12px;
        max-width: 640px;
      }
      .tile {
        background: white; border: 1px solid #e2e8f0; border-radius: 12px;
        padding: 28px 12px; text-align: center; font-weight: 700;
      }
      .wide { grid-column: span 2; background: #0f766e; color: white; }  /* stretches over 2 columns */
      .tall { grid-row: span 2; background: #1d4ed8; color: white; }     /* stretches down 2 rows */
    </style>
  </head>
  <body>
    <div class="gallery">
      <div class="tile wide">Wide (2 cols)</div>
      <div class="tile tall">Tall (2 rows)</div>
      <div class="tile">A</div>
      <div class="tile">B</div>
      <div class="tile">C</div>
      <div class="tile">D</div>
    </div>
    <p style="color:#64748b">The grid packs tiles around the wide and tall ones automatically.</p>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; }
      .gallery { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; max-width: 640px; }
      .tile { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 28px 12px; text-align: center; font-weight: 700; }
      .wide { grid-column: span 2; background: #0f766e; color: white; }
      .tall { grid-row: span 2; background: #1d4ed8; color: white; }
    </style>
  </head>
  <body>
    <div class="gallery">
      <div class="tile wide">Wide (2 cols)</div>
      <div class="tile tall">Tall (2 rows)</div>
      <div class="tile">A</div><div class="tile">B</div><div class="tile">C</div><div class="tile">D</div>
    </div>
  </body>
</html>`,
    challenge: "Change the grid to four columns and watch the tiles reflow. Then make tile A wide instead of the first tile.",
    hint: "grid-template-columns: 1fr 1fr 1fr 1fr gives four tracks; span 2 still works the same."
  },
  {
    id: "css-i3", lang: "CSS", level: "Intermediate", title: "Responsive design with media queries",
    explanation: "A responsive page adapts to screen size. Media queries apply CSS only when conditions match — most often @media (max-width: 600px) for phones. The mobile-first habit: write the small-screen layout first, then add min-width queries to enhance for larger screens. Test by resizing your browser or narrowing the preview.",
    concepts: ["@media (max-width: NNNpx) { ... } applies rules under that width", "min-width queries build UP from mobile (mobile-first)", "Fluid units (%, fr, rem) flex; fixed px does not"],
    code: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; margin: 0; }
      .layout { display: grid; grid-template-columns: 1fr; gap: 12px; }  /* one column: phones */
      .box { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 22px; }
      @media (min-width: 640px) {   /* tablets and up */
        .layout { grid-template-columns: 1fr 1fr; }
      }
      @media (min-width: 900px) {   /* desktops */
        .layout { grid-template-columns: 1fr 1fr 1fr; }
        body { background: #eef4ff; }
      }
    </style>
  </head>
  <body>
    <h1>Resize me!</h1>
    <div class="layout">
      <div class="box">Box 1</div><div class="box">Box 2</div><div class="box">Box 3</div>
    </div>
    <p style="color:#64748b">At phone widths: 1 column. Past 640px: 2. Past 900px: 3, on a blue page.</p>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; margin: 0; }
      .layout { display: grid; grid-template-columns: 1fr; gap: 12px; }
      .box { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 22px; }
      @media (min-width: 640px) { .layout { grid-template-columns: 1fr 1fr; } }
      @media (min-width: 900px) { .layout { grid-template-columns: 1fr 1fr 1fr; } body { background: #eef4ff; } }
    </style>
  </head>
  <body>
    <h1>Resize me!</h1>
    <div class="layout"><div class="box">Box 1</div><div class="box">Box 2</div><div class="box">Box 3</div></div>
  </body>
</html>`,
    challenge: "Add a fourth box and a heading that grows at the largest breakpoint (font-size in the 900px query). Then change the two-column breakpoint to 800px.",
    hint: "Inside a media query you can restyle ANY selector, including h1."
  },

  /* ================= CSS — Advanced ================= */
  {
    id: "css-a1", lang: "CSS", level: "Advanced", title: "Custom properties (CSS variables)",
    explanation: "CSS variables — custom properties — store reusable values: :root { --brand: #0f766e; } then color: var(--brand) anywhere. Change the value once and the whole theme updates. They're also how dark-mode theming works: redefine the same variables under a different condition. This very website themes itself with them.",
    concepts: ["Declare with --name: value; inside :root or any selector", "Use with var(--name), optionally var(--name, fallback)", "Variables inherit, so a subtree can override a value locally"],
    code: `<!DOCTYPE html>
<html>
  <head>
    <style>
      :root {
        --brand: #0f766e;        /* our theme color, defined once */
        --ink: #0f172a;
        --paper: #ffffff;
        --radius: 12px;
      }
      body { font-family: sans-serif; background: #f1f5f9; padding: 20px; color: var(--ink); }
      .card {
        background: var(--paper);
        border-radius: var(--radius);
        padding: 20px; max-width: 440px;
        border-top: 6px solid var(--brand);
      }
      .dark {                    /* redefine variables for this subtree */
        --brand: #7c3aed;
        --paper: #1e1b4b;
        --ink: #ede9fe;
      }
      button {
        background: var(--brand); color: white; border: none;
        padding: 10px 18px; border-radius: 8px; cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h3>Light card</h3><p>Uses the :root values.</p><button>A button</button>
    </div>
    <div class="card dark" style="margin-top:14px">
      <h3>Dark card</h3><p>Same markup — only variables changed.</p><button>Styled by variables</button>
    </div>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <style>
      :root { --brand: #0f766e; --ink: #0f172a; --paper: #ffffff; --radius: 12px; }
      body { font-family: sans-serif; background: #f1f5f9; padding: 20px; color: var(--ink); }
      .card { background: var(--paper); border-radius: var(--radius); padding: 20px; max-width: 440px; border-top: 6px solid var(--brand); }
      .dark { --brand: #7c3aed; --paper: #1e1b4b; --ink: #ede9fe; }
      button { background: var(--brand); color: white; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; }
    </style>
  </head>
  <body>
    <div class="card"><h3>Light card</h3><p>Uses the :root values.</p><button>A button</button></div>
    <div class="card dark" style="margin-top:14px"><h3>Dark card</h3><p>Same markup — only variables changed.</p><button>Styled by variables</button></div>
  </body>
</html>`,
    challenge: "Add a third card with its own accent color (just redefine --brand on a new class), and change --radius at :root to see every card update at once.",
    hint: "A new class like .warm { --brand: #ea580c; } is all it takes — no other rules needed."
  },
  {
    id: "css-a2", lang: "CSS", level: "Advanced", title: "Transitions and keyframe animations",
    explanation: "CSS can animate. A transition smoothly interpolates a property change over time (great for hover effects); @keyframes defines a multi-step animation sequence you can loop, delay, and repeat. transform (scale, rotate, translate) animates cheaply without causing layout jank — prefer it over animating width or position.",
    concepts: ["transition: property duration — smooths state changes like :hover", "@keyframes name { from {...} to {...} } defines reusable motion", "transform + opacity are the performance-friendly properties to animate"],
    code: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 24px; }
      .btn {
        background: #0f766e; color: white; border: none;
        padding: 12px 22px; border-radius: 10px; font-size: 16px; cursor: pointer;
        transition: transform .2s ease, background .2s ease;  /* smooth over 0.2s */
      }
      .btn:hover { transform: scale(1.08); background: #115e59; }  /* grows gently */
      .ball {
        width: 56px; height: 56px; border-radius: 50%;
        background: #f59e0b; margin-top: 36px;
        animation: bounce 1.2s ease-in-out infinite alternate;
      }
      @keyframes bounce {
        from { transform: translateY(0); }
        to   { transform: translateY(-54px); }
      }
      .fade { animation: fadeIn 1.6s ease both; }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    </style>
  </head>
  <body>
    <p class="fade">Hover the button — it grows smoothly, thanks to transition.</p>
    <button class="btn">Hover me</button>
    <div class="ball"></div>
    <p style="color:#64748b">The ball loops forever via @keyframes.</p>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 24px; }
      .btn { background: #0f766e; color: white; border: none; padding: 12px 22px; border-radius: 10px; font-size: 16px; cursor: pointer; transition: transform .2s ease, background .2s ease; }
      .btn:hover { transform: scale(1.08); background: #115e59; }
      .ball { width: 56px; height: 56px; border-radius: 50%; background: #f59e0b; margin-top: 36px; animation: bounce 1.2s ease-in-out infinite alternate; }
      @keyframes bounce { from { transform: translateY(0); } to { transform: translateY(-54px); } }
      .fade { animation: fadeIn 1.6s ease both; }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    </style>
  </head>
  <body>
    <p class="fade">Hover the button — it grows smoothly, thanks to transition.</p>
    <button class="btn">Hover me</button>
    <div class="ball"></div>
  </body>
</html>`,
    challenge: "Make the bounce slower and higher (2.4s, -90px), and add a rotate(20deg) to the button's hover transform.",
    hint: "transform: scale(1.08) rotate(20deg) combines both — functions apply left to right."
  },
  {
    id: "css-a3", lang: "CSS", level: "Advanced", title: "Positioning, stacking, and overflow",
    explanation: "position decides where a box sits: static (normal flow), relative (offset from its normal spot, and becomes an anchor for absolute children), absolute (taken out of flow, placed against the nearest positioned ancestor), fixed (glued to the viewport), and sticky (flows normally, then sticks). z-index stacks positioned elements; overflow controls what happens when content exceeds its box.",
    concepts: ["absolute positions against the nearest RELATIVE ancestor", "sticky is perfect for section headers and toolbars", "z-index only works on positioned elements (or flex/grid children)"],
    code: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; }
      .stage {
        position: relative;              /* anchor for absolute children */
        height: 170px; max-width: 520px;
        background: white; border: 2px dashed #94a3b8; border-radius: 12px;
      }
      .card {
        position: absolute; width: 150px; padding: 14px; border-radius: 10px; color: white;
      }
      .back  { top: 18px;  left: 18px;  background: #64748b; z-index: 1; }
      .front { top: 52px;  left: 90px;  background: #0f766e; z-index: 2; }  /* higher z = on top */
      .badge {
        position: absolute; top: 10px; right: 10px;
        background: #dc2626; color: white; font-size: 12px; font-weight: 700;
        padding: 4px 10px; border-radius: 99px;
      }
      .clip { height: 52px; overflow: hidden; background: #fef9c3; padding: 8px; margin-top: 14px; max-width: 520px;}
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="card back">Behind (z-index 1)</div>
      <div class="card front">In front (z-index 2)</div>
      <span class="badge">NEW</span>
    </div>
    <div class="clip">This box has overflow: hidden and a fixed height, so extra lines are clipped rather than spilling out. Scroll is hidden too — handy for teasers and cropping.</div>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; background: #f8fafc; padding: 20px; }
      .stage { position: relative; height: 170px; max-width: 520px; background: white; border: 2px dashed #94a3b8; border-radius: 12px; }
      .card { position: absolute; width: 150px; padding: 14px; border-radius: 10px; color: white; }
      .back { top: 18px; left: 18px; background: #64748b; z-index: 1; }
      .front { top: 52px; left: 90px; background: #0f766e; z-index: 2; }
      .badge { position: absolute; top: 10px; right: 10px; background: #dc2626; color: white; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 99px; }
      .clip { height: 52px; overflow: hidden; background: #fef9c3; padding: 8px; margin-top: 14px; max-width: 520px; }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="card back">Behind (z-index 1)</div>
      <div class="card front">In front (z-index 2)</div>
      <span class="badge">NEW</span>
    </div>
    <div class="clip">This box has overflow: hidden and a fixed height, so extra lines are clipped rather than spilling out.</div>
  </body>
</html>`,
    challenge: "Swap the stacking: give .back z-index 3 and .front z-index 1. Then change overflow on .clip to auto and see scrollbars appear.",
    hint: "Refresh your memory: higher z-index paints on top — that's the whole trick here."
  },

  /* ================= JavaScript — Beginner ================= */
  {
    id: "js-b1", lang: "JavaScript", level: "Beginner", title: "Variables: named storage boxes",
    explanation: "JavaScript makes web pages interactive. A variable is a named box that stores a value: let name = \"Sam\". Text in quotes is a string; numbers need no quotes. You can read the box, change it, and use its value in calculations. This lesson writes values into the page.",
    concepts: ["let creates a variable you can change later", "Strings use quotes: \"hello\" — numbers don't: 42", "document.getElementById finds an element by its id so JS can change it"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1 id="greeting">Hello!</h1>
    <p id="fact"></p>

    <script>
      // Variables store values with names
      let name = "Sam";
      let age = 28;

      // Use the variables inside sentences
      document.getElementById("greeting").textContent =
        "Hello, " + name + "!";

      document.getElementById("fact").textContent =
        "Next year you will be " + (age + 1) + " years old.";
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1 id="greeting">Hello!</h1>
    <p id="fact"></p>
    <script>
      let name = "Sam";
      let age = 28;
      document.getElementById("greeting").textContent = "Hello, " + name + "!";
      document.getElementById("fact").textContent = "Next year you will be " + (age + 1) + " years old.";
    </script>
  </body>
</html>`,
    challenge: "Change name and age to your own. Then add a line that says how old you'll be in 10 years: (age + 10).",
    hint: "Copy the fact line, change the words and the number inside the brackets."
  },
  {
    id: "js-b2", lang: "JavaScript", level: "Beginner", title: "Decisions with if statements",
    explanation: "Programs make decisions with if. You give a condition — something true or false — and the computer runs the matching block. else handles the other case. Conditions often compare values with > (greater than), < (less than), === (exactly equal to).",
    concepts: ["if (condition) { ... } runs code only when the condition is true", "else runs when it isn't", "=== means “exactly equal” — safer than =="],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1 id="msg">Checking...</h1>

    <script>
      let hour = 15;   // try 9, 15, or 21

      if (hour < 12) {
        document.getElementById("msg").textContent = "Good morning!";
      } else if (hour < 18) {
        document.getElementById("msg").textContent = "Good afternoon!";
      } else {
        document.getElementById("msg").textContent = "Good evening!";
      }
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1 id="msg">Checking...</h1>
    <script>
      let hour = 15;   // try 9, 15, or 21
      if (hour < 12) {
        document.getElementById("msg").textContent = "Good morning!";
      } else if (hour < 18) {
        document.getElementById("msg").textContent = "Good afternoon!";
      } else {
        document.getElementById("msg").textContent = "Good evening!";
      }
    </script>
  </body>
</html>`,
    challenge: "Try hour values 9, 15 and 21 in the preview. Then add a fourth case: if hour is less than 5, say “Very early — go back to sleep!”",
    hint: "The first matching condition wins, so put your new check BEFORE the hour < 12 one."
  },
  {
    id: "js-b3", lang: "JavaScript", level: "Beginner", title: "Functions and button clicks",
    explanation: "A function is a reusable recipe: define it once with function name() { ... }, run it whenever you call name(). The most common trigger is a button click: onclick=\"name()\". This is how counters, quizzes, games and apps all begin — something happens in response to the user.",
    concepts: ["function introduces a reusable block of code", "onclick=\"...\" runs code when the element is clicked", "Changing a variable inside a function updates your app state"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; text-align: center;">
    <h1>Click counter</h1>
    <p style="font-size: 48px;" id="count">0</p>
    <button onclick="addOne()" style="padding: 10px 22px; font-size: 16px;">+1</button>
    <button onclick="reset()" style="padding: 10px 22px; font-size: 16px;">Reset</button>

    <script>
      let clicks = 0;   // our app's memory

      function addOne() {
        clicks = clicks + 1;                    // update the memory
        document.getElementById("count").textContent = clicks;
      }
      function reset() {
        clicks = 0;
        document.getElementById("count").textContent = clicks;
      }
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; text-align: center;">
    <h1>Click counter</h1>
    <p style="font-size: 48px;" id="count">0</p>
    <button onclick="addOne()" style="padding: 10px 22px; font-size: 16px;">+1</button>
    <button onclick="reset()" style="padding: 10px 22px; font-size: 16px;">Reset</button>
    <script>
      let clicks = 0;
      function addOne() {
        clicks = clicks + 1;
        document.getElementById("count").textContent = clicks;
      }
      function reset() {
        clicks = 0;
        document.getElementById("count").textContent = clicks;
      }
    </script>
  </body>
</html>`,
    challenge: "Add a third button that adds 10 at a time. Hint: copy the +1 button, change its text and onclick, and add a new function addTen().",
    hint: "Functions: clicks = clicks + 10; does the adding."
  },

  /* ================= JavaScript — Intermediate ================= */
  {
    id: "js-i1", lang: "JavaScript", level: "Intermediate", title: "DOM manipulation: changing the page live",
    explanation: "The DOM (Document Object Model) is the browser's live tree of your page. JavaScript can find any node and change its text, attributes, styles, or existence. createElement builds new elements from scratch; appendChild grafts them in. This is the engine behind every dynamic web app — todo lists, carts, feeds.",
    concepts: ["querySelector finds elements with CSS selectors", "classList.add/remove/toggle manages classes", "createElement + appendChild builds new content"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; max-width: 480px;">
    <h1>Shopping list</h1>
    <input id="item" placeholder="Add an item…">
    <button id="add">Add</button>
    <ul id="list"></ul>

    <script>
      const list = document.getElementById("list");
      const input = document.getElementById("item");

      function addItem() {
        const text = input.value.trim();
        if (!text) return;                       // ignore empty entries

        const li = document.createElement("li"); // build a new element
        li.textContent = text;

        const doneBtn = document.createElement("button");
        doneBtn.textContent = "✓ Done";
        doneBtn.style.marginLeft = "10px";
        doneBtn.addEventListener("click", () => {
          li.style.textDecoration = "line-through";
          li.style.opacity = "0.6";
        });

        li.appendChild(doneBtn);
        list.appendChild(li);
        input.value = "";                        // clear for the next item
        input.focus();
      }

      document.getElementById("add").addEventListener("click", addItem);
      input.addEventListener("keydown", e => { if (e.key === "Enter") addItem(); });
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; max-width: 480px;">
    <h1>Shopping list</h1>
    <input id="item" placeholder="Add an item…">
    <button id="add">Add</button>
    <ul id="list"></ul>
    <script>
      const list = document.getElementById("list");
      const input = document.getElementById("item");
      function addItem() {
        const text = input.value.trim();
        if (!text) return;
        const li = document.createElement("li");
        li.textContent = text;
        const doneBtn = document.createElement("button");
        doneBtn.textContent = "✓ Done";
        doneBtn.style.marginLeft = "10px";
        doneBtn.addEventListener("click", () => {
          li.style.textDecoration = "line-through";
          li.style.opacity = "0.6";
        });
        li.appendChild(doneBtn);
        list.appendChild(li);
        input.value = "";
        input.focus();
      }
      document.getElementById("add").addEventListener("click", addItem);
      input.addEventListener("keydown", e => { if (e.key === "Enter") addItem(); });
    </script>
  </body>
</html>`,
    challenge: "Add a ✕ button to each item that removes it entirely (li.remove()). Full row: text, ✓ Done, ✕ Delete.",
    hint: "Copy the Done button block, change its label and listener to call li.remove()."
  },
  {
    id: "js-i2", lang: "JavaScript", level: "Intermediate", title: "Arrays, objects, and loops",
    explanation: "Arrays store ordered lists: const fruits = ['apple', 'pear']. Objects store labeled data: const user = { name: 'Sam', age: 28 }. Access values with dot notation (user.name) or brackets (user['name']). Combine them — an array of objects models almost any real data, from a class register to a shop catalog.",
    concepts: ["Arrays: [1, 2, 3] with numeric indexes starting at 0", "Objects: { key: value } accessed with dot notation", "for...of loops read naturally over array items"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1>Class register</h1>
    <ul id="register"></ul>
    <p id="summary"></p>

    <script>
      // An array OF OBJECTS — real data looks like this
      const students = [
        { name: "Amara", score: 92 },
        { name: "Ben",   score: 64 },
        { name: "Chen",  score: 78 },
        { name: "Dora",  score: 45 }
      ];

      const list = document.getElementById("register");
      let total = 0;

      for (const s of students) {
        const li = document.createElement("li");
        li.textContent = s.name + " — " + s.score + "%";
        if (s.score >= 70) li.style.color = "#15803d";   // pass = green
        list.appendChild(li);
        total = total + s.score;
      }

      const average = Math.round(total / students.length);
      document.getElementById("summary").textContent =
        "Class average: " + average + "% across " + students.length + " students.";
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1>Class register</h1>
    <ul id="register"></ul>
    <p id="summary"></p>
    <script>
      const students = [
        { name: "Amara", score: 92 },
        { name: "Ben",   score: 64 },
        { name: "Chen",  score: 78 },
        { name: "Dora",  score: 45 }
      ];
      const list = document.getElementById("register");
      let total = 0;
      for (const s of students) {
        const li = document.createElement("li");
        li.textContent = s.name + " — " + s.score + "%";
        if (s.score >= 70) li.style.color = "#15803d";
        list.appendChild(li);
        total = total + s.score;
      }
      const average = Math.round(total / students.length);
      document.getElementById("summary").textContent =
        "Class average: " + average + "% across " + students.length + " students.";
    </script>
  </body>
</html>`,
    challenge: "Add your own student object to the array. Then append “(you)” to your row by checking s.name inside the loop.",
    hint: "if (s.name === \"Your Name\") text += \" (you)\"; — add it before setting textContent."
  },
  {
    id: "js-i3", lang: "JavaScript", level: "Intermediate", title: "Fetching JSON data with fetch()",
    explanation: "Most real data comes from APIs as JSON (JavaScript Object Notation) — text shaped like JavaScript objects. fetch() requests a URL and returns a PROMISE: a placeholder for data arriving later. await pauses until it lands, then .json() parses it. This example loads live advice from a public API; when offline it shows a friendly fallback instead of breaking.",
    concepts: ["fetch(url) returns a promise — async code needs async/await", "await response.json() converts the body into a JavaScript object", "try/catch handles network failures gracefully"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; max-width: 520px;">
    <h1>Advice of the moment</h1>
    <blockquote id="advice" style="font-size:20px;border-left:4px solid #0f766e;padding-left:14px;margin:16px 0">
      Loading advice…
    </blockquote>
    <button id="newBtn">Another one</button>
    <p style="color:#64748b" id="status"></p>

    <script>
      const box = document.getElementById("advice");
      const status = document.getElementById("status");

      async function loadAdvice() {
        status.textContent = "Fetching…";
        try {
          const response = await fetch("https://api.adviceslip.com/advice");
          const data = await response.json();     // { slip: { advice: "..." } }
          box.textContent = "“" + data.slip.advice + "”";
          status.textContent = "Loaded from the API.";
        } catch (err) {
          box.textContent = "“Small steps every day beat grand gestures once a year.”";
          status.textContent = "No connection — showing a built-in backup instead.";
        }
      }

      document.getElementById("newBtn").addEventListener("click", loadAdvice);
      loadAdvice();
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; max-width: 520px;">
    <h1>Advice of the moment</h1>
    <blockquote id="advice" style="font-size:20px;border-left:4px solid #0f766e;padding-left:14px;margin:16px 0">Loading advice…</blockquote>
    <button id="newBtn">Another one</button>
    <p style="color:#64748b" id="status"></p>
    <script>
      const box = document.getElementById("advice");
      const status = document.getElementById("status");
      async function loadAdvice() {
        status.textContent = "Fetching…";
        try {
          const response = await fetch("https://api.adviceslip.com/advice");
          const data = await response.json();
          box.textContent = "“" + data.slip.advice + "”";
          status.textContent = "Loaded from the API.";
        } catch (err) {
          box.textContent = "“Small steps every day beat grand gestures once a year.”";
          status.textContent = "No connection — showing a built-in backup instead.";
        }
      }
      document.getElementById("newBtn").addEventListener("click", loadAdvice);
      loadAdvice();
    </script>
  </body>
</html>`,
    challenge: "Show the advice number too: data.slip.id. Format it under the quote like “Advice #117”.",
    hint: "Build one string: \"“\" + data.slip.advice + \"” (Advice #\" + data.slip.id + \")\"."
  },

  /* ================= JavaScript — Advanced ================= */
  {
    id: "js-a1", lang: "JavaScript", level: "Advanced", title: "Async/await, promises, and error handling",
    explanation: "Asynchronous code runs later — when a fetch finishes, a timer fires, a key is pressed. Promises represent future values; async/await lets you write them in calm, step-by-step style. try/catch catches failures (offline, bad URL, server error) so one hiccup never freezes the page. Remember: anything after an await resumes when the promise settles.",
    concepts: ["async marks a function that can await promises", "try { await ... } catch(e) { ... } handles rejection", "Promise.all runs several promises in parallel and waits for all"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; max-width: 520px;">
    <h1>Parallel fetching demo</h1>
    <button id="go">Fetch three facts</button>
    <ul id="results"></ul>
    <p id="status" style="color:#64748b"></p>

    <script>
      const list = document.getElementById("results");
      const status = document.getElementById("status");

      // A helper that turns a fetch+json into one awaitable step
      async function fetchFact(url) {
        const r = await fetch(url);
        if (!r.ok) throw new Error("HTTP " + r.status);
        const data = await r.json();
        return data.slip.advice;
      }

      document.getElementById("go").addEventListener("click", async () => {
        list.innerHTML = "";
        status.textContent = "Fetching three snippets in parallel…";
        try {
          const facts = await Promise.all([
            fetchFact("https://api.adviceslip.com/advice"),
            fetchFact("https://api.adviceslip.com/advice"),
            fetchFact("https://api.adviceslip.com/advice")
          ]);
          for (const f of facts) {
            const li = document.createElement("li");
            li.textContent = f;
            list.appendChild(li);
          }
          status.textContent = "All three arrived together.";
        } catch (err) {
          status.textContent = "Something failed: " + err.message + " — check your connection and try again.";
        }
      });
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; max-width: 520px;">
    <h1>Parallel fetching demo</h1>
    <button id="go">Fetch three facts</button>
    <ul id="results"></ul>
    <p id="status" style="color:#64748b"></p>
    <script>
      const list = document.getElementById("results");
      const status = document.getElementById("status");
      async function fetchFact(url) {
        const r = await fetch(url);
        if (!r.ok) throw new Error("HTTP " + r.status);
        const data = await r.json();
        return data.slip.advice;
      }
      document.getElementById("go").addEventListener("click", async () => {
        list.innerHTML = "";
        status.textContent = "Fetching three snippets in parallel…";
        try {
          const facts = await Promise.all([
            fetchFact("https://api.adviceslip.com/advice"),
            fetchFact("https://api.adviceslip.com/advice"),
            fetchFact("https://api.adviceslip.com/advice")
          ]);
          for (const f of facts) {
            const li = document.createElement("li");
            li.textContent = f;
            list.appendChild(li);
          }
          status.textContent = "All three arrived together.";
        } catch (err) {
          status.textContent = "Something failed: " + err.message;
        }
      });
    </script>
  </body>
</html>`,
    challenge: "Fetch only two facts in parallel, and add a fourth line to the catch message that tells the user the built-in offline list as a fallback.",
    hint: "Remove one entry from the Promise.all array; the loop count follows automatically."
  },
  {
    id: "js-a2", lang: "JavaScript", level: "Advanced", title: "Closures: functions that remember",
    explanation: "A closure is a function that remembers variables from where it was DEFINED, even after that outer function has finished running. It's how private state works in JavaScript: makeCounter() creates a hidden count that only the returned function can touch. You'll meet closures inside every event handler you've written this course.",
    concepts: ["Inner functions capture outer variables by reference", "Closures enable private state without classes", "Each call to the outer function creates a fresh, independent closure"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; text-align: center;">
    <h1>Private counters via closures</h1>
    <p style="font-size:22px">Counter A: <strong id="a">0</strong></p>
    <p style="font-size:22px">Counter B: <strong id="b">0</strong></p>
    <button onclick="incA()">+1 to A</button>
    <button onclick="incB()">+1 to B</button>

    <script>
      // Each call creates a NEW hidden 'count' variable
      function makeCounter() {
        let count = 0;                 // private — nobody outside can touch this
        return function () {
          count = count + 1;           // the closure remembers 'count'
          return count;
        };
      }

      const counterA = makeCounter();  // closure #1 with its own count
      const counterB = makeCounter();  // closure #2, completely independent

      function incA() { document.getElementById("a").textContent = counterA(); }
      function incB() { document.getElementById("b").textContent = counterB(); }
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px; text-align: center;">
    <h1>Private counters via closures</h1>
    <p style="font-size:22px">Counter A: <strong id="a">0</strong></p>
    <p style="font-size:22px">Counter B: <strong id="b">0</strong></p>
    <button onclick="incA()">+1 to A</button>
    <button onclick="incB()">+1 to B</button>
    <script>
      function makeCounter() {
        let count = 0;
        return function () {
          count = count + 1;
          return count;
        };
      }
      const counterA = makeCounter();
      const counterB = makeCounter();
      function incA() { document.getElementById("a").textContent = counterA(); }
      function incB() { document.getElementById("b").textContent = counterB(); }
    </script>
  </body>
</html>`,
    challenge: "Add a reset function to the closure (return an object with inc and reset methods instead), and a third counter C.",
    hint: "return { inc: function(){...}, reset: function(){ count = 0; } } — call sites become counterA.inc()."
  },
  {
    id: "js-a3", lang: "JavaScript", level: "Advanced", title: "Classes and modules",
    explanation: "Classes organize related data and behavior into objects made from a blueprint. constructor sets up each new object; methods are its actions; extends + super build specialized versions (inheritance). Modules (import/export) split programs into files with clear boundaries — the standard way modern JavaScript is organized.",
    concepts: ["class Blueprint { constructor() {...} method() {...} }", "new Blueprint() creates an instance", "extends reuses a parent class; super() calls its constructor"],
    code: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1>Bank accounts, modeled</h1>
    <div id="out"></div>

    <script type="module">
      // A class is a reusable blueprint for objects
      class Account {
        constructor(owner, balance) {
          this.owner = owner;        // data lives on the instance
          this.balance = balance;
        }
        deposit(amount) {            // a method: behavior
          this.balance += amount;
          return this.balance;
        }
        describe() {
          return this.owner + " — £" + this.balance.toFixed(2);
        }
      }

      // Inheritance: a savings account IS an account, plus interest
      class SavingsAccount extends Account {
        addInterest(rate) {
          this.balance += this.balance * rate;
          return this.balance;
        }
      }

      const mine = new SavingsAccount("Alex", 1000);
      mine.deposit(250);
      mine.addInterest(0.05);

      document.getElementById("out").innerHTML =
        "<p>" + mine.describe() + "</p>" +
        "<p>After £250 deposit and 5% interest.</p>";
    </script>
  </body>
</html>`,
    starter: `<!DOCTYPE html>
<html>
  <body style="font-family: sans-serif; padding: 20px;">
    <h1>Bank accounts, modeled</h1>
    <div id="out"></div>
    <script type="module">
      class Account {
        constructor(owner, balance) {
          this.owner = owner;
          this.balance = balance;
        }
        deposit(amount) {
          this.balance += amount;
          return this.balance;
        }
        describe() {
          return this.owner + " — £" + this.balance.toFixed(2);
        }
      }
      class SavingsAccount extends Account {
        addInterest(rate) {
          this.balance += this.balance * rate;
          return this.balance;
        }
      }
      const mine = new SavingsAccount("Alex", 1000);
      mine.deposit(250);
      mine.addInterest(0.05);
      document.getElementById("out").innerHTML =
        "<p>" + mine.describe() + "</p><p>After £250 deposit and 5% interest.</p>";
    </script>
  </body>
</html>`,
    challenge: "Add a withdraw(amount) method that refuses to overdraw (check the balance first), and a second account shown under the first.",
    hint: "if (amount > this.balance) return \"Insufficient funds\"; this.balance -= amount;"
  },

  /* ================= Python — Beginner ================= */
  {
    id: "py-b1", lang: "Python", level: "Beginner", title: "Python basics: print and variables",
    explanation: "Python is a friendly first language for data, automation, and learning to think like a programr. print() shows text on screen. Variables store values with names, just like JavaScript — but Python reads almost like English and uses no semicolons or curly braces. Indentation (leading spaces) groups code instead.",
    concepts: ["print(\"...\") displays text; quotes make it a string", "name = \"Alex\" stores text; age = 30 stores a number", "Commas in print() join pieces with a space"],
    code: `# This is a comment — Python ignores it
name = "Alex"          # a string (text in quotes)
age = 30               # a number (no quotes)

print("Hello,", name)  # prints: Hello, Alex
print("Age:", age)
print("Next year:", age + 1)`,
    breakdown: [
      { line: "name = \"Alex\"", note: "Creates a variable called name holding the text Alex. Think of it as a labeled box." },
      { line: "age = 30", note: "Creates a variable called age holding the number 30. No quotes, because it is a number, not text." },
      { line: "print(\"Hello,\", name)", note: "Prints Hello, then the VALUE stored in name. Changing name earlier would change this output." },
      { line: "print(\"Age:\", age)", note: "Prints the label Age: followed by the number 30." },
      { line: "print(\"Next year:\", age + 1)", note: "Does the math first (30 + 1 = 31), then prints the result." }
    ],
    output: "Hello, Alex\nAge: 30\nNext year: 31",
    challenge: "On paper (or in this code): change name to your name and age to your age. Predict the three output lines, then check with the breakdown above.",
    hint: "The output stays the same shape — only the two values change."
  },
  {
    id: "py-b2", lang: "Python", level: "Beginner", title: "Numbers, math, and f-strings",
    explanation: "Python does math with +, -, * and /. An f-string like f\"{name} is {age} years old\" drops variable values straight into text — the f stands for “formatted”. This is the cleanest way to build sentences from values, and you'll use it everywhere.",
    concepts: ["+ - * / do math; (age + 1) * 2 follows normal math order", "f\"...{variable}...\" inserts values into text", "len(\"hello\") counts characters; len([...]) counts list items"],
    code: `name = "Alex"
age = 30
score = 85

# f-strings drop values into text
print(f"{name} is {age} years old")
print(f"In 10 years, {name} will be {age + 10}")

# Math with numbers
print("Double age:", age * 2)
print("Score as a fraction:", score / 100)`,
    breakdown: [
      { line: "print(f\"{name} is {age} years old\")", note: "The f says “format me”. Each {…} is replaced by that variable's current value: Alex is 30 years old." },
      { line: "age + 10 inside braces", note: "You can put math inside f-string braces, not just plain names." },
      { line: "age * 2", note: "Multiplication. Prints 60." },
      { line: "score / 100", note: "Division gives a decimal: 0.85. In Python, / always gives a decimal answer." }
    ],
    output: "Alex is 30 years old\nIn 10 years, Alex will be 40\nDouble age: 60\nScore as a fraction: 0.85",
    challenge: "Add a line printing how old Alex will be in 20 years, and a line showing the score with a % sign after it (hint: {score}%).",
    hint: "Copy the “In 10 years” line and change 10 to 20."
  },
  {
    id: "py-b3", lang: "Python", level: "Beginner", title: "Decisions and loops",
    explanation: "if / elif / else make decisions; for loops repeat actions over a list. The colon : opens an indented block. Python lists hold ordered items in [square brackets]. Combining a condition inside a loop is how real programs process data — checking every item and acting on the ones that pass.",
    concepts: ["if condition: — the indented block runs only when true; elif = “else if”", "for item in list: repeats once per item, storing each in item", "Comparisons: > < == (double equals means “is equal to”)"],
    code: `scores = [85, 42, 91, 67, 30]

for score in scores:
    if score >= 70:
        print(score, "— pass")
    else:
        print(score, "— keep practicing")

print("Total students:", len(scores))`,
    breakdown: [
      { line: "scores = [85, 42, 91, 67, 30]", note: "A list: one variable holding five numbers in order." },
      { line: "for score in scores:", note: "Loop over the list. Each turn, score takes the next value: 85, then 42, then 91..." },
      { line: "if score >= 70:", note: ">= means “at least 70”. True for 85 and 91; false for 42, 67 and 30." },
      { line: "print(score, \"— pass\")", note: "Runs (because it is indented) only when the if is true for that score." },
      { line: "len(scores)", note: "Counts the items in the list: 5." }
    ],
    output: "85 — pass\n42 — keep practicing\n91 — pass\n67 — keep practicing\n30 — keep practicing\nTotal students: 5",
    challenge: "Predict the output if you change the pass mark to 90 (score >= 90). Which lines flip from pass to keep practicing?",
    hint: "Only values still >= 90 print “pass”. Check 85, 91 and 67 carefully."
  },

  /* ================= Python — Intermediate ================= */
  {
    id: "py-i1", lang: "Python", level: "Intermediate", title: "Functions and dictionaries",
    explanation: "A function bundles steps under a name and can RETURN a value: def greet(name): ... return f\"Hello, {name}\". Parameters are the inputs; return is the output. Dictionaries store labeled data — {\"name\": \"Alex\", \"age\": 30} — accessed by key. Returning dictionaries from functions is the backbone of data-handling programs.",
    concepts: ["def name(params): defines a function; return sends a value back", "Dictionaries map keys to values: person[\"name\"]", "Functions make code reusable and testable"],
    code: `def make_person(name, age, city):
    # Build and return a dictionary (a labeled record)
    return {"name": name, "age": age, "city": city}

def describe(person):
    return f"{person['name']} is {person['age']} and lives in {person['city']}."

alex = make_person("Alex", 30, "Leeds")
priya = make_person("Priya", 27, "Bristol")

print(describe(alex))
print(describe(priya))
print("Priya's city:", priya["city"])`,
    breakdown: [
      { line: "def make_person(name, age, city):", note: "Defines a function with three inputs (parameters). Nothing runs yet — the recipe is only stored." },
      { line: "return {\"name\": name, ...}", note: "Builds a dictionary from the inputs and hands it back to whoever called the function." },
      { line: "alex = make_person(\"Alex\", 30, \"Leeds\")", note: "Calls the function with real values; alex now holds the returned dictionary." },
      { line: "person['city']", note: "Square brackets fetch the value stored under the key \"city\"." },
      { line: "print(describe(alex))", note: "describe() returns a sentence; print() displays it." }
    ],
    output: "Alex is 30 and lives in Leeds.\nPriya is 27 and lives in Bristol.\nPriya's city: Bristol",
    challenge: "Add a third person, and a function birthday(person) that increases the age by 1 and returns the updated dictionary.",
    hint: "person[\"age\"] = person[\"age\"] + 1 inside the function, then return person."
  },
  {
    id: "py-i2", lang: "Python", level: "Intermediate", title: "Lists, comprehensions, and sorting",
    explanation: "List comprehensions build a new list in one readable line: [x * 2 for x in nums]. sorted() orders items (optionally by a key function such as len or a dictionary field). These two tools turn messy data into tidy answers — a core data-cleaning skill you'll use constantly.",
    concepts: ["[expression for item in list] builds a list in one line", "sorted() returns a new ordered list; reverse=True flips it", "key= decides WHAT is compared (e.g. a dictionary field)"],
    code: `words = ["pear", "fig", "banana", "kiwi", "plum"]

# Comprehension: keep only words longer than 3 letters, upper-cased
long_words = [w.upper() for w in words if len(w) > 3]
print("Long words:", long_words)

# Sort the original list by length, shortest first
by_length = sorted(words, key=len)
print("By length:", by_length)

# Sort people by score, highest first
players = [
    {"name": "Amara", "score": 92},
    {"name": "Ben", "score": 64},
    {"name": "Chen", "score": 78},
]
ranked = sorted(players, key=lambda p: p["score"], reverse=True)
for p in ranked:
    print(p["name"], p["score"])`,
    breakdown: [
      { line: "[w.upper() for w in words if len(w) > 3]", note: "For each word longer than 3 letters, take its upper-case version. “fig” (3 letters) is filtered out." },
      { line: "sorted(words, key=len)", note: "len is used as the comparison: fig (3) < pear/kiwi/plum (4)... order among equals keeps original order." },
      { line: "key=lambda p: p[\"score\"]", note: "A tiny anonymous function (lambda) that extracts the score to sort by." },
      { line: "reverse=True", note: "Highest score first instead of lowest." }
    ],
    output: "Long words: ['PEAR', 'BANANA', 'KIWI', 'PLUM']\nBy length: ['fig', 'pear', 'kiwi', 'plum', 'banana']\nAmara 92\nChen 78\nBen 64",
    challenge: "Predict the by-length order for the four-letter words (pear, kiwi, plum). Why does pear come first?",
    hint: "sorted() is STABLE: equal keys keep their original relative order."
  },
  {
    id: "py-i3", lang: "Python", level: "Intermediate", title: "Reading and writing files",
    explanation: "Programs persist data in files. open(path, \"r\") reads, \"w\" writes (creating or overwriting), \"a\" appends. The with statement guarantees the file closes even if something goes wrong. Text mode handles str; JSON files store structured data — json.dump writes a dictionary to disk, json.load reads it back.",
    concepts: ["with open(...) as f: — the safe pattern; auto-closes", "\"w\" overwrites, \"a\" appends, \"r\" reads", "json.dump / json.load convert between Python data and JSON text"],
    code: `import json

# --- Write a small data file ---
notes = {"title": "Shopping", "items": ["tea", "milk", "biscuits"]}
with open("notes.json", "w") as f:
    json.dump(notes, f, indent=2)   # indent=2 makes it human-readable

# --- Read it back ---
with open("notes.json", "r") as f:
    loaded = json.load(f)

print("Title:", loaded["title"])
print("Items:", ", ".join(loaded["items"]))
print("Count:", len(loaded["items"]))`,
    breakdown: [
      { line: "import json", note: "Loads Python's built-in JSON module — the standard way to store structured data in files." },
      { line: "with open(\"notes.json\", \"w\") as f:", note: "Opens for writing (creates or empties the file). with guarantees the file closes afterwards." },
      { line: "json.dump(notes, f, indent=2)", note: "Converts the dictionary into JSON text and writes it, neatly indented." },
      { line: "json.load(f)", note: "Reads the JSON text and converts it back into a Python dictionary." },
      { line: "\", \".join(loaded[\"items\"])", note: "Joins the list into one sentence: tea, milk, biscuits." }
    ],
    output: "Title: Shopping\nItems: tea, milk, biscuits\nCount: 3",
    challenge: "Predict what happens if you open the file with \"a\" instead of \"w\" and dump again. (Hint: JSON would be appended to existing JSON, corrupting it — a classic beginner bug.)",
    hint: "\"w\" truncates first; \"a\" tacks new text onto the end of whatever is there."
  },

  /* ================= Python — Advanced ================= */
  {
    id: "py-a1", lang: "Python", level: "Advanced", title: "Classes and object-oriented Python",
    explanation: "Object-oriented programming models nouns: a BankAccount class with balance data and deposit/withdraw behavior. __init__ initializes each new object; self refers to the object itself. Inheritance (class SavingsAccount(BankAccount)) reuses and extends behavior. OOP helps when data and the actions on it belong together.",
    concepts: ["class defines a blueprint; __init__ initializes each object", "self is the object inside its own methods", "Subclasses inherit methods and can override or extend them"],
    code: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner          # data stored on the object
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance

    def describe(self):
        return f"{self.owner} — £{self.balance:.2f}"

class SavingsAccount(BankAccount):   # inherits everything above
    def add_interest(self, rate):
        self.balance += self.balance * rate
        return self.balance

mine = SavingsAccount("Alex", 1000)
mine.deposit(250)
mine.add_interest(0.05)
print(mine.describe())`,
    breakdown: [
      { line: "def __init__(self, owner, balance=0):", note: "Runs automatically for every new account. self.owner and self.balance store this object's data." },
      { line: "self.balance += amount", note: "Adds to THIS object's balance. += means “increase by”. The same method works for every account." },
      { line: "class SavingsAccount(BankAccount):", note: "Inheritance: SavingsAccount gets deposit() and describe() for free, and adds its own method." },
      { line: "f\"{self.balance:.2f}\"", note: "Formats money to two decimal places: £1312.50." }
    ],
    output: "Alex — £1312.50",
    challenge: "Add a withdraw method that raises no error but prints “Insufficient funds” if needed. Predict the balance after withdrawing £2000 from 1312.50.",
    hint: "if amount > self.balance: print(...) else: self.balance -= amount"
  },
  {
    id: "py-a2", lang: "Python", level: "Advanced", title: "Error handling with try / except / finally",
    explanation: "Real programs meet bad input, missing files, and dropped connections. try runs risky code; except catches specific errors (ValueError, FileNotFoundError, ZeroDivisionError) and recovers gracefully; finally always runs tidy-up. Catching errors you UNDERSTAND is professional; bare except clauses that swallow everything are not.",
    concepts: ["except ValueError: handles one specific failure type", "Multiple except blocks can handle different errors", "finally runs whether or not an error occurred — perfect for cleanup"],
    code: `def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Cannot divide by zero"
    finally:
        print("(attempt finished)")

print(divide(10, 2))
print(divide(10, 0))

try:
    age = int("twenty")
except ValueError:
    print("That is not a number — please type digits, e.g. 20.")
else:
    print("Age accepted:", age)`,
    breakdown: [
      { line: "try: return a / b", note: "The risky line. If b is 0, Python raises ZeroDivisionError instead of crashing." },
      { line: "except ZeroDivisionError:", note: "Catches exactly that error and returns a friendly string instead." },
      { line: "finally: print(...)", note: "Runs on BOTH paths — success and failure. Output shows it after every call." },
      { line: "int(\"twenty\")", note: "Raising ValueError because words can't become integers. The else block is skipped when except fires." }
    ],
    output: "(attempt finished)\n5.0\n(attempt finished)\nCannot divide by zero\nThat is not a number — please type digits, e.g. 20.",
    challenge: "Add an except TypeError branch to divide(), and predict what divide(\"10\", 2) prints with and without it.",
    hint: "\"10\" / 2 raises TypeError: unsupported operand types. Without a matching except, the program crashes with a traceback."
  },
  {
    id: "py-a3", lang: "Python", level: "Advanced", title: "Algorithms in practice: searching and sorting",
    explanation: "An algorithm is a precise recipe. Linear search checks items one by one — simple, always works. Binary search halves a SORTED list each step — dramatically faster (each step discards half the remaining candidates). Understanding the trade-off between simplicity and speed is the heart of computer science, and interviewers love it.",
    concepts: ["Linear search: O(n) — checks every item in the worst case", "Binary search: O(log n) — halves the search space each step", "Binary search REQUIRES sorted data"],
    code: `def linear_search(items, target):
    for i, value in enumerate(items):
        if value == target:
            return i          # found at position i
    return -1                 # not present

def binary_search(sorted_items, target):
    low = 0
    high = len(sorted_items) - 1
    while low <= high:
        mid = (low + high) // 2        # middle index (integer division)
        if sorted_items[mid] == target:
            return mid
        elif sorted_items[mid] < target:
            low = mid + 1              # target is in the right half
        else:
            high = mid - 1             # target is in the left half
    return -1

nums = [3, 7, 12, 19, 25, 31, 42]
print("Linear find 25:", linear_search(nums, 25))
print("Binary find 25:", binary_search(nums, 25))
print("Binary find 99:", binary_search(nums, 99))`,
    breakdown: [
      { line: "for i, value in enumerate(items):", note: "enumerate gives both the index i and the value — so the function can report WHERE the target lives." },
      { line: "return -1", note: "The agreed “not found” signal. Callers must check for it." },
      { line: "mid = (low + high) // 2", note: "// is integer division (no decimal). (0 + 6) // 2 = 3, the middle of seven items." },
      { line: "low = mid + 1 / high = mid - 1", note: "Each comparison discards half the list. After a few steps, low passes high — the item isn't there." }
    ],
    output: "Linear find 25: 4\nBinary find 25: 4\nBinary find 99: -1",
    challenge: "Trace binary search for 3 step by step: list mid each time. How many comparisons? Compare with linear search.",
    hint: "First mid is 3 (value 19 > 3, go left), then mid is 1 (value 7 > 3, go left), then mid is 0 — found in 3 comparisons."
  }
];

/* ================= The Dictionary =================
   70+ terms, A–Z. Categories:
   Web & Internet · Coding Concepts · Software & UI ·
   Systems & Hardware · Developer Tools & Data          */
const DICTIONARY = [
  { term: "Algorithm", category: "Coding Concepts",
    definition: "A precise step-by-step recipe for solving a problem: follow these instructions in this order and you'll get the result.",
    analogy: "A cake recipe. Vague steps (“bake until nice”) fail; exact steps (“180°C for 25 minutes”) work every time.",
    connects: "Comments in this course explain algorithms in English first. Code is simply an algorithm written in a language a computer understands." },
  { term: "API", category: "Web & Internet",
    definition: "Application Programming Interface: a defined way for two programs to talk to each other. You send a request in a specific format, you get data back.",
    analogy: "A restaurant menu: you point at dishes in the format provided, the kitchen sends out food. You never wander into the kitchen.",
    connects: "Weather apps, maps, and the optional AI tutor in this site all work through APIs. The tutor button sends a structured request to OpenRouter's API." },
  { term: "Argument", category: "Coding Concepts",
    definition: "A specific value you pass into a function when you call it. If a function takes parameters (its declared inputs), the actual values you supply are arguments.",
    analogy: "A vending machine button is the parameter slot; the coin you insert is the argument.",
    connects: "In print(\"Hello\"), the string \"Hello\" is the argument. In def greet(name): the name is a parameter; greet(\"Alex\") passes \"Alex\" as the argument." },
  { term: "Array", category: "Coding Concepts",
    definition: "An ordered list of values stored under one name, each reachable by its position (starting at 0). JavaScript uses arrays; Python calls the equivalent a list.",
    analogy: "A train carriage with numbered seats, or lockers in a row — locker 0, locker 1, locker 2.",
    connects: "const students = [...] in the JavaScript lessons is an array of objects. Length, indexing and looping over arrays are everyday coding." },
  { term: "Asynchronous", category: "Coding Concepts",
    definition: "Describes work that happens later, not immediately — like a fetch request awaiting a reply while the page stays responsive. async/await and Promises manage it.",
    analogy: "Ordering at a café counter: you place your order (request sent), keep chatting with friends (page stays alive), and collect your drink when it's ready.",
    connects: "The fetch() and async/await lessons are asynchronous JavaScript. Without it, one slow network request would freeze the whole page." },
  { term: "Backend", category: "Web & Internet",
    definition: "The hidden machinery behind a website: servers that store data, check passwords, and send the right information to your screen. You never see it directly.",
    analogy: "The restaurant kitchen. Hungry diners never see the cooking, but nothing arrives without it.",
    connects: "When you log in or save a file online, front-end code asks the back-end to do the work. Python is often used to write back-ends." },
  { term: "Binary", category: "Systems & Hardware",
    definition: "Base-2 counting using only 0 and 1 — the native language of computers. Every file, image and program is ultimately stored as patterns of binary digits (bits).",
    analogy: "A row of light switches: each is off (0) or on (1), and combinations of switches spell out every number, letter and photo.",
    connects: "You rarely write binary by hand, but debugging memory, permissions and color codes (#FF0000) all make more sense once binary clicks." },
  { term: "Boolean", category: "Coding Concepts",
    definition: "A data type with only two possible values: true and false. Conditions in if statements are Booleans, and comparisons like age >= 18 produce them.",
    analogy: "A yes/no question on a form, or a light switch — there is no “sort of on”.",
    connects: "if (loggedIn) {...} in JavaScript, or Python's True/False, drive every decision in a program. Boolean logic combines them with and/or/not." },
  { term: "Bug", category: "Developer Tools & Data",
    definition: "An error or flaw that makes a program behave incorrectly. Bugs range from typos to deep logic mistakes; finding and fixing them is debugging.",
    analogy: "A misprinted line in a recipe that sends you to the wrong oven temperature — the dish still comes out, just wrong.",
    connects: "Everyone's code has bugs. Error messages, print statements and rubber-ducking (explaining your code aloud) are the standard bug-hunting tools." },
  { term: "Cache", category: "Systems & Hardware",
    definition: "A temporary copy of data kept close by so it's fast to reach next time. Browsers cache pages and images; “clearing your cache” forces fresh copies.",
    analogy: "Keeping your keys by the front door instead of walking to the car to fetch them on every trip.",
    connects: "Caches explain why a fix sometimes “doesn't show up” — the browser is serving the old cached copy. A refresh usually bypasses it." },
  { term: "Class", category: "Coding Concepts",
    definition: "In object-oriented programming, a blueprint for creating objects that share the same data fields and behaviors. Instances are the objects made from it.",
    analogy: "A cookie cutter (class) and the cookies it stamps out (instances) — same shape, possibly different icing.",
    connects: "The Advanced JavaScript and Python lessons use classes for bank accounts: one blueprint, many independent accounts." },
  { term: "CLI", category: "Developer Tools & Data",
    definition: "Command Line Interface. A text-only way to control a computer by typing instructions and pressing Enter, instead of clicking. Developers use it constantly.",
    analogy: "Writing instructions on a notepad and handing them to a very obedient assistant who does exactly what you wrote.",
    connects: "Running a Python program or using Git happens in the CLI (also called the terminal or console). Short commands, instant feedback." },
  { term: "Client", category: "Web & Internet",
    definition: "The program that asks a server for things. Your web browser is a client; so is a phone app talking to a service.",
    analogy: "The customer at the library desk, asking the librarian (server) for books.",
    connects: "Front-end code runs on the CLIENT (your browser). That's why JavaScript in a page can react instantly without asking the server." },
  { term: "Cloud", category: "Web & Internet",
    definition: "Computing power and storage rented over the internet from providers like AWS, Google Cloud or Microsoft Azure, instead of owning your own servers.",
    analogy: "Renting a serviced office instead of buying a building: pay for what you use, someone else maintains the plumbing.",
    connects: "When you “deploy” a website, you usually put it on cloud servers. This learning site, by contrast, runs entirely on your device." },
  { term: "Comment", category: "Coding Concepts",
    definition: "Text in code that the computer ignores, written for humans: // in JavaScript, # in Python, <!-- --> in HTML. Good comments explain WHY, not what.",
    connects: "Every example in this course is heavily commented. Reading other people's comments is often the fastest way to understand their code.",
    analogy: "Marginal notes in a textbook — helpful to the reader, invisible to the printing press." },
  { term: "Compiler", category: "Developer Tools & Data",
    definition: "A program that translates source code into machine code all at once, before running. Languages like C++ and Rust are compiled; errors typically appear before execution.",
    analogy: "Translating a whole book into another language in advance, then reading it fluently ever after.",
    connects: "Compiled programs start fast but need a build step. Contrast with an interpreter, which translates line by line as it runs — friendlier for learning." },
  { term: "CSS", category: "Web & Internet",
    definition: "Cascading Style Sheets: the language that styles web pages — colors, fonts, spacing and layout. “Cascading” refers to how rules combine and override each other.",
    analogy: "The interior designer to HTML's architect: same building, but now with paint, furniture and lighting.",
    connects: "The CSS lessons cover selectors, the box model, Flexbox, Grid, variables and animations — the toolkit behind every styled site." },
  { term: "Database", category: "Developer Tools & Data",
    definition: "An organized place for storing data so it can be found again quickly — names in a table, posts, orders, user accounts.",
    analogy: "A filing cabinet with labeled drawers, instead of loose papers all over the floor.",
    connects: "Websites save blog posts, comments and accounts in databases, usually queried with SQL. Your localStorage key for the AI tutor is a tiny browser-based database." },
  { term: "Debugging", category: "Developer Tools & Data",
    definition: "The process of finding and fixing what's wrong in code. A “bug” is an error; debugging is detective work guided by clues from error messages.",
    analogy: "A mechanic listening to an engine noise, checking one part at a time until the rattle stops.",
    connects: "Everyone debugs, constantly. Reading error messages calmly — top line first — is a core coding skill, not a sign of failure." },
  { term: "Deployment", category: "Developer Tools & Data",
    definition: "Making a program available for real users: copying it to a server (or app store), configuring it, and confirming it works. “Deploy” is the final step of development.",
    analogy: "Moving from rehearsals to opening night: the show is the same, but now there is a paying audience.",
    connects: "Localhost is where you rehearse; deployment is the public premiere. This site needs none — it runs offline by design." },
  { term: "DNS", category: "Web & Internet",
    definition: "Domain Name System. The internet's phone book: it translates friendly names like example.com into the IP addresses computers actually use.",
    analogy: "Contacts on your phone: you tap “Mum”, the phone dials the number. You remember names; phones dial numbers.",
    connects: "Typing a web address starts with a DNS lookup. If DNS fails, even a perfect website is unreachable — “site can't be reached” errors are often DNS." },
  { term: "DOM", category: "Web & Internet",
    definition: "Document Object Model. The browser turns your HTML into a tree of objects that JavaScript can read and change live — headings, buttons, paragraphs.",
    analogy: "A family tree of the page: body is the parent, headings and paragraphs are children you can rename or remove.",
    connects: "document.getElementById(...) in the JavaScript lessons is you reaching into the DOM to change what the visitor sees." },
  { term: "Encryption", category: "Systems & Hardware",
    definition: "Scrambling data with a mathematical key so only the intended recipient can unscramble it. HTTPS encrypts your connection to banking and shopping sites.",
    analogy: "A sealed letter versus a postcard: anyone can read a postcard; only the addressee opens the sealed envelope (if they have the opener).",
    connects: "Passwords are stored hashed, connections are encrypted with TLS. When a padlock appears in your browser, encryption is at work." },
  { term: "Exception", category: "Coding Concepts",
    definition: "An event that disrupts a program's normal flow when something goes wrong — dividing by zero, opening a missing file, converting text to a number. try/except handles them.",
    analogy: "A fire alarm: the building's activity pauses, a specific response kicks in, and everyone avoids evacuating through the burning corridor.",
    connects: "Python's ZeroDivisionError and JavaScript's thrown errors are exceptions. Catching them gracefully is the Advanced error-handling lesson." },
  { term: "Framework", category: "Developer Tools & Data",
    definition: "A starter structure with opinions built in: it dictates how your code is organized and handles common jobs (routing, layout, forms) for you.",
    analogy: "A pre-built house frame: walls and plumbing are decided, you choose the paint and furniture.",
    connects: "Frameworks like React or Django speed up big projects but have rules to learn. Plain HTML/CSS/JavaScript (this course) is the foundation underneath them." },
  { term: "Frontend", category: "Web & Internet",
    definition: "Everything you see and touch on a website or app: the text, buttons, colors and animations. It's the part running in your browser.",
    analogy: "The dining room of a restaurant — the tables, menu and lighting you experience. The kitchen is hidden behind the scenes.",
    connects: "HTML builds the structure, CSS styles it, and JavaScript makes it interactive. In this course, all three web lessons are front-end work." },
  { term: "Full-Stack", category: "Software & UI",
    definition: "A developer who can work on both the front-end (what users see) and the back-end (how data and servers work) of an application.",
    analogy: "A chef who can also run the front of house. Most small teams need people who can do a bit of everything.",
    connects: "Full-stack means combining HTML/CSS/JavaScript with a server language like Python and a database in one project." },
  { term: "Function", category: "Coding Concepts",
    definition: "A reusable block of code that performs a task, optionally taking inputs (parameters) and returning a result. Define once with def or function; call it many times.",
    analogy: "A vending machine: insert the right input (coin + button press), receive the same output every time.",
    connects: "makeCounter(), describe() and addOne() in the lessons are functions. Functions are how big programs avoid repetition." },
  { term: "Git", category: "Developer Tools & Data",
    definition: "Version control software that tracks changes to files over time. You can save snapshots (“commits”), undo mistakes, and collaborate without overwriting each other.",
    analogy: "A time machine for your files, plus a polite system for several people editing the same document at once.",
    connects: "Git is the engine; GitHub the website that hosts repositories. Developers commit early and often — small saves, like Ctrl+S for history." },
  { term: "GUI", category: "Software & UI",
    definition: "Graphical User Interface (pronounced “gooey”). Anything you click, drag or tap rather than type: windows, icons, buttons, menus.",
    analogy: "The buttons and dials on a car's dashboard instead of reading a manual in binary.",
    connects: "Every button you build with HTML or CSS is a tiny piece of a GUI. Good GUI design means clear labels and obvious buttons." },
  { term: "Hashing", category: "Systems & Hardware",
    definition: "Turning data into a fixed-length fingerprint with a one-way mathematical function. Websites store password hashes, not passwords, so a leak reveals no usable secrets.",
    analogy: "Putting a letter through a shredder that produces a same-sized pile of confetti: you can verify two letters shred identically, never reconstruct the original.",
    connects: "Log-in systems hash your password and compare fingerprints. Hashing also powers file integrity checks and blockchain." },
  { term: "HTML", category: "Web & Internet",
    definition: "HyperText Markup Language: the standard language for structuring web pages with tags — headings, paragraphs, links, images, forms.",
    analogy: "The steel skeleton and room labels of a building before any paint or furniture arrives.",
    connects: "Every page you open starts as HTML. The HTML lessons build from a first page up to forms, tables, canvas and semantics." },
  { term: "HTTP / HTTPS", category: "Web & Internet",
    definition: "HyperText Transfer Protocol — the rules browsers and servers use to exchange pages and data. The S in HTTPS adds encryption (TLS) so eavesdroppers can't read the traffic.",
    analogy: "The agreed grammar for ordering at a counter: you state what you want, the server replies with the item or a polite “not found”.",
    connects: "Every link you click, and this page's optional AI request to OpenRouter, travels over HTTPS. Status codes like 404 are part of the protocol." },
  { term: "IDE", category: "Developer Tools & Data",
    definition: "Integrated Development Environment: a code editor supercharged with built-in tools — syntax highlighting, debugging, running programs, and autocomplete suggestions.",
    analogy: "A master craftsman's workshop: bench, tools and storage all in one organized space, instead of a borrowed kitchen table.",
    connects: "VS Code is the most popular IDE for web work. This site's playground is a miniature IDE: editor plus live preview." },
  { term: "Inheritance", category: "Coding Concepts",
    definition: "In object-oriented programming, a subclass reuses and extends a parent class's data and behavior. SavingsAccount inherits from Account but adds interest.",
    analogy: "Children inherit traits from parents — same family resemblance, plus a few quirks of their own.",
    connects: "extends in JavaScript and class Child(Parent) in Python implement inheritance, letting you build specialized objects without rewriting shared code." },
  { term: "Interpreter", category: "Developer Tools & Data",
    definition: "A program that executes source code directly, translating and running it line by line (or in small chunks). Python and browser JavaScript are interpreted.",
    analogy: "A live interpreter at a conference, translating sentence by sentence as the speaker talks.",
    connects: "Interpreters give instant feedback — ideal for learning. The Python lessons can be tried in any interpreter-like environment, including a repl." },
  { term: "IP Address", category: "Systems & Hardware",
    definition: "A numeric address identifying a device on a network, like 192.168.1.5 at home or a public address for a website's server.",
    analogy: "A postal address for a computer. Data travels around the internet using these addresses, like letters.",
    connects: "When your browser fetches a page, it really delivers data to an IP address. Domain names are just friendly labels for IPs, resolved by DNS." },
  { term: "JSON", category: "Developer Tools & Data",
    definition: "JavaScript Object Notation: a lightweight text format for structured data — objects, arrays, strings, numbers, booleans — used everywhere for APIs and file storage.",
    analogy: "A standardized form with labeled boxes, readable by both humans and machines in any country (programming language).",
    connects: "The fetch() lesson parses JSON from an API; the Python file lesson writes JSON with json.dump. Almost every modern API speaks JSON." },
  { term: "Kernel", category: "Systems & Hardware",
    definition: "The core program of an operating system that manages the CPU, memory and devices, and coordinates everything else. Windows, macOS and Linux each have their own kernel.",
    analogy: "The conductor of an orchestra: musicians (programs) play, but the conductor decides who plays when, keeping harmony.",
    connects: "You rarely touch the kernel directly — your operating system abstracts it away. But “the kernel panicked” is why a whole computer freezes, not just one app." },
  { term: "Latency", category: "Systems & Hardware",
    definition: "The delay before data starts moving across a network — measured in milliseconds. High latency makes video calls laggy and web pages feel sluggish.",
    analogy: "The pause after you shout across a valley before the echo returns; further valleys, longer pauses.",
    connects: "A slow API call is mostly latency plus server work. Caching and nearby servers (CDNs) exist largely to fight latency." },
  { term: "Library", category: "Developer Tools & Data",
    definition: "A toolkit of ready-made code you can borrow for a specific job — date handling, charts, animations — without writing it yourself.",
    analogy: "A toolbox you carry to a job, versus a framework which is the whole workshop you work inside.",
    connects: "You import a library when you need one feature; you adopt a framework when you're building a whole app its way. Python's json module is a library." },
  { term: "Localhost", category: "Web & Internet",
    definition: "“This computer”. When a page runs on localhost, your browser is talking to a server program running on your own machine — no internet needed.",
    analogy: "Practicing a presentation at home before performing it on stage. Same script, private room.",
    connects: "Developers preview sites on localhost while building, then deploy to a real server for the public. This learning site works fully offline similarly." },
  { term: "Loop", category: "Coding Concepts",
    definition: "A construct that repeats code while a condition holds (while) or for each item in a collection (for). Loops automate tedious repetition.",
    analogy: "A washing-machine cycle: load once, and it repeats the same steps until the clothes are clean.",
    connects: "for...of in JavaScript and for x in list in Python power the register and scoring lessons. Every loop needs an exit path or it runs forever." },
  { term: "Middleware", category: "Web & Internet",
    definition: "Software that sits between layers — typically between a web server and an application — handling shared jobs like logging, authentication and error handling.",
    analogy: "Reception staff in an office building: every visitor and parcel passes through, gets stamped and directed before reaching anyone upstairs.",
    connects: "Frameworks chain middleware so each request passes through checks in order. The concept generalises: any in-between processing layer is middleware." },
  { term: "Module", category: "Coding Concepts",
    definition: "A self-contained file or unit of code with a clear purpose, exposing some functions/data and hiding the rest. Importing a module borrows its public parts.",
    analogy: "An appliance manual plus the appliance: you use the documented controls without needing to know the wiring inside.",
    connects: "Modules keep programs organized as they grow: import json in Python, <script type=\"module\"> in JavaScript. Small files, clear boundaries." },
  { term: "Node (Node.js)", category: "Developer Tools & Data",
    definition: "A JavaScript runtime that runs JavaScript outside the browser — typically on servers. It lets one language power both front-end and back-end.",
    analogy: "Taking a browser's JavaScript engine out of the browser and bolting it onto a workshop bench, where it can read files and run servers.",
    connects: "Node is how JavaScript writes back-ends and build tools. This site needs no Node — it runs entirely in your browser." },
  { term: "Object", category: "Coding Concepts",
    definition: "A collection of labeled values (properties) and behaviors (methods) treated as one unit. {name: \"Alex\", age: 30} is an object; so is every element on a web page.",
    analogy: "A paper form with labeled fields — name, address, date of birth — that travels together through a process.",
    connects: "Objects model real-world nouns: a student, a bank account, a shopping cart. The DOM is a tree of objects you can manipulate." },
  { term: "Open Source", category: "Software & UI",
    definition: "Software whose code is publicly available for anyone to read, use and improve. Linux, Python and many web tools are open source.",
    analogy: "A recipe published for everyone to cook from and tweak, instead of a secret formula locked in a vault.",
    connects: "Most developer tools in these lessons — Python, Git, browsers' JavaScript engines — are open source, which is why they're free to learn with." },
  { term: "Operating System", category: "Systems & Hardware",
    definition: "The master program (Windows, macOS, Linux, Android, iOS) that manages hardware, runs applications, and provides the interface you interact with.",
    analogy: "The building manager for a computer: allocates rooms (memory), schedules lifts (CPU time), and enforces the rules for every tenant (app).",
    connects: "Your code runs ON an operating system. File paths, permissions and terminals differ slightly between systems — a perennial source of “works on my machine” bugs." },
  { term: "Parameter", category: "Coding Concepts",
    definition: "A named input in a function's definition — a placeholder for the value a caller will supply. The supplied value itself is called an argument.",
    analogy: "The template blanks on a form (“Name: ____”) are parameters; what you write in them are arguments.",
    connects: "def greet(name): declares the parameter name; greet(\"Priya\") passes the argument \"Priya\". Parameters make functions reusable for any input." },
  { term: "Pixel", category: "Systems & Hardware",
    definition: "The smallest addressable dot on a screen. Displays describe themselves by pixel counts (1920 × 1080); CSS pixels are a logical unit that maps to screen pixels responsively.",
    analogy: "The individual tiles in a mosaic — step back and you see a picture; zoom in and it's just colored squares.",
    connects: "Images, canvas drawing and responsive design all speak pixels. Retina displays pack more physical pixels behind each CSS pixel for sharpness." },
  { term: "Protocol", category: "Web & Internet",
    definition: "An agreed set of rules for how devices communicate — what to send, how to format it, and how to respond. HTTP, HTTPS and DNS are all protocols.",
    analogy: "Diplomatic etiquette between countries: agreed procedures let strangers cooperate predictably.",
    connects: "Protocols are why a browser from one company can talk to a server from another. When two programs interoperate, a protocol is underneath." },
  { term: "Query", category: "Developer Tools & Data",
    definition: "A request for specific data — from a database (a SQL query), from a URL's ?key=value part, or from a search engine. “Querying” means asking precisely.",
    analogy: "Handing a librarian an exact description (“first editions, after 1990, by this author”) instead of browsing every shelf.",
    connects: "SQL SELECT statements and API URL parameters are queries. Precise questions get fast, useful answers — in databases and in life." },
  { term: "Recursion", category: "Coding Concepts",
    definition: "A technique where a function calls itself with a smaller input, until it reaches a base case that stops the chain. Elegant for problems with nested structure.",
    analogy: "Russian nesting dolls: each doll contains a smaller doll, until the tiniest solid one ends the sequence.",
    connects: "Recursion powers folder traversal, family-tree rendering and many algorithms. The base case is the off-switch — forget it and the program recurses forever." },
  { term: "Refactoring", category: "Developer Tools & Data",
    definition: "Restructuring existing code to make it clearer, faster or simpler WITHOUT changing what it does. Renaming variables and extracting functions are typical refactors.",
    analogy: "Tidying a kitchen drawer while keeping every utensil: same tools, easier to find next time.",
    connects: "Refactoring is healthy maintenance, ideally done in small steps with tests or careful checks. Messy code that works is a refactoring candidate, not a failure." },
  { term: "Regex (Regular Expression)", category: "Developer Tools & Data",
    definition: "A mini-language for matching patterns in text, like \".*@.*\\\\..*\" for something resembling an email. Powerful for validation, search-and-replace and parsing.",
    analogy: "A stencil with wildcards: shape holes in specific places and any text pouring through in those shapes counts as a match.",
    connects: "Regex appears in form validation, log analysis and find-and-replace everywhere. Keep patterns simple; unreadable regex is worse than a loop." },
  { term: "Repository (Repo)", category: "Developer Tools & Data",
    definition: "A folder holding a project and its full history — every file and every change ever made. Usually hosted on GitHub, GitLab or a company server.",
    analogy: "A project binder where every draft is kept in order, so you can flip back to any earlier version.",
    connects: "This website's files could live in a repository. Cloning a repo downloads the whole binder to your machine." },
  { term: "REST", category: "Web & Internet",
    definition: "Representational State Transfer: a style of API design using standard HTTP methods (GET, POST, PUT, DELETE) on resource URLs, typically returning JSON.",
    analogy: "A well-run library's rules: ask for a book by its shelf address (GET), hand one in (POST), swap one (PUT), remove one (DELETE).",
    connects: "Most web APIs — including the advice API in the fetch lesson — follow REST conventions. Learning REST means learning how modern services talk." },
  { term: "Runtime", category: "Systems & Hardware",
    definition: "The environment and period when a program actually executes — including the engine, libraries and services it relies on. Runtime errors happen while it runs.",
    analogy: "Opening night versus rehearsals: the scenery (code) is the same, but now the audience is watching and anything can go delightfully wrong.",
    connects: "JavaScript's runtime lives in your browser; Node is a runtime outside it; Python's runtime is the interpreter. “Runtime error” simply means it broke while running." },
  { term: "Scope", category: "Coding Concepts",
    definition: "The region of a program where a variable is visible and usable. Variables declared inside a function are scoped to it; let/const create block scope in JavaScript.",
    analogy: "A walkie-talkie's range: team members inside the zone can hear; step outside and the same words mean nothing.",
    connects: "Scope mistakes cause “variable not defined” errors and accidental shadowing. Closures are functions that keep their scope alive after it should have ended." },
  { term: "Server", category: "Web & Internet",
    definition: "A computer (or program) whose job is to wait for requests and send back responses — pages, images, data. It serves; it doesn't browse.",
    analogy: "A librarian: you hand over a title, they fetch the exact book and hand it back.",
    connects: "When you open a website, your browser asks a server for the page. Hosting means renting space on someone else's server." },
  { term: "SQL", category: "Developer Tools & Data",
    definition: "Structured Query Language: the standard language for querying and managing relational databases — SELECT, INSERT, UPDATE and DELETE operations on tables.",
    analogy: "Asking a well-organized spreadsheet very precise questions in a formal dialect it always understands.",
    connects: "Back-ends store data in SQL databases and query them with SQL. Even no-SQL fans learn SQL concepts: tables, rows, filters, joins." },
  { term: "Syntax", category: "Coding Concepts",
    definition: "The rules governing how code is written — punctuation, keywords order, brackets. Valid syntax lets the parser accept your program; invalid syntax stops it cold.",
    analogy: "Grammar for computers: “dog bites man” parses, “man dog bites” gets rejected before meaning is even considered.",
    connects: "Missing commas, unclosed brackets and wrong capitalization are syntax errors. Editors underline them; error messages point near them (not always exactly at them)." },
  { term: "Terminal", category: "Developer Tools & Data",
    definition: "A text window (also called console or command prompt) where you type commands for the CLI. Developers run programs, Git and file operations here.",
    analogy: "The cockpit controls of a plane drawn as a keyboard: what you type is what the machine does, instantly and literally.",
    connects: "The Python lessons' “expected terminal output” is what you'd see here. Basic commands (cd, ls/dir, python file.py) unlock most workflows." },
  { term: "Token", category: "Developer Tools & Data",
    definition: "In AI, a chunk of text a model processes — roughly ¾ of a word. In security, a credential string proving identity. Both usages mean “a small unit with meaning to a system”.",
    analogy: "A single word-tile in a game of Scrabble for AI; for logins, a wristband handed to verified guests at a venue.",
    connects: "API pricing is counted in tokens, and AI models have token limits. This site's optional tutor sends your OpenRouter token (key) with each request." },
  { term: "UI / UX", category: "Software & UI",
    definition: "User Interface (the visible controls) and User Experience (how it feels to use the whole thing). UI is the steering wheel and pedals; UX is the entire driving experience.",
    analogy: "UI is the furniture; UX is whether the room is pleasant to spend an afternoon in.",
    connects: "Buttons, spacing and labels are UI; flow, speed and clarity are UX. Semantic HTML and thoughtful CSS are UX work as much as visual work." },
  { term: "URL", category: "Web & Internet",
    definition: "Uniform Resource Locator: the address of a resource on the web, like https://example.com/lessons?id=3 — protocol, domain, path and optional query.",
    analogy: "A postal address with directions: town (domain), street and house number (path), and a note “room 3” (query).",
    connects: "Links, fetch() calls and API endpoints are all URLs. Reading one fluently tells you what a request will do before you send it." },
  { term: "Variable", category: "Coding Concepts",
    definition: "A named storage box for a value that can change: a score, a username, a count. You give it a name once, then refer to the name instead of the raw value.",
    analogy: "A labeled jar on a shelf. The label says “sugar” — what's inside can be refilled, and the label stays the same.",
    connects: "let clicks = 0 in the JavaScript lesson IS a variable. Nearly every program is mostly variables being updated." },
  { term: "Version Control", category: "Developer Tools & Data",
    definition: "A system for tracking and managing changes to files over time — saving versions, comparing them, undoing mistakes, and collaborating safely. Git is the standard tool.",
    analogy: "Tracked changes on a document, but for an entire project, with unlimited undo and time travel.",
    connects: "Version control turns “final_v2_REAL.docx” chaos into ordered history. Every serious coding workflow assumes it." },
  { term: "Virtual Machine (VM)", category: "Systems & Hardware",
    definition: "A software imitation of a computer, running one operating system inside another. Cloud servers are usually VMs — flexibly created, moved and deleted.",
    analogy: "A doll's house inside a real house: tiny rooms with their own furniture, entirely inside the bigger building.",
    connects: "Cloud hosting, safe testing environments and language runtimes (the JVM) are all VMs. Deployment often means “spin up a VM and put the site on it”." },
  { term: "Webhook", category: "Web & Internet",
    definition: "A callback over HTTP: when something happens, one system automatically posts a message to a URL you specified. Event-driven automation's building block.",
    analogy: "A doorbell you install on your house so deliveries announce themselves, instead of you checking the porch all day.",
    connects: "Payment confirmations, chat notifications and deployment alerts ride webhooks. Think of them as APIs that call YOU first." },
  { term: "XML", category: "Developer Tools & Data",
    definition: "Extensible Markup Language: a data format using nested tags like HTML but for arbitrary data. Once dominant in APIs; JSON has largely taken over for web use.",
    analogy: "HTML's stricter cousin that labels data instead of presentation — think labeled boxes inside labeled boxes.",
    connects: "You'll still meet XML in documents, configuration and older APIs. Its tag-based thinking transfers directly to HTML you already know." },
  { term: "YAML", category: "Developer Tools & Data",
    definition: "YAML Ain't Markup Language: a human-friendly data format using indentation instead of brackets — popular for configuration files (GitHub Actions, Docker, Kubernetes).",
    analogy: "A structured outline you'd write in a notebook: indentation shows the hierarchy at a glance.",
    connects: "Indentation-as-structure will feel familiar after Python. Configuration-as-YAML is everywhere in deployment tooling." },
  { term: "Zero-Day", category: "Systems & Hardware",
    definition: "A security vulnerability unknown to the vendor (or known but unpatched) — attackers may exploit it before defenders have a fix. “Zero days” of warning, hence the name.",
    analogy: "A lock flaw discovered by burglars before the locksmith has even heard of it — the race to fix it starts from scratch.",
    connects: "Keeping software updated is the main defense. This is why browsers and operating systems nag you to restart after patches." }
];
