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
