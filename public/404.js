const { location } = window;
export const fallbackLocation = location;
location.replace(
  `${location.protocol}//${location.hostname}${location.port ? `:${location.port}` : ""}/lecteur/?/${location.pathname
    .slice(1)
    .split("/")
    .slice(1)
    .join("/")}${location.search ? `&${location.search.slice(1)}` : ""}${location.hash}`,
);
