(function () {
  document.documentElement.setAttribute("data-theme", "dark");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute("content", "#070a12");
})();
