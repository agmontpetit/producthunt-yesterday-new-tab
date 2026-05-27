(() => {
  const productHuntTimeZone = "America/Los_Angeles";
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: productHuntTimeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());

  const dateParts = Object.fromEntries(
    parts
      .filter(({ type }) => type !== "literal")
      .map(({ type, value }) => [type, Number(value)])
  );

  const yesterday = new Date(
    Date.UTC(dateParts.year, dateParts.month - 1, dateParts.day)
  );
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);

  const targetUrl =
    "https://www.producthunt.com/leaderboard/daily/" +
    yesterday.getUTCFullYear() +
    "/" +
    (yesterday.getUTCMonth() + 1) +
    "/" +
    yesterday.getUTCDate();

  document
    .querySelector("[data-product-hunt-target]")
    ?.setAttribute("href", targetUrl);
  window.location.replace(targetUrl);
})();
