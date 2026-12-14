// Fills the page with the texts from the content/ folder.
// You shouldn't need to edit this file: change the .json files in content/ instead.
(function () {
  function load(path) {
    return fetch(path, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(path + ": " + r.status);
      return r.json().catch(function (e) {
        throw new Error(path + " is not valid JSON (check for a missing comma or quote): " + e.message);
      });
    });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return copyOld(text); });
    }
    return copyOld(text);
  }

  function copyOld(text) {
    return new Promise(function (resolve, reject) {
      var t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(t);
      ok ? resolve() : reject();
    });
  }

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }

  function gameCard(game) {
    var card = el("article", "game");

    var art = el("div", "game-art");
    var img = el("img");
    img.src = game.image;
    img.alt = game.imageAlt || game.name;
    img.loading = "lazy";
    art.appendChild(img);
    card.appendChild(art);

    var body = el("div", "game-body");
    if (game.status) body.appendChild(el("span", "chip", game.status));
    body.appendChild(el("h3", null, game.name));
    (game.description || []).forEach(function (p) { body.appendChild(el("p", null, p)); });

    if (game.facts && game.facts.length) {
      var facts = el("ul", "facts");
      game.facts.forEach(function (f) {
        var li = el("li");
        li.appendChild(el("span", null, f.label));
        li.appendChild(document.createTextNode(f.value));
        facts.appendChild(li);
      });
      body.appendChild(facts);
    }

    if (game.buttons && game.buttons.length) {
      var actions = el("div", "actions");
      game.buttons.forEach(function (b) {
        var a = el("a", b.style === "ghost" ? "btn ghost" : "btn", b.text);
        a.href = b.link || "#";
        actions.appendChild(a);
      });
      body.appendChild(actions);
    }

    card.appendChild(body);
    return card;
  }

  Promise.all([
    load("content/site.json"),
    load("content/hero.json"),
    load("content/games.json"),
    load("content/about.json"),
    load("content/contact.json")
  ]).then(function (r) {
    var c = { site: r[0], hero: r[1], games: r[2], about: r[3], contact: r[4] };

    document.querySelectorAll("[data-text]").forEach(function (node) {
      var value = get(c, node.getAttribute("data-text"));
      if (value != null) node.textContent = value;
    });

    var about = document.getElementById("about-text");
    (c.about.paragraphs || []).forEach(function (p) { about.appendChild(el("p", null, p)); });

    var email = document.getElementById("contact-email");
    email.textContent = c.contact.email;
    email.href = "mailto:" + c.contact.email;
    // Many computers have no email app set up, so mailto: does nothing there.
    // Also copy the address and say so; the mailto: still opens an email app if there is one.
    email.addEventListener("click", function () {
      copyText(c.contact.email).then(function () {
        email.textContent = c.contact.copied || "Email address copied";
        email.classList.add("copied");
        clearTimeout(email._t);
        email._t = setTimeout(function () {
          email.textContent = c.contact.email;
          email.classList.remove("copied");
        }, 2200);
      }, function () {
        // Copying isn't allowed here: select the address so it can be copied by hand.
        var range = document.createRange();
        range.selectNodeContents(email);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      });
    });

    var socials = document.getElementById("socials");
    (c.contact.socials || []).forEach(function (s) {
      // No live page yet (empty link or "#"): keep it in the data, but don't show a dead link.
      if (!s.link || s.link === "#") return;
      var li = el("li");
      var a = el("a", null, s.name);
      a.href = s.link;
      a.rel = "me";
      li.appendChild(a);
      socials.appendChild(li);
    });

    return Promise.all((c.games.games || []).map(function (file) {
      return load("content/games/" + file);
    }));
  }).then(function (games) {
    var list = document.getElementById("game-list");
    games.forEach(function (g) { list.appendChild(gameCard(g)); });
  }).catch(function (err) {
    console.error(err);
    var box = el("p", "content-error", "Some page text couldn't load. " + err.message);
    document.body.prepend(box);
  });
})();
