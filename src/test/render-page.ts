// Renders a route the way a build would: a dynamic route gets the props its
// `getStaticPaths` gives for `params`.
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import type { AstroComponentFactory } from "astro/runtime/server/index.js";

type Paths = {
  params: Record<string, string>;
  props: Record<string, unknown>;
}[];

interface Route {
  default: AstroComponentFactory;
  getStaticPaths?: () => Paths | Promise<Paths>;
}

/** The paths a dynamic route builds, as their params. */
export const builtParams = async (route: Route) =>
  ((await route.getStaticPaths?.()) ?? []).map((path) => path.params);

/**
 * The route's HTML at `pathname`, without the `data-astro-cid-*` attributes
 * scoped styles add, so tests can match plain markup.
 */
export async function renderPage(
  route: Route,
  pathname: string,
  params: Record<string, string> = {},
) {
  const paths = (await route.getStaticPaths?.()) ?? [];
  const path = paths.find((p) =>
    Object.entries(params).every(([key, value]) => p.params[key] === value),
  );
  if (route.getStaticPaths && path === undefined) {
    throw new Error(`No built path for ${JSON.stringify(params)}`);
  }
  const container = await AstroContainer.create();
  const html = await container.renderToString(route.default, {
    request: new Request(`http://localhost${pathname}`),
    params,
    props: path?.props ?? {},
  });
  return html.replace(/ data-astro-cid-\w+/g, "");
}
