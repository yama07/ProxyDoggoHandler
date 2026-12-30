export async function aboutLoader() {
  const [name, version, copyright, homepage] = await Promise.all([
    window.app.getName(),
    window.app.getVersion(),
    window.app.getCopyright(),
    window.app.getHomepage(),
  ]);

  return { name, version, copyright, homepage };
}

export type AboutLoaderData = Awaited<ReturnType<typeof aboutLoader>>;
