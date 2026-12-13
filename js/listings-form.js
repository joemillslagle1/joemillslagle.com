(function () {
  function smsUrl(body) {
    var ua = navigator.userAgent || "";
    var encoded = encodeURIComponent(body);
    // iOS uses &body=; most others use ?body=
    if (/iPhone|iPad|iPod/i.test(ua)) {
      return "sms:+19418153461&body=" + encoded;
    }
    return "sms:+19418153461?body=" + encoded;
  }

  document.querySelectorAll("form.lead-form").forEach(function (form) {
    form.addEventListener("focusin", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea" || tag === "button") {
        document.body.classList.add("bar-hidden");
      }
    });
    form.addEventListener("focusout", function () {
      setTimeout(function () {
        var active = document.activeElement;
        var tag = active ? (active.tagName || "").toLowerCase() : "";
        var inside = active && active.closest && active.closest("form.lead-form");
        if (!(inside && (tag === "input" || tag === "select" || tag === "textarea" || tag === "button"))) {
          if (!formHasBarTargetInView()) document.body.classList.remove("bar-hidden");
        }
      }, 0);
    });
  });

  var barTargets = [];
  document.querySelectorAll("form.lead-form").forEach(function (form) {
    var submit = form.querySelector('button[type="submit"]');
    var consent = form.querySelector('input[name="consent"]');
    if (submit) barTargets.push(submit);
    if (consent) barTargets.push(consent.closest("label") || consent);
  });
  var barInView = [];
  function formHasBarTargetInView() { return barInView.length > 0; }
  if (barTargets.length && "IntersectionObserver" in window) {
    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var i = barInView.indexOf(entry.target);
        if (entry.isIntersecting && i === -1) barInView.push(entry.target);
        if (!entry.isIntersecting && i !== -1) barInView.splice(i, 1);
      });
      if (formHasBarTargetInView()) document.body.classList.add("bar-hidden");
      else {
        var active = document.activeElement;
        var tag = active ? (active.tagName || "").toLowerCase() : "";
        var inside = active && active.closest && active.closest("form.lead-form");
        if (!(inside && (tag === "input" || tag === "select" || tag === "textarea" || tag === "button"))) {
          document.body.classList.remove("bar-hidden");
        }
      }
    }, { threshold: 0 });
    barTargets.forEach(function (el) { barIO.observe(el); });
  }

  document.querySelectorAll("[data-listings-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="name"]') || {}).value || "";
      var contact = (form.querySelector('[name="contact"]') || {}).value || "";
      var area = (form.querySelector('[name="area"]') || {}).value || "";
      var message = (form.querySelector('[name="message"]') || {}).value || "";
      var parts = [
        "Hi Joe, I would like new $1M+ listings.",
        name ? "Name: " + name.trim() : "",
        contact ? "Reach me at: " + contact.trim() : "",
        area ? "Area: " + area.trim() : "",
        message ? message.trim() : ""
      ].filter(Boolean);
      window.location.href = smsUrl(parts.join("\n"));
    });
  });
})();
