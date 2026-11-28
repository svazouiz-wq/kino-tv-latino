// Kino TV Latino — plugin de canales en vivo.
// El usuario aporta una lista M3U propia o autorizada.
// Kino descarga, agrupa y reproduce la lista directamente.

export async function home() {
  return [];
}

export async function liveCategories() {
  const lista = kino.config.get("lista");
  const guia = kino.config.get("guia");

  if (!lista || !/^https?:\\/\\//i.test(lista)) {
    return [];
  }

  return [{
    playlist: {
      url: lista.trim(),
      format: "m3u",
      ...(guia && /^https?:\\/\\//i.test(guia)
        ? { epg: { url: guia.trim(), format: "xmltv" } }
        : {}),
      refreshHours: 12,
      hideGroups: ["Adultos", "Adult", "XXX", "18+"]
    }
  }];
}

export async function liveChannels() {
  return { items: [] };
}

export async function resolve() {
  await null;
  throw kino.error("not_found");
}
