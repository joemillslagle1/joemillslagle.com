(function () {
  // Posts the form to a small relay that holds the Follow Up Boss key.
  // No key ever lives in this file. If the relay is missing or fails, the visitor
  // is offered a text to Joe instead.
  var PHONE = "(941) 815-3461";
  function digits(s) { return (s || "").replace(/\D/g, ""); }

  document.querySelectorAll("[data-jm-form]").forEach(function (form) {
    var kind = form.getAttribute("data-jm-form") || "listings";
    var status = form.querySelector(".form-status");
    var fallback = form.querySelector(".form-fallback");
    var btn = form.querySelector('button[type="submit"]');
    var opened = Date.now();

    function say(msg, isErr) {
      status.hidden = false;
      status.textContent = msg;
      status.className = "form-status" + (isErr ? " err" : "");
    }
    function val(n) { var el = form.elements[n]; return el ? (el.value || "").trim() : ""; }

    form.addEventListener("input", function () { if (status.className.indexOf("err") !== -1) status.hidden = true; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      fallback.hidden = true;
      status.hidden = true;

      var name = val("name"), phone = val("phone"), email = val("email");
      var address = val("address"), timeline = val("timeline");
      if (kind === "valuation" && address.length < 5) { say("Please add the property address so I can prepare the report.", true); form.elements.address.focus(); return; }
      if (!name) { say("Please add your name.", true); form.elements.name.focus(); return; }
      if (kind !== "valuation" && !timeline) { say("Please choose a timeline.", true); form.elements.timeline.focus(); return; }
      if (!phone && !email) { say("Please add a phone or an email so I can reach you.", true); form.elements.phone.focus(); return; }
      if (phone && digits(phone).length < 10) { say("That phone number looks short. Please include the area code.", true); form.elements.phone.focus(); return; }
      if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { say("That email does not look right. Please check it.", true); form.elements.email.focus(); return; }
      if (!form.elements.consent.checked) { say("Please check the box so I can contact you.", true); return; }

      var endpoint = form.getAttribute("data-endpoint") || "";
      if (!endpoint || endpoint.indexOf("__RELAY_URL__") !== -1) { fallback.hidden = false; return; }

      btn.disabled = true;
      var original = btn.textContent;
      btn.textContent = "Sending...";
      var payload = {
        form: kind,
        name: name, phone: phone, email: email,
        timeline: timeline, message: val("message"),
        company: val("company"),
        elapsedMs: Date.now() - opened,
        consent: true,
        page: location.href, pagePath: location.pathname, title: document.title, referrer: document.referrer
      };
      if (kind === "valuation") { payload.address = address; }
      else { payload.area = val("area"); payload.budget = val("budget"); }
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error("bad status");
        form.classList.add("done");
        var first = name.split(" ")[0];
        say(kind === "valuation"
          ? "Thank you, " + first + ". I will prepare a comparable-sales report for your home and be in touch shortly. You can also call or text me at " + PHONE + "."
          : "Thank you, " + first + ". When a new listing or off-market opportunity fits, I will send it to you. You can also call or text me at " + PHONE + ".", false);
      }).catch(function () {
        fallback.hidden = false;
      }).then(function () {
        btn.disabled = false;
        btn.textContent = original;
      });
    });
  });
})();
